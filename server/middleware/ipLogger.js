const pool = require('../config/db');

const ipLogger = async (req, res, next) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
  req.clientIp = ip.replace('::ffff:', '');
  next();
};

const logActivity = async (userId, username, action, ip, userAgent, details = '') => {
  try {
    await pool.query(
      `INSERT INTO activity_logs (user_id, username, ip_address, user_agent, action, details)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, username, ip, userAgent || '', action, details]
    );
  } catch (err) {
    console.error('Log error:', err);
  }
};

module.exports = { ipLogger, logActivity };
