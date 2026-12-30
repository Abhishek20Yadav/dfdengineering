const router = require('express').Router();
const auth = require('../middleware/auth');
const { list, save, remove } = require('../controllers/itemController')(require('../models/Project'));

router.use(auth);
router.get('/', list);
router.put('/:id', save);
router.delete('/:id', remove);

module.exports = router;
