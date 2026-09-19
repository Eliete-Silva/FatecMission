const db = require('../database/connection');

async function verificarEConcederConquistas(usuarioId) {
  // TODO: BANCO DE DADOS - Avaliar regras para desbloquear conquistas (badges)
  /*
    Exemplo:
    1. Contar quantas missões o usuário concluiu.
    2. Se concluiu 1 missão, liberar badge "Primeira Missão".
    3. Se concluiu 5 missões, liberar badge "Explorador do Campus".
    4. Inserir em 'usuario_conquistas' se ainda não possuir.
  */

  console.log(`[Achievement Service] Verificando conquistas para o usuário ${usuarioId}`);
  return [];
}

module.exports = {
  verificarEConcederConquistas
};