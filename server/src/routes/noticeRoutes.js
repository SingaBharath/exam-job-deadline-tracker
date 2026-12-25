const express = require('express');
const noticeController = require('../controllers/noticeController');
const { protect } = require('../middleware/authMiddleware');
const {
  validateNoticeId,
  validateCreateNotice,
  validateUpdateNotice,
} = require('../middleware/validateNotice');

const router = express.Router();

// Every notice endpoint requires authentication
router.use(protect);

router.post('/', validateCreateNotice, noticeController.create);
router.get('/', noticeController.list);
router.get('/:id', validateNoticeId, noticeController.getOne);
router.put('/:id', validateNoticeId, validateUpdateNotice, noticeController.update);
router.delete('/:id', validateNoticeId, noticeController.remove);

module.exports = router;
