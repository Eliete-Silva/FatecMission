const db = require('../database/connection');

async function obterRankingGeral() {
  // TODO: BANCO DE DADOS - Trazer alunos ordenados por XP
  /*
  const [rows] = await db.execute(
    'SELECT id, nome, curso, nivel, xp_total FROM usuarios WHERE tipo = "aluno" ORDER BY xp_total DESC LIMIT 50'
  );
  return rows;
  */
  return [];
}

module.exports = {
  obterRankingGeral
};