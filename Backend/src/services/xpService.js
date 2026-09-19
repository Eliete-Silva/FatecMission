const db = require('../database/connection');

/**
 * Calcula o nível com base no total de XP do aluno.
 * Exemplo de fórmula: Nível = Math.floor(XP / 100) + 1
 */
function calcularNivel(xp) {
  return Math.floor(xp / 100) + 1;
}

async function adicionarXP(usuarioId, xpGanha) {
  // TODO: BANCO DE DADOS - Buscar XP atual do usuário
  /*
  const [user] = await db.execute('SELECT xp_total FROM usuarios WHERE id = ?', [usuarioId]);
  const novoXp = user[0].xp_total + xpGanha;
  const novoNivel = calcularNivel(novoXp);

  await db.execute(
    'UPDATE usuarios SET xp_total = ?, nivel = ? WHERE id = ?',
    [novoXp, novoNivel, usuarioId]
  );

  return { novoXp, novoNivel };
  */

  console.log(`[XP Service] +${xpGanha} XP adicionado ao usuário ${usuarioId}`);
  return { novoXp: xpGanha, novoNivel: calcularNivel(xpGanha) };
}

module.exports = {
  calcularNivel,
  adicionarXP
};