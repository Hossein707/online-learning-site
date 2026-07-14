const express = require('express');
const router = express.Router();

const categorieController = require('../controllers/categorie');
const imageUploader = require('../utils/imageUploader');


router.get('/categories', categorieController.getCategories);

router.get('/categories/:categorieId', categorieController.getCategorie);

router.post('/categories', imageUploader("categorie").single('image'), categorieController.createCategorie);

router.put('/categories/:categorieId', categorieController.updateCategorie);

router.delete('/categories/:categorieId', categorieController.deleteCategorie);

module.exports = router;
