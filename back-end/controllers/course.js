// const { validationResult } = require('express-validator');

const fs = require('fs');
const path = require('path')

const CourseModel = require('../models/course');

exports.getCourses = async (req, res, next) => {
    try {
        const totalCourse = await CourseModel.find().countDocuments();
        const courses = await CourseModel.find();
        res.status(200).json({ courses, totalCourse });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.getCourse = async (req, res, next) => {
    const courseId = req.params.courseId;
    try {
        const course = await CourseModel.findById(courseId);
        if (!course) {
            const error = new Error('Could not find course.');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({ course });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.getCourseComments = async (req, res, next) => {
    const courseId = req.params.courseId;
    try {
        const course = await CourseModel.findById(courseId);
        if (!course) {
            const error = new Error('Could not find course.');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({ comments: course.comments });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};



exports.getCourseVideos = async (req, res, next) => {
    const courseId = req.params.courseId;
    try {
        const course = await CourseModel.findById(courseId);
        if (!course) {
            const error = new Error('Could not find course.');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({ videos: course.videoes });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.uploadVideoes = async (req, res, next) => {
    try {
        const { _id, courseId, title } = req.body;
        const videoes = req.file ? req.file.filename : "";

        const course = await CourseModel.findById(courseId);

        const number = course.videoes?.length + 1;

        const myarr = course.videoes.push({ _id, name: videoes, title, number })
        await course.save();

        res.status(201).json({ message: 'video created.', video: course.videoes[myarr - 1] });

    } catch (error) {

    }
}
exports.createCourse = async (req, res, next) => {
    try {
        const { createdAt, title, content, price, masterId, courseLevel, tagList, preNeededList, categorie } = req.body;

        var parseTagList = JSON.parse(tagList);
        var parsePreNeededList = JSON.parse(preNeededList);

        const image = req.file ? req.file.filename : "";

        const course = new CourseModel({
            createdAt,
            title,
            content,
            price,
            masterId,
            courseLevel,
            tagList: parseTagList,
            preNeededList: parsePreNeededList,
            categorie,
            image
        });
        await course.save();

        res.status(201).json({ message: 'Course created.', course });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.createComment = async (req, res, next) => {
    try {

        const { _id, createdAt, courseId, articleId, name, email, content } = req.body;
        const course = await CourseModel.findById(courseId);

        const myarr = course.comments.push({ _id, createdAt, courseId, articleId, name, email, content })
        await course.save();

        res.status(201).json({ message: 'Comment created.', comment: course.comments[myarr - 1] });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.updateCourse = async (req, res, next) => {
    const courseId = req.params.courseId;

    try {
        let { title, content, price, masterId, courseLevel, tagList, preNeededList, categorie } = req.body;

        var parseTagList = JSON.parse(tagList);
        var parsePreNeededList = JSON.parse(preNeededList);

        const image = req.file?.filename;

        const course = await CourseModel.findById(courseId);

        if (!course) {
            const error = new Error('Could not find the course.');
            error.statusCode = 404;
            throw error;
        }

        if (req.file) {
            if (image != course.image) {

                const imagePath = course.image;
                const filePath = path.join(__dirname, '..', 'public/images/course', imagePath);

                if (imagePath) {
                    fs.unlink(filePath, err => console.log(err));
                }
                course.image = image;
            }

        }

        course.title = title;
        course.content = content;
        course.price = price;
        course.masterId = masterId;
        course.courseLevel = courseLevel;
        course.tagList = parseTagList;
        course.preNeededList = parsePreNeededList;
        course.categorie = categorie;

        await course.save();

        res.status(200).json({ message: 'Course updated.', course });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.updateCourseComment = async (req, res, next) => {
    const courseId = req.params.courseId;
    const commentId = req.params.commentId;

    try {
        let { content } = req.body;

        const course = await CourseModel.findById(courseId);

        if (!course) {
            const error = new Error('Could not find the course.');
            error.statusCode = 404;
            throw error;
        }

        const indexOfComment = course.comments.findIndex(comment => comment._id === commentId);
        course.comments[indexOfComment].content = content;

        course.markModified('comments');
        await course.save();

        res.status(200).json({ message: 'Comment updated.', comment: course.comments[indexOfComment] });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.deleteCourse = async (req, res, next) => {
    const courseId = req.params.courseId;

    try {
        const course = await CourseModel.findById(courseId);
        if (!course) {
            const error = new Error('Could not find the course.');
            error.statusCode = 404;
            throw error;
        }

        const imagePath = course.image;
        const filePath = path.join(__dirname, '..', 'public/images/course', imagePath);
        if (imagePath != "") {
            fs.unlink(filePath, err => console.log(err));
        }

        course.videoes.map(video => {
            const videofilePath = path.join(__dirname, '..', 'public/videoes', video.name);
            console.log(videofilePath);
            if (videofilePath != "") {
                fs.unlink(videofilePath, err => console.log(err))
            }
        })

        await CourseModel.findByIdAndDelete(courseId);

        res.status(200).json({ message: 'Course has been deleted.' });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};



exports.deleteCourseComment = async (req, res, next) => {
    const courseId = req.params.courseId;
    const commentId = req.params.commentId;



    try {
        const course = await CourseModel.findById(courseId);
        if (!course) {
            const error = new Error('Could not find the course.');
            error.statusCode = 404;
            throw error;
        }

        const updatedCourseComments = course.comments.filter(comment => comment._id !== commentId)
        course.comments = updatedCourseComments;
        await course.save();

        res.status(200).json({ message: 'CourseComment has been deleted.' });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.deleteCourseVideo = async (req, res, next) => {
    const courseId = req.params.courseId;
    const videoId = req.params.videoId;

    try {
        const course = await CourseModel.findById(courseId);
        if (!course) {
            const error = new Error('Could not find the course.');
            error.statusCode = 404;
            throw error;
        }

        const indexOfVideo = course.videoes.findIndex(video => video._id === videoId);
        const videoPath = course.videoes[indexOfVideo].name;
        const filePath = path.join(__dirname, '..', 'public/videoes', videoPath);
        if (videoPath != "") {
            fs.unlink(filePath, err => console.log(err));
        }


        const updatedCourseVideoes = course.videoes.filter(video => video._id !== videoId)
        course.videoes = updatedCourseVideoes;
        await course.save();

        res.status(200).json({ message: 'CourseVideo has been deleted.' });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }

}