const db = require('../config/db');
const { logActivity } = require('../middleware/ipLogger');

exports.getAll = async (req, res) => {
  try {
    let query = `SELECT r.*, h.house_name, h.user_id as owner_id
                 FROM rooms r LEFT JOIN houses h ON r.house_id = h.house_id`;
    const params = [];

    if (req.user.role === 'admin') {
      query += ` WHERE r.user_id = ?`;
      params.push(req.user.id);
    }

    if (req.query.room_type) {
      query += params.length > 0 ? ' AND' : ' WHERE';
      query += ' r.room_type = ?';
      params.push(req.query.room_type);
    }

    query += ' ORDER BY r.created_at DESC';
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getActive = async (req, res) => {
  try {
    let query = `SELECT r.*, h.house_name, u.full_name as owner_name
                 FROM rooms r
                 LEFT JOIN houses h ON r.house_id = h.house_id
                 LEFT JOIN users u ON r.user_id = u.user_id
                 WHERE r.status = 'ON'`;
    const params = [];
    if (req.user.role === 'admin') {
      query += ' AND r.user_id = ?';
      params.push(req.user.id);
    }
    query += ' ORDER BY r.created_at DESC';
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { room_name, number_of_bulbs, house_id, room_type, brightness } = req.body;
  if (!room_name || !number_of_bulbs) {
    return res.status(400).json({ message: 'Room name and number of bulbs are required' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO rooms (room_name, number_of_bulbs, house_id, room_type, brightness, user_id) VALUES (?, ?, ?, ?, ?, ?)',
      [room_name, parseInt(number_of_bulbs), house_id || null, room_type || 'Living Room', brightness || 100, req.user.id]
    );

    await logActivity(
      req.user.id, req.user.username, 'CREATE_ROOM',
      req.clientIp || '', req.headers['user-agent'] || '',
      `Created room ${room_name}`
    );

    res.status(201).json({ message: 'Room created', room_id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { room_name, number_of_bulbs, house_id, room_type, brightness } = req.body;
  try {
    await db.query(
      'UPDATE rooms SET room_name=?, number_of_bulbs=?, house_id=?, room_type=?, brightness=? WHERE room_id=?',
      [room_name, parseInt(number_of_bulbs), house_id || null, room_type, brightness, req.params.id]
    );

    await logActivity(
      req.user.id, req.user.username, 'UPDATE_ROOM',
      req.clientIp || '', req.headers['user-agent'] || '',
      `Updated room ${room_name}`
    );

    res.json({ message: 'Room updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const [room] = await db.query('SELECT room_name FROM rooms WHERE room_id = ?', [req.params.id]);
    await db.query('DELETE FROM rooms WHERE room_id = ?', [req.params.id]);

    await logActivity(
      req.user.id, req.user.username, 'DELETE_ROOM',
      req.clientIp || '', req.headers['user-agent'] || '',
      room.length > 0 ? `Deleted room ${room[0].room_name}` : 'Deleted room'
    );

    res.json({ message: 'Room deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.toggle = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM rooms WHERE room_id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Room not found' });

    const newStatus = rows[0].status === 'ON' ? 'OFF' : 'ON';
    await db.query('UPDATE rooms SET status = ? WHERE room_id = ?', [newStatus, req.params.id]);

    await logActivity(
      req.user.id, req.user.username, 'TOGGLE_LIGHT',
      req.clientIp || '', req.headers['user-agent'] || '',
      `Toggled ${rows[0].room_name} to ${newStatus}`
    );

    res.json({ message: `Light turned ${newStatus}`, status: newStatus });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
