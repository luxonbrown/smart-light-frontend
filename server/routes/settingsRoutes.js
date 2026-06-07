const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { ipLogger } = require('../middleware/ipLogger');
const { updateUsername, updatePassword } = require('../controllers/settingsController');

router.put('/username', auth, ipLogger, updateUsername);
router.put('/password', auth, ipLogger, updatePassword);

module.exports = router;
