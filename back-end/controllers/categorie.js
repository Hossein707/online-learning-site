const fs = require('fs');
const path = require('path')

const CategorieModel = require('../models/categorie');

exports.getCategories = async (req, res, next) => {
    try {
        const totalCategorie = await CategorieModel.find().countDocuments();
        const categories = await CategorieModel.find();
        res.status(200).json({ categories, totalCategorie });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.getCategorie = async (req, res, next) => {
    const categorieId = req.params.categorieId;
    try {
        const categorie = await CategorieModel.findById(categorieId);
        if (!categorie) {
            const error = new Error('Could not find categorie.');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({ categorie });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.createCategorie = async (req, res, next) => {
    try {
        const { title } = req.body;

        const image = req.file ? req.file.filename : "";

        const categorie = new CategorieModel({
            title,
            image
        });
        await categorie.save();

        res.status(201).json({ message: 'categorie created.', categorie });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.updateCategorie = async (req, res, next) => {
    const categorieId = req.params.categorieId;

    try {
        let { title } = req.body;

        const categorie = await CategorieModel.findById(categorieId);

        if (!categorie) {
            const error = new Error('Could not find the categorie.');
            error.statusCode = 404;
            throw error;
        }

        categorie.title = title;

        await categorie.save();

        res.status(200).json({ message: 'categorie updated.', categorie });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.deleteCategorie = async (req, res, next) => {
    const categorieId = req.params.categorieId;

    try {
        const categorie = await CategorieModel.findById(categorieId);
        if (!categorie) {
            const error = new Error('Could not find the categorie.');
            error.statusCode = 404;
            throw error;
        }

        const imagePath = categorie.image;
        const filePath = path.join(__dirname, '..', 'public/images/categorie', imagePath);
        if (imagePath != "") {
            fs.unlink(filePath, err => console.log(err));
        }

        await CategorieModel.findByIdAndDelete(categorieId);

        res.status(200).json({ message: 'categorie has been deleted.' });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};
