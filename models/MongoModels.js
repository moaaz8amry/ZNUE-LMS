const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
    level: { type: String, required: true }, // 'info', 'warn', 'error'
    message: { type: String, required: true },
    metadata: { type: Object },
    timestamp: { type: Date, default: Date.now }
});

const NotificationSchema = new mongoose.Schema({
    userId: { type: String, required: true }, // Can be linked to PG ID
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

const Log = mongoose.model('Log', LogSchema);
const Notification = mongoose.model('Notification', NotificationSchema);

module.exports = { Log, Notification };
