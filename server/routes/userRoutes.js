const express = require('express');
const router = express.Router();
const { auth, companyOnly } = require('../middleware/auth');
const { ipLogger } = require('../middleware/ipLogger');
const ctrl = require('../controllers/userController');

router.get('/', auth, companyOnly, ctrl.getAll);
router.get('/:id', auth, companyOnly, ctrl.getById);
router.put('/block/:id', auth, companyOnly, ipLogger, ctrl.block);
router.delete('/:id', auth, companyOnly, ipLogger, ctrl.remove);
router.put('/reset-password/:id', auth, companyOnly, ctrl.resetPassword);

module.exports = router;
