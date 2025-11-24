const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'users.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ' + dbPath + ': ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');

        // Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            email TEXT UNIQUE,
            password TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Courses Table
        db.run(`CREATE TABLE IF NOT EXISTS courses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            name TEXT,
            grade REAL,
            credits INTEGER,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )`);

        // Visitor Count Table
        db.run(`CREATE TABLE IF NOT EXISTS visitor_count (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            count INTEGER DEFAULT 0
        )`, (err) => {
            if (!err) {
                // Initialize counter if not exists
                db.run(`INSERT OR IGNORE INTO visitor_count (id, count) VALUES (1, 120182)`);
            }
        });

        // Notification States Table
        db.run(`CREATE TABLE IF NOT EXISTS notification_states (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_identifier TEXT, -- Can be user_id or device_id
            notification_id TEXT,
            status TEXT, -- 'seen' or 'dismissed'
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(user_identifier, notification_id)
        )`);

        // Resources Table (Synced from Drive)
        db.run(`CREATE TABLE IF NOT EXISTS resources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            drive_id TEXT UNIQUE,
            name TEXT,
            url TEXT,
            level TEXT,
            mime_type TEXT,
            updated_time TEXT,
            synced_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Schedules Table
        db.run(`CREATE TABLE IF NOT EXISTS schedules (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            day TEXT,
            subject TEXT,
            time TEXT,
            location TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )`);
    }
});

module.exports = db;
