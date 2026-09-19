const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

function gerarToken(usuario) {
  return jwt.sign(
    { id: usuario.id, tipo: usuario.tipo },
    process.env.JWT_SECRET || 'chave_secreta_padrao',
    { expiresIn: '7d' }
  );
}

module.exports = {
  gerarToken
};