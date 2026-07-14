const CommentModel = require('../models/comment');
const CourseModel = require('../models/course');

exports.getComments = async (req, res, next) => {
    try {
        const totalComment = await CommentModel.find().countDocuments();
        const comments = await CommentModel.find();
        res.status(200).json({ comments, totalComment });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

// exports.getCourse = async (req, res, next) => {
//     const courseId = req.params.courseId;
//     try {
//         const course = await CommentModel.findById(courseId);
//         if (!course) {
//             const error = new Error('Could not find course.');
//             error.statusCode = 404;
//             throw error;
//         }
//         res.status(200).json({ course });
//     } catch (err) {
//         if (!err.statusCode) {
//             err.statusCode = 500;
//         }
//         next(err);
//     }
// };





// exports.createComment = async (req, res, next) => {
//     try {
//         const { createdAt, courseId, articleId, name, email, content } = req.body;


//         const comment = new CommentModel({
//             createdAt,
//             courseId,
//             articleId,
//             name,
//             email,
//             content,

//         });
//         await comment.save();





//         res.status(201).json({ message: 'Comment created.', comment });
//     } catch (err) {
//         if (!err.statusCode) {
//             err.statusCode = 500;
//         }
//         next(err);
//     }
// };







exports.updateComment = async (req, res, next) => {
    const commentId = req.params.commentId;

    try {
        let { content } = req.body;

        const comment = await CommentModel.findById(commentId);

        if (!comment) {
            const error = new Error('Could not find the comment.');
            error.statusCode = 404;
            throw error;
        }

        comment.content = content;

        await comment.save();

        res.status(200).json({ message: 'comment updated.', comment });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

// exports.deleteComment = async (req, res, next) => {
//     const commentId = req.params.commentId;

//     try {
//         const comment = await CommentModel.findById(commentId);
//         if (!comment) {
//             const error = new Error('Could not find the course.');
//             error.statusCode = 404;
//             throw error;
//         }


//         await CommentModel.findByIdAndDelete(commentId);

//         res.status(200).json({ message: 'comment has been deleted.' });
//     } catch (err) {
//         if (!err.statusCode) {
//             err.statusCode = 500;
//         }
//         next(err);
//     }
// };


exports.deleteComment = async (req, res, next) => {
    const commentId = req.params.commentId;

    console.log(commentId)

    // try {
    //     const comment = await CourseModel.findById(commentId);
    //     if (!comment) {
    //         const error = new Error('Could not find the course.');
    //         error.statusCode = 404;
    //         throw error;
    //     }


    //     await CommentModel.findByIdAndDelete(commentId);

    //     res.status(200).json({ message: 'comment has been deleted.' });
    // } catch (err) {
    //     if (!err.statusCode) {
    //         err.statusCode = 500;
    //     }
    //     next(err);
    // }
};




// exports.deleteSelectedComment = async (req, res, next) => {
//     const { selectedComments } = req.body;

//     try {
//         const comments = await CommentModel.find({courseId:selectedComments});
//         console.log(comments)
//         // if (!comment) {
//         //     const error = new Error('Could not find the course.');
//         //     error.statusCode = 404;
//         //     throw error;
//         // }


//         // await CommentModel.findByIdAndDelete(commentId);

//         // res.status(200).json({ message: 'comment has been deleted.' });
//     } catch (err) {
//         if (!err.statusCode) {
//             err.statusCode = 500;
//         }
//         next(err);
//     }
// };