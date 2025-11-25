const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', newsController.getAll);
router.get('/:id', newsController.getOne);
router.post('/', auth, upload.single('image'), newsController.createNews);
router.put('/:id', auth, upload.single('image'), newsController.update);
router.delete('/:id', auth, newsController.remove);

module.exports = router;
