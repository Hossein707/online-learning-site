const mongoose = require('mongoose');

const categorieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    image: {
        type: Object,
    }
})

const CategorieModel = mongoose.model("Categorie", categorieSchema);
module.exports = CategorieModel;