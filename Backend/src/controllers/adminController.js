const db = require('../database/connection');

exports.obterIndicadores = async (req, res) => {
  try {
    // TODO: BANCO DE DADOS - Obter métricas para o dashboard do admin[cite: 1]
    /*
    const [[{ totalEstudantes }]] = await db.execute('SELECT COUNT(*) as totalEstudantes FROM usuarios WHERE tipo = "aluno"');
    const [[{ totalMissoes }]] = await db.execute('SELECT COUNT(*) as totalMissoes FROM missoes');
    const [[{ totalConclusoes }]] = await db.execute('SELECT COUNT(*) as totalConclusoes FROM usuario_missoes WHERE status = "concluida"');

    return res.json({ totalEstudantes, totalMissoes, totalConclusoes });
    */

    return res.json({
      totalEstudantes: 150,
      totalMissoes: 12,
      totalConclusoes: 420
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao carregar indicadores' });
  }
};

exports.criarMissao = async (req, res) => {
  const { titulo, descricao, xp_recompensa, categoria, dificuldade, local, exige_qr_code, codigo_qr } = req.body;

  try {
    // TODO: BANCO DE DADOS - Salvar nova missão[cite: 1]
    /*
    const [result] = await db.execute(
      `INSERT INTO missoes (titulo, descricao, xp_recompensa, categoria, dificuldade, local, exige_qr_code, codigo_qr, ativa)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, true)`,
      [titulo, descricao, xp_recompensa, categoria, dificuldade, local, exige_qr_code, codigo_qr]
    );
    return res.status(201).json({ id: result.insertId, ...req.body });
    */

    return res.status(201).json({ message: 'Missão criada com sucesso (Simulado)', id: 99 });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao criar missão' });
  }
};

exports.editarMissao = async (req, res) => {
  const { id } = req.params;

  try {
    // TODO: BANCO DE DADOS - Atualizar missão[cite: 1]
    return res.json({ message: `Missão ${id} atualizada com sucesso (Simulado)` });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao editar missão' });
  }
};

exports.alterarStatusMissao = async (req, res) => {
  const { id } = req.params;
  const { ativa } = req.body;

  try {
    // TODO: BANCO DE DADOS - Ativar/Desativar[cite: 1]
    return res.json({ message: `Status da missão ${id} alterado para ${ativa}` });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao alterar status da missão' });
  }
};

exports.deletarMissao = async (req, res) => {
  const { id } = req.params;

  try {
    // TODO: BANCO DE DADOS - Excluir missão[cite: 1]
    return res.json({ message: `Missão ${id} removida com sucesso (Simulado)` });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao excluir missão' });
  }
};