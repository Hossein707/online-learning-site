// const { validationResult } = require('express-validator');

const fs = require('fs');
const path = require('path')

const ArticleModel = require('../models/article');
// const { json } = require('body-parser');

exports.getArticles = async (req, res, next) => {
    try {
        const totalArticle = await ArticleModel.find().countDocuments();
        const articles = await ArticleModel.find();
        res.status(200).json({ articles, totalArticle });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.getArticle = async (req, res, next) => {
    const articleId = req.params.articleId;
    try {
        const article = await ArticleModel.findById(articleId);
        if (!article) {
            const error = new Error('Could not find course.');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({ article });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.createArticle = async (req, res, next) => {
    try {
        const { createdAt, title, content, auther, tagList, categorie } = req.body;

        var parseTagList = JSON.parse(tagList);

        const image = req.file ? req.file.filename : "";

        const article = new ArticleModel({
            createdAt,
            title,
            content,
            auther,
            tagList: parseTagList,
            categorie,
            image
        });
        await article.save();

        res.status(201).json({ message: 'Article created.', article });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.updateArticle = async (req, res, next) => {
    const articleId = req.params.articleId;

    try {
        let { title, content, auther, tagList, categorie } = req.body;

        var parseTagList = JSON.parse(tagList);

        const image = req.file?.filename;

        const article = await ArticleModel.findById(articleId);

        if (!article) {
            const error = new Error('Could not find the article.');
            error.statusCode = 404;
            throw error;
        }

        if (req.file) {
            if (image != article.image) {

                const imagePath = article.image;
                const filePath = path.join(__dirname, '..', 'public/images/article', imagePath);

                if (imagePath) {
                    fs.unlink(filePath, err => console.log(err));
                }
                article.image = image;
            }

        }

        article.title = title;
        article.content = content;
        article.auther = auther;
        article.tagList = parseTagList;
        article.categorie = categorie;

        await article.save();

        res.status(200).json({ message: 'Article updated.', article });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.deleteArticle = async (req, res, next) => {
    const articleId = req.params.articleId;

    try {
        const article = await ArticleModel.findById(articleId);
        if (!article) {
            const error = new Error('Could not find the article.');
            error.statusCode = 404;
            throw error;
        }

        const imagePath = article.image;
        const filePath = path.join(__dirname, '..', 'public/images/article', imagePath);
        if (imagePath != "") {
            fs.unlink(filePath, err => console.log(err));
        }

        await ArticleModel.findByIdAndDelete(articleId);

        res.status(200).json({ message: 'Article has been deleted.' });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};
