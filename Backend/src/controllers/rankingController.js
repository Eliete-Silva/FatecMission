const rankingService = require('../services/rankingService');

exports.obterRanking = async (req, res) => {
  try {
    const ranking = await rankingService.obterRankingGeral();
    return res.json(ranking);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao carregar ranking' });
  }
};