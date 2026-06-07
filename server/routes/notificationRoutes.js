const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const ctrl = require('../controllers/notificationController');

router.get('/', auth, ctrl.getMine);
router.get('/unread-count', auth, ctrl.getUnreadCount);
router.put('/read/:id', auth, ctrl.markRead);
router.put('/read-all', auth, ctrl.markAllRead);

module.exports = router;
