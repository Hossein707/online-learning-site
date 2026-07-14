const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    createdAt: {
        type: String
    },
    courseId: {
        type: String,
    },
    articleId: {
        type: String,
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
});

const CommentModel = mongoose.model("Comment", commentSchema)
module.exports = CommentModel
