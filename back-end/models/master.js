const mongoose = require('mongoose');

const masterSchema = new mongoose.Schema({
    createdAt: {
        type: String
    },
    fullname: {
        type: String,
        required: true,
        min: 3
    },
    email: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    image: {
        type: Object
    }
})

const MasterModel = mongoose.model("Master", masterSchema);
module.exports = MasterModel;