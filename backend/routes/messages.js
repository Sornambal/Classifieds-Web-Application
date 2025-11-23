const express = require('express');
const {
  getMessages,
  getProductMessages,
  createMessage,
  markAsRead
} = require('../controllers/messages');

const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // All routes require authentication

router
  .route('/')
  .get(getMessages)
  .post(createMessage);

router
  .route('/:productId')
  .get(getProductMessages);

router
  .route('/:id/read')
  .put(markAsRead);

module.exports = router;
