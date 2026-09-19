const db = require('../database/connection');
const missionService = require('../services/missionService');

exports.listarMissoes = async (req, res) => {
  const { categoria, status } = req.query;

  try {
    // TODO: BANCO DE DADOS - Filtrar missões ativas
    /*
    let query = 'SELECT * FROM missoes WHERE ativa = true';
    let params = [];

    if (categoria) {
      query += ' AND categoria = ?';
      params.push(categoria);
    }

    const [missoes] = await db.execute(query, params);
    return res.json(missoes);
    */

    return res.json([
      {
        id: 1,
        titulo: 'Bem-vindo à Expo Week',
        descricao: 'Escaneie o QR Code no estande de abertura',
        xp_recompensa: 100,
        categoria: 'Evento',
        exige_qr_code: true
      }
    ]);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao listar missões' });
  }
};

exports.obterDetalhesMissao = async (req, res) => {
  const { id } = req.params;

  try {
    // TODO: BANCO DE DADOS - Buscar missão por ID
    /*
    const [missoes] = await db.execute('SELECT * FROM missoes WHERE id = ?', [id]);
    if (missoes.length === 0) {
      return res.status(404).json({ error: 'Missão não encontrada' });
    }
    return res.json(missoes[0]);
    */

    return res.json({
      id: id,
      titulo: 'Palestra de Inovação',
      descricao: 'Participe da palestra na sala 12',
      dificuldade: 'Fácil',
      xp_recompensa: 50,
      local: 'Auditório Principal'
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar detalhes da missão' });
  }
};

exports.concluirMissao = async (req, res) => {
  const { id } = req.params;
  const { qr_code } = req.body;

  try {
    const resultado = await missionService.concluirMissao(req.userId, id, qr_code);
    return res.json(resultado);
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Erro ao concluir missão' });
  }
};