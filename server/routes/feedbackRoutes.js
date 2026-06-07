const express = require('express');
const router = express.Router();
const { auth, companyOnly } = require('../middleware/auth');
const { ipLogger } = require('../middleware/ipLogger');
const ctrl = require('../controllers/feedbackController');

router.post('/', auth, ctrl.send);
router.get('/', auth, ctrl.getAll);
router.put('/respond/:id', auth, companyOnly, ipLogger, ctrl.respond);
router.put('/review/:id', auth, companyOnly, ctrl.markReviewed);
router.delete('/:id', auth, companyOnly, ctrl.remove);

module.exports = router;
