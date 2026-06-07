const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { logActivity } = require('../middleware/ipLogger');

const SALT_ROUNDS = 12;

function sanitize(str) {
  return str.replace(/[<>"'&]/g, '');
}

exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [sanitize(username)]);
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];

    if (user.is_blocked) {
      return res.status(403).json({ message: 'Account is blocked. Contact company admin.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const ip = req.clientIp || req.ip;

    await db.query('UPDATE users SET last_login = NOW(), ip_address = ? WHERE user_id = ?', [ip, user.user_id]);

    await logActivity(
      user.user_id, user.username, 'LOGIN',
      ip, req.headers['user-agent'] || '',
      `User ${user.username} logged in`
    );

    const token = jwt.sign(
      { id: user.user_id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.user_id,
        username: user.username,
        role: user.role,
        full_name: user.full_name,
        email: user.email,
        ip_address: ip,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.register = async (req, res) => {
  const { username, password, full_name, email } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  if (password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters' });
  }

  if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    return res.status(400).json({ message: 'Password must contain at least one uppercase letter and one number' });
  }

  const safeUsername = sanitize(username);

  try {
    const [existing] = await db.query('SELECT * FROM users WHERE username = ?', [safeUsername]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Username already exists' });
    }

    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const hashedPassword = await bcrypt.hash(password, salt);

    const ip = req.clientIp || req.ip;

    const [result] = await db.query(
      'INSERT INTO users (username, password, role, full_name, email, ip_address) VALUES (?, ?, ?, ?, ?, ?)',
      [safeUsername, hashedPassword, 'admin', sanitize(full_name || ''), sanitize(email || ''), ip]
    );

    await logActivity(
      result.insertId, safeUsername, 'REGISTER',
      ip, req.headers['user-agent'] || '',
      `New admin registered: ${safeUsername}`
    );

    res.status(201).json({ message: 'Admin created successfully' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
