const express = require('express');
const router = express.Router();
const { login, register } = require('../controllers/authController');
const { ipLogger } = require('../middleware/ipLogger');

router.post('/login', ipLogger, login);
router.post('/register', ipLogger, register);

module.exports = router;
