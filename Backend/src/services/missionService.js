const db = require('../database/connection');
const xpService = require('./xpService');
const achievementService = require('./achievementService');

async function concluirMissao(usuarioId, missaoId, qrCodeLido = null) {
  // TODO: BANCO DE DADOS - Validação de Conclusão da Missão
  /*
  // 1. Buscar missão no banco
  const [missoes] = await db.execute('SELECT * FROM missoes WHERE id = ?', [missaoId]);
  if (missoes.length === 0) throw new Error('Missão não encontrada');
  const missao = missoes[0];

  // 2. Verificar se já concluiu[cite: 2]
  const [concluida] = await db.execute(
    'SELECT * FROM usuario_missoes WHERE usuario_id = ? AND missao_id = ? AND status = "concluida"',
    [usuarioId, missaoId]
  );
  if (concluida.length > 0) throw new Error('Missão já foi concluída anteriormente');[cite: 2]

  // 3. Se exige QR Code, comparar o valor lido com o cadastrado[cite: 2]
  if (missao.exige_qr_code) {
    if (!qrCodeLido || qrCodeLido !== missao.codigo_qr) {
      throw new Error('QR Code inválido para esta missão');[cite: 2]
    }
  }

  // 4. Registrar conclusão da missão[cite: 2]
  await db.execute(
    'INSERT INTO usuario_missoes (usuario_id, missao_id, status, data_conclusao) VALUES (?, ?, "concluida", NOW())',
    [usuarioId, missaoId]
  );

  // 5. Atualizar XP e Nível[cite: 2]
  const resultadoXp = await xpService.adicionarXP(usuarioId, missao.xp_recompensa);

  // 6. Checar se desbloqueou conquistas
  const novasConquistas = await achievementService.verificarEConcederConquistas(usuarioId);

  return { missao, resultadoXp, novasConquistas };
  */

  return { message: 'Missão concluída com sucesso!' };
}

module.exports = {
  concluirMissao
};