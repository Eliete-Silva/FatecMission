const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/perfil', userController.obterPerfil);
router.get('/conquistas', userController.obterConquistas);

module.exports = router;