const db = require('../config/db');
const { logActivity } = require('../middleware/ipLogger');
const { sendFeedbackNotification } = require('../services/emailService');

exports.send = async (req, res) => {
  const { fullname, email, subject, message } = req.body;
  if (!fullname || !email || !subject || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO feedback (fullname, email, subject, message, user_id) VALUES (?, ?, ?, ?, ?)',
      [fullname, email, subject, message, req.user?.id || null]
    );

    const feedbackId = result.insertId;

    const [companyUsers] = await db.query(
      'SELECT user_id FROM users WHERE role = ?',
      ['company_admin']
    );

    for (const cu of companyUsers) {
      await db.query(
        'INSERT INTO notifications (user_id, title, message, type, reference_id) VALUES (?, ?, ?, ?, ?)',
        [cu.user_id, `New Feedback: ${subject}`, `From ${fullname}: ${message.substring(0, 200)}`, 'feedback', feedbackId]
      );
    }

    sendFeedbackNotification({ fullname, email, subject, message });

    res.status(201).json({ message: 'Feedback sent successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const query = `SELECT f.*, u.username FROM feedback f
                   LEFT JOIN users u ON f.user_id = u.user_id
                   ORDER BY f.created_at DESC`;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.respond = async (req, res) => {
  const { admin_reply } = req.body;
  if (!admin_reply) return res.status(400).json({ message: 'Reply is required' });

  try {
    const [feedback] = await db.query('SELECT * FROM feedback WHERE feedback_id = ?', [req.params.id]);

    await db.query(
      'UPDATE feedback SET admin_reply=?, status="responded", replied_at=NOW() WHERE feedback_id=?',
      [admin_reply, req.params.id]
    );

    if (feedback.length > 0 && feedback[0].user_id) {
      await db.query(
        'INSERT INTO notifications (user_id, title, message, type, reference_id) VALUES (?, ?, ?, ?, ?)',
        [feedback[0].user_id, `Response: ${feedback[0].subject}`, `Company replied: ${admin_reply.substring(0, 200)}`, 'feedback_response', req.params.id]
      );
    }

    await logActivity(
      req.user.id, req.user.username, 'RESPOND_FEEDBACK',
      req.clientIp || '', req.headers['user-agent'] || '',
      `Responded to feedback #${req.params.id}`
    );

    res.json({ message: 'Reply sent' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.markReviewed = async (req, res) => {
  try {
    await db.query('UPDATE feedback SET status="reviewed" WHERE feedback_id=?', [req.params.id]);
    res.json({ message: 'Marked as reviewed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    await db.query('DELETE FROM feedback WHERE feedback_id = ?', [req.params.id]);
    res.json({ message: 'Feedback deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
