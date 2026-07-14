const mongoose = require('mongoose');

// const tagSchema = new mongoose.Schema({ name:String })
const courseSchema = new mongoose.Schema({
    createdAt: {
        type: String
    },
    title: {
        type: String,
        required: true,
        min: 5
    },
    content: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        default: 0
    },
    masterId: {
        type: String
    },
    courseLevel: {
        type: String
    },
    tagList: [String]
    ,
    preNeededList: [String]
    ,
    categorie: {
        type: String
    },
    image: {
        type: Object,
    },
    videoes: [Object]
    ,
    comments: [Object]
});

const CourseModel = mongoose.model("Course", courseSchema)
module.exports = CourseModel
