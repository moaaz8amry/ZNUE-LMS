require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./database'); // Keeping SQLite for legacy/migration for now
const { pgPool, connectMongo } = require('./config/db');

// Initialize DBs
connectMongo();

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY || 'your_secret_key_here';

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Set View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to verify token
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).send({ auth: false, message: 'No token provided.' });

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(500).send({ auth: false, message: 'Failed to authenticate token.' });
        req.userId = decoded.id;
        next();
    });
};

// API Routes
app.post('/api/auth/register', (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).send('All fields are required.');
    }

    const hashedPassword = bcrypt.hashSync(password, 8);

    db.run(`INSERT INTO users (username, email, password) VALUES (?, ?, ?)`,
        [username, email, hashedPassword],
        function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(400).send('Username or Email already exists.');
                }
                return res.status(500).send('Error registering user.');
            }
            const token = jwt.sign({ id: this.lastID }, SECRET_KEY, { expiresIn: 86400 });
            res.status(200).send({ auth: true, token: token });
        }
    );
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
        if (err) return res.status(500).send('Error on the server.');
        if (!user) return res.status(404).send('No user found.');

        const passwordIsValid = bcrypt.compareSync(password, user.password);
        if (!passwordIsValid) return res.status(401).send({ auth: false, token: null });

        const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: 86400 });
        res.status(200).send({ auth: true, token: token, username: user.username });
    });
});

app.get('/api/user/me', verifyToken, (req, res) => {
    db.get(`SELECT id, username, email, created_at FROM users WHERE id = ?`, [req.userId], (err, user) => {
        if (err) return res.status(500).send('There was a problem finding the user.');
        if (!user) return res.status(404).send('No user found.');
        res.status(200).send(user);
    });
});

// --- Courses Routes ---
app.get('/api/user/courses', verifyToken, (req, res) => {
    db.all(`SELECT * FROM courses WHERE user_id = ? ORDER BY created_at DESC`, [req.userId], (err, rows) => {
        if (err) return res.status(500).send('Error fetching courses.');
        res.status(200).send(rows);
    });
});

app.post('/api/user/courses', verifyToken, (req, res) => {
    const courses = req.body.courses; // Expecting array of {name, grade, credits}
    if (!courses || !Array.isArray(courses)) return res.status(400).send('Invalid data format.');

    // Transaction-like approach: Delete old, insert new (simple sync)
    db.serialize(() => {
        db.run(`DELETE FROM courses WHERE user_id = ?`, [req.userId]);
        const stmt = db.prepare(`INSERT INTO courses (user_id, name, grade, credits) VALUES (?, ?, ?, ?)`);
        courses.forEach(c => {
            stmt.run(req.userId, c.name, c.grade, c.credits);
        });
        stmt.finalize((err) => {
            if (err) return res.status(500).send('Error saving courses.');
            res.status(200).send({ message: 'Courses saved successfully.' });
        });
    });
});

// --- Visitor Counter Routes ---
app.get('/api/visitor', (req, res) => {
    // Increment logic included in GET for simplicity of migration from GAS
    db.run(`UPDATE visitor_count SET count = count + 1 WHERE id = 1`, function (err) {
        if (err) console.error(err);
        db.get(`SELECT count FROM visitor_count WHERE id = 1`, (err, row) => {
            if (err || !row) return res.status(500).send({ count: 0 });
            res.status(200).send({ count: row.count });
        });
    });
});

// --- Notification State Routes ---
app.get('/api/notifications/state', (req, res) => {
    const { deviceId } = req.query;
    // If user is logged in, we could use userId, but for now stick to deviceId for consistency with GAS logic
    if (!deviceId) return res.status(400).send('Device ID required.');

    db.all(`SELECT notification_id, status FROM notification_states WHERE user_identifier = ?`, [deviceId], (err, rows) => {
        if (err) return res.status(500).send([]);

        const seen = {};
        const dismissed = {};
        rows.forEach(r => {
            if (r.status === 'seen') seen[r.notification_id] = true;
            if (r.status === 'dismissed') dismissed[r.notification_id] = true;
        });
        res.status(200).send({ seen, dismissed });
    });
});

