module.exports = (req, res, next) => {
  // Verifica se o middleware de autenticação identificou o usuário como 'admin'
  if (req.userType !== 'admin') {
    return res.status(403).json({ error: 'Acesso negado. Recurso exclusivo para administradores' });
  }
  return next();
};