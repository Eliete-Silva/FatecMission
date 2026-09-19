const db = require('../database/connection');

exports.obterPerfil = async (req, res) => {
  try {
    // TODO: BANCO DE DADOS - Obter dados do perfil e conquistas do usuário logado
    /*
    const [user] = await db.execute(
      'SELECT id, nome, email, curso, semestre, xp_total, nivel FROM usuarios WHERE id = ?',
      [req.userId]
    );

    if (user.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    return res.json(user[0]);
    */

    return res.json({
      id: req.userId,
      nome: 'Usuário Exemplo',
      email: 'exemplo@fatec.sp.gov.br',
      curso: 'Análise e Desenvolvimento de Sistemas',
      semestre: 3,
      xp_total: 250,
      nivel: 3
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar perfil' });
  }
};

exports.obterConquistas = async (req, res) => {
  try {
    // TODO: BANCO DE DADOS - Obter conquistas salvas
    /*
    const [rows] = await db.execute(
      `SELECT c.*, uc.data_desbloqueio 
       FROM conquistas c
       INNER JOIN usuario_conquistas uc ON c.id = uc.conquista_id
       WHERE uc.usuario_id = ?`,
      [req.userId]
    );
    return res.json(rows);
    */
    return res.json([]);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar conquistas' });
  }
};