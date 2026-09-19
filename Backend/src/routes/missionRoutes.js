const express = require('express');
const router = express.Router();
const missionController = require('../controllers/missionController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', missionController.listarMissoes);
router.get('/:id', missionController.obterDetalhesMissao);
router.post('/:id/concluir', missionController.concluirMissao);

module.exports = router;