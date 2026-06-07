const bcrypt = require('bcryptjs');
const db = require('../config/db');
const { logActivity } = require('../middleware/ipLogger');

const SALT_ROUNDS = 12;

exports.updateUsername = async (req, res) => {
  const { currentUsername, newUsername } = req.body;
  if (!currentUsername || !newUsername) {
    return res.status(400).json({ message: 'Both current and new username are required' });
  }
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [currentUsername]);
    if (rows.length === 0) return res.status(404).json({ message: 'Current username not found' });

    await db.query('UPDATE users SET username = ? WHERE username = ?', [newUsername, currentUsername]);

    await logActivity(
      req.user.id, newUsername, 'UPDATE_SETTINGS',
      req.clientIp || '', req.headers['user-agent'] || '',
      `Changed username from ${currentUsername} to ${newUsername}`
    );

    res.json({ message: 'Username updated successfully', username: newUsername });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Username already taken' });
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updatePassword = async (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;
  if (!currentPassword || !newPassword || !confirmPassword) {
    return res.status(400).json({ message: 'All password fields are required' });
  }
  if (newPassword !== confirmPassword) {
    return res.status(400).json({ message: 'New passwords do not match' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE user_id = ?', [req.user.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(currentPassword, rows[0].password);
    if (!isMatch) return res.status(400).json({ message: 'Current password is incorrect' });

    if (newPassword.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    if (!/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      return res.status(400).json({ message: 'Password must contain at least one uppercase letter and one number' });
    }

    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    await db.query('UPDATE users SET password = ? WHERE user_id = ?', [hashedPassword, req.user.id]);

    await logActivity(
      req.user.id, req.user.username, 'UPDATE_SETTINGS',
      req.clientIp || '', req.headers['user-agent'] || '',
      'Changed password'
    );

    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