app.post('/api/notifications/state', (req, res) => {
    const { deviceId, notificationId, action } = req.body;
    if (!deviceId || !notificationId || !action) return res.status(400).send('Missing fields.');

    const status = action === 'dismiss' ? 'dismissed' : 'seen';

    if (action === 'undismiss') {
        db.run(`DELETE FROM notification_states WHERE user_identifier = ? AND notification_id = ? AND status = 'dismissed'`,
            [deviceId, notificationId],
            (err) => {
                if (err) return res.status(500).send('Error updating state.');
                res.status(200).send({ ok: true });
            }
        );
    } else {
        db.run(`INSERT OR REPLACE INTO notification_states (user_identifier, notification_id, status) VALUES (?, ?, ?)`,
            [deviceId, notificationId, status],
            (err) => {
                if (err) return res.status(500).send('Error updating state.');
                res.status(200).send({ ok: true });
            }
        );
    }
});

// --- Drive Sync Logic ---
const SYNC_URL = "https://script.google.com/macros/s/AKfycbx2DKePNUxupPKqSn9et5-PHpLvmMFkVcalJpm4xlJhc1ivXQjBKQI3iR7kI3fyJeO8gA/exec?type=notifications";

const syncDriveData = async () => {
    try {
        console.log('Starting Drive Sync...');
        // We need 'node-fetch' or similar in Node < 18, but let's assume Node 18+ or use dynamic import if needed.
        // For simplicity in this environment, we'll use the global fetch if available, or require it.
        // Since we are on Node 24 (per previous output), fetch is global.

        const response = await fetch(SYNC_URL);
        if (!response.ok) throw new Error('Failed to fetch from GAS');

        const files = await response.json();
        if (!Array.isArray(files)) throw new Error('Invalid data format from GAS');

        db.serialize(() => {
            const stmt = db.prepare(`
                INSERT INTO resources (drive_id, name, url, level, mime_type, updated_time)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(drive_id) DO UPDATE SET
                    name=excluded.name,
                    url=excluded.url,
                    level=excluded.level,
                    mime_type=excluded.mime_type,
                    updated_time=excluded.updated_time,
                    synced_at=CURRENT_TIMESTAMP
            `);

            files.forEach(f => {
                stmt.run(f.id, f.name, f.url, f.level, f.mimeType, f.updatedTime);
            });

            stmt.finalize();
        });
        console.log(`Synced ${files.length} files from Drive.`);
        return files.length;
    } catch (err) {
        console.error('Drive Sync Error:', err);
        throw err;
    }
};

app.post('/api/sync', verifyToken, async (req, res) => {
    try {
        const count = await syncDriveData();
        res.status(200).send({ message: 'Sync successful', count });
    } catch (err) {
        res.status(500).send('Sync failed.');
    }
});

app.get('/api/resources', verifyToken, (req, res) => {
    const { level } = req.query;
    let query = `SELECT * FROM resources`;
    let params = [];

    if (level && level !== 'all') {
        query += ` WHERE level = ?`;
        params.push(level);
    }

    query += ` ORDER BY updated_time DESC`;

    db.all(query, params, (err, rows) => {
        if (err) return res.status(500).send('Error fetching resources.');
        res.status(200).send(rows);
    });
});

// --- Schedule Routes ---
app.get('/api/user/schedule', verifyToken, (req, res) => {
    db.all(`SELECT * FROM schedules WHERE user_id = ? ORDER BY day, time`, [req.userId], (err, rows) => {
        if (err) return res.status(500).send('Error fetching schedule.');
        res.status(200).send(rows);
    });
});

app.post('/api/user/schedule', verifyToken, (req, res) => {
    const { day, subject, time, location } = req.body;
    if (!day || !subject || !time) return res.status(400).send('Missing fields.');

    db.run(`INSERT INTO schedules (user_id, day, subject, time, location) VALUES (?, ?, ?, ?, ?)`,
        [req.userId, day, subject, time, location],
        function (err) {
            if (err) return res.status(500).send('Error saving schedule.');
            res.status(200).send({ id: this.lastID, message: 'Schedule item added.' });
        }
    );
});

