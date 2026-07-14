const express = require('express');
const router = express.Router();

const articleController = require('../controllers/article');
const upload = require('../utils/multer');
// const { isAuth } = require('../middlewares/is-auth');

router.get('/articles', articleController.getArticles);

router.get('/articles/:articleId', articleController.getArticle);

router.post('/articles', upload("article").single('image'), articleController.createArticle);

router.put('/articles/:articleId', upload("article").single('image'), articleController.updateArticle);

router.delete('/articles/:articleId', articleController.deleteArticle);

module.exports = router;
