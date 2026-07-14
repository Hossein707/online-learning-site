const fs = require('fs');
const path = require('path')

const MasterModel = require('../models/master');

exports.getMasters = async (req, res, next) => {
    try {
        const totalMaster = await MasterModel.find().countDocuments();
        const masters = await MasterModel.find();
        res.status(200).json({ masters, totalMaster });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.getMaster = async (req, res, next) => {
    const masterId = req.params.masterId;
    try {
        const master = await MasterModel.findById(masterId);
        if (!master) {
            const error = new Error('Could not find master.');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({ master });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.createMaster = async (req, res, next) => {
    try {
        const { createdAt, fullname, email, phoneNumber } = req.body;

        const image = req.file ? req.file.filename : "";

        const master = new MasterModel({
            createdAt,
            fullname,
            email,
            phoneNumber,
            image
        });
        await master.save();

        res.status(201).json({ message: 'master created.', master });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.updateMaster = async (req, res, next) => {
    const masterId = req.params.masterId;

    try {
        let { fullname, email, phoneNumber } = req.body;

        const image = req.file?.filename;

        const master = await MasterModel.findById(masterId);

        if (!master) {
            const error = new Error('Could not find the master.');
            error.statusCode = 404;
            throw error;
        }

        if (req.file) {
            if (image != master.image) {

                const imagePath = master.image;
                const filePath = path.join(__dirname, '..', 'public/images/master', imagePath);

                if (imagePath) {
                    fs.unlink(filePath, err => console.log(err));
                }
                master.image = image;
            }

        }

        master.fullname = fullname;
        master.email = email;
        master.phoneNumber = phoneNumber;

        await master.save();

        res.status(200).json({ message: 'master updated.', master });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};

exports.deleteMaster = async (req, res, next) => {
    const masterId = req.params.masterId;

    try {
        const master = await MasterModel.findById(masterId);
        if (!master) {
            const error = new Error('Could not find the master.');
            error.statusCode = 404;
            throw error;
        }

        const imagePath = master.image;
        const filePath = path.join(__dirname, '..', 'public/images/master', imagePath);
        if (imagePath != "") {
            fs.unlink(filePath, err => console.log(err));
        }

        await MasterModel.findByIdAndDelete(masterId);

        res.status(200).json({ message: 'master has been deleted.' });
    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 500;
        }
        next(err);
    }
};
