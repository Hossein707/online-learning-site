const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    createdAt: {
        type: String
    },
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true
    },
    auther: {
        type: String,
    },
    tagList: [String]
    ,
    categorie: {
        type: String
    },
    image: {
        type: Object,
    }
});

const ArticleModel = mongoose.model("Article", articleSchema)
module.exports = ArticleModel;
