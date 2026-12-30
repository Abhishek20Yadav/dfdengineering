const router = require('express').Router();
const auth = require('../middleware/auth');
const { getMe, updateMe } = require('../controllers/userController');

router.get('/', auth, getMe);
router.patch('/', auth, updateMe);

module.exports = router;
