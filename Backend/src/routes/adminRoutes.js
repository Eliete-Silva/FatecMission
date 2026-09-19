const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

// Garante que a pessoa esteja logada e seja do tipo 'admin'
router.use(authMiddleware, adminMiddleware);

router.get('/indicadores', adminController.obterIndicadores);
router.post('/missoes', adminController.criarMissao);
router.put('/missoes/:id', adminController.editarMissao);
router.patch('/missoes/:id/status', adminController.alterarStatusMissao);
router.delete('/missoes/:id', adminController.deletarMissao);

module.exports = router;