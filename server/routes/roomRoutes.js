const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { ipLogger } = require('../middleware/ipLogger');
const ctrl = require('../controllers/roomController');

router.get('/', auth, ctrl.getAll);
router.get('/active', auth, ctrl.getActive);
router.post('/', auth, ipLogger, ctrl.create);
router.put('/:id', auth, ipLogger, ctrl.update);
router.delete('/:id', auth, ipLogger, ctrl.remove);
router.patch('/toggle/:id', auth, ipLogger, ctrl.toggle);

module.exports = router;
