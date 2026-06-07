const db = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT h.*, u.username as admin_name, u.full_name as admin_fullname,
       (SELECT COUNT(*) FROM rooms WHERE house_id = h.house_id) as total_rooms,
       (SELECT COUNT(*) FROM rooms WHERE house_id = h.house_id AND status = 'ON') as active_rooms
       FROM houses h JOIN users u ON h.user_id = u.user_id ORDER BY h.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMine = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT h.*,
       (SELECT COUNT(*) FROM rooms WHERE house_id = h.house_id) as total_rooms,
       (SELECT COUNT(*) FROM rooms WHERE house_id = h.house_id AND status = 'ON') as active_rooms
       FROM houses h WHERE h.user_id = ? ORDER BY h.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { house_name, address } = req.body;
  if (!house_name) return res.status(400).json({ message: 'House name is required' });

  try {
    const [result] = await db.query(
      'INSERT INTO houses (user_id, house_name, address) VALUES (?, ?, ?)',
      [req.user.id, house_name, address || '']
    );
    res.status(201).json({ message: 'House created', house_id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { house_name, address } = req.body;
  try {
    await db.query('UPDATE houses SET house_name=?, address=? WHERE house_id=? AND user_id=?',
      [house_name, address, req.params.id, req.user.id]);
    res.json({ message: 'House updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    await db.query('DELETE FROM houses WHERE house_id = ?', [req.params.id]);
    res.json({ message: 'House deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
