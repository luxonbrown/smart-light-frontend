const bcrypt = require('bcryptjs');
const db = require('../config/db');
const { logActivity } = require('../middleware/ipLogger');

const SALT_ROUNDS = 12;

exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT user_id, username, role, full_name, email, ip_address, is_blocked,
              created_at, last_login FROM users ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT user_id, username, role, full_name, email, ip_address, is_blocked,
              created_at, last_login FROM users WHERE user_id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.block = async (req, res) => {
  try {
    const [user] = await db.query('SELECT * FROM users WHERE user_id = ?', [req.params.id]);
    if (user.length === 0) return res.status(404).json({ message: 'User not found' });

    const newStatus = user[0].is_blocked ? 0 : 1;
    await db.query('UPDATE users SET is_blocked = ? WHERE user_id = ?', [newStatus, req.params.id]);

    await logActivity(
      req.user.id, req.user.username, 'BLOCK_USER',
      req.clientIp || '', req.headers['user-agent'] || '',
      `${newStatus ? 'Blocked' : 'Unblocked'} user ${user[0].username}`
    );

    res.json({ message: newStatus ? 'User blocked' : 'User unblocked', is_blocked: newStatus });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const [user] = await db.query('SELECT username FROM users WHERE user_id = ?', [req.params.id]);
    if (user.length === 0) return res.status(404).json({ message: 'User not found' });

    await db.query('DELETE FROM users WHERE user_id = ?', [req.params.id]);

    await logActivity(
      req.user.id, req.user.username, 'DELETE_USER',
      req.clientIp || '', req.headers['user-agent'] || '',
      `Deleted user ${user[0].username}`
    );

    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const hashedPassword = await bcrypt.hash('default123', salt);
    await db.query('UPDATE users SET password = ? WHERE user_id = ?', [hashedPassword, req.params.id]);
    res.json({ message: 'Password reset to default123' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
