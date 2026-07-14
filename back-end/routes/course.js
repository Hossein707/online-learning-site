const express = require('express');
const router = express.Router();

const courseController = require('../controllers/course');
const imageUploader = require('../utils/imageUploader');
const videoUploader = require('../utils/videoUploader');
// const videoUpload = require('../utils/multer');

router.get('/courses', courseController.getCourses);


router.get('/courses/:courseId', courseController.getCourse);
router.get('/courses/:courseId/comments', courseController.getCourseComments);
router.get('/courses/:courseId/videos', courseController.getCourseVideos);


router.post('/courses', imageUploader("course").single('image'), courseController.createCourse);
router.post('/uploadvideoes',videoUploader().single('videoes'),courseController.uploadVideoes)
// videoUpload().array('videoes'),
router.post('/courses/:courseId/comments', courseController.createComment);

router.put('/courses/:courseId', imageUploader("course").single('image'), courseController.updateCourse);
router.put('/courses/:courseId/comments/:commentId', courseController.updateCourseComment);

router.delete('/courses/:courseId', courseController.deleteCourse);
router.delete('/courses/:courseId/comments/:commentId', courseController.deleteCourseComment);
router.delete('/courses/:courseId/videos/:videoId', courseController.deleteCourseVideo);

module.exports = router;
