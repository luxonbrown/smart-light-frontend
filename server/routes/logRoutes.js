const express = require('express');
const router = express.Router();
const { auth, companyOnly } = require('../middleware/auth');
const ctrl = require('../controllers/logController');

router.get('/', auth, companyOnly, ctrl.getAll);
router.get('/user/:id', auth, companyOnly, ctrl.getByUser);
router.get('/stats', auth, ctrl.getStats);

module.exports = router;