app.delete('/api/user/schedule/:id', verifyToken, (req, res) => {
    db.run(`DELETE FROM schedules WHERE id = ? AND user_id = ?`, [req.params.id, req.userId], function (err) {
        if (err) return res.status(500).send('Error deleting item.');
        res.status(200).send({ message: 'Item deleted.' });
    });
});

// Serve the main page
// Serve the main page
// --- Smart Attendance API (IoT) ---
app.post('/api/attendance/log', async (req, res) => {
    const { studentId, rssi, deviceId } = req.body;

    // 1. Validate Signal Strength (Proximity)
    if (rssi < -75) {
        return res.status(400).send({ message: 'Signal too weak. Move closer.' });
    }

    // 2. Log to DB (Postgres)
    try {
        // Mock DB insert
        // await pgPool.query('INSERT INTO attendance ...');
        console.log(`Attendance logged: ${studentId} via ${deviceId} (${rssi}dBm)`);

        // Real-time update to Dashboard
        io.emit('attendance_update', { studentId, timestamp: new Date() });

        res.status(200).send({ message: 'Attendance logged.' });
    } catch (err) {
        res.status(500).send({ message: 'Server error.' });
    }
});

// --- Automated Notifications (Cron) ---
// Check every hour (3600000 ms)
setInterval(async () => {
    try {
        const count = await syncDriveData();
        if (count > 0) {
            // Notify all students
            io.emit('new_resources', { count });

            // Create Notification Log
            const { Notification } = require('./models/MongoModels');
            new Notification({
                userId: 'all',
                title: 'New Resources Available',
                message: `${count} new files uploaded to Drive.`
            }).save();
        }
    } catch (e) {
        console.error('Scheduled sync failed:', e);
    }
}, 3600000);

app.get('/gpa', (req, res) => {
    const user = req.userId ? { username: 'Student' } : null;
    res.render('gpa-simulator', { user });
});

app.get('/projects', (req, res) => {
    const user = req.userId ? { username: 'Student' } : null;
    res.render('projects', { user });
});

app.get('/exams', (req, res) => {
    const user = req.userId ? { id: req.userId, username: 'Student' } : { id: 'guest', username: 'Guest' };
    res.render('exam', { user });
});

app.get('/dashboard', (req, res) => {
    // Add auth check here (middleware)
    const user = { username: 'Dr. Professor', email: 'prof@zagazig.edu.eg' };
    res.render('dashboard', { user });
});

app.get('/', (req, res) => {
    // Mock user for now, replace with actual auth logic later
    const user = req.userId ? { username: 'Student', email: 'student@zagazig.edu.eg' } : null;
    res.render('index', { user });
});

app.get('*', (req, res) => {
    // For SPA-like behavior or 404, currently redirecting to home or serving index
    // But for EJS, we might want specific pages. 
    // Keeping fallback to index for now but using render
    res.render('index', { user: null });
});

const http = require('http');
const socketIo = require('socket.io');

const server = http.createServer(app);
const io = socketIo(server);

// Socket.io Logic
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('join_exam', (examId) => {
        socket.join(examId);
        console.log(`Client ${socket.id} joined exam ${examId}`);
    });

    socket.on('exam_violation', (data) => {
        console.warn(`VIOLATION DETECTED: User ${data.userId} in Exam ${data.examId}`);
        // Log to MongoDB
        const { Log } = require('./models/MongoModels');
        new Log({
            level: 'warn',
            message: 'Exam Violation',
            metadata: data
        }).save();

        // Notify Professor (Room broadcast)
        io.to(`professor_${data.examId}`).emit('student_violation', data);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    // Initial Sync on startup
    // syncDriveData().catch(e => console.log('Initial sync failed, will retry on manual trigger.'));
});
