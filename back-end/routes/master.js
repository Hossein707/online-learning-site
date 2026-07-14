const express = require('express');
const router = express.Router();

const masterController = require('../controllers/master');
const imageUploader = require('../utils/imageUploader');

router.get('/masters', masterController.getMasters);

router.get('/masters/:masterId', masterController.getMaster);

router.post('/masters', imageUploader("master").single('image'), masterController.createMaster);

router.put('/masters/:masterId', imageUploader("master").single('image'), masterController.updateMaster);

router.delete('/masters/:masterId', masterController.deleteMaster);

module.exports = router;