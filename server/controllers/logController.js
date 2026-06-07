const db = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM activity_logs ORDER BY timestamp DESC LIMIT 200'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getByUser = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM activity_logs WHERE user_id = ? ORDER BY timestamp DESC LIMIT 100',
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const [users] = await db.query('SELECT COUNT(*) as total FROM users WHERE role = ?', ['admin']);
    const [houses] = await db.query('SELECT COUNT(*) as total FROM houses');
    const [rooms] = await db.query('SELECT COUNT(*) as total FROM rooms');
    const [activeRooms] = await db.query("SELECT COUNT(*) as total FROM rooms WHERE status = 'ON'");
    const [feedback] = await db.query('SELECT COUNT(*) as total FROM feedback');
    const [pendingFeedback] = await db.query("SELECT COUNT(*) as total FROM feedback WHERE status = 'pending'");
    const [onlineUsers] = await db.query(
      "SELECT COUNT(*) as total FROM activity_logs WHERE action = 'LOGIN' AND timestamp >= NOW() - INTERVAL 1 HOUR"
    );

    res.json({
      total_users: users[0].total,
      total_houses: houses[0].total,
      total_rooms: rooms[0].total,
      active_rooms: activeRooms[0].total,
      total_feedback: feedback[0].total,
      pending_feedback: pendingFeedback[0].total,
      online_users: onlineUsers[0].total,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
