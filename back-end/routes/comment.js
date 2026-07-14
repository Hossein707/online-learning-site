const express = require('express');
const router = express.Router();

const commentController = require('../controllers/comment');

router.get('/comments', commentController.getComments);

// router.get('/comments/:commentId', commentController.getCourse);

// router.post('/comments', commentController.createComment);
router.post('/comments', commentController.createComment);

router.put('/comments/:commentId', commentController.updateComment);

router.delete('/comments/:commentId', commentController.deleteComment);


module.exports = router;
