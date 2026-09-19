const db = require('../database/connection');
const bcrypt = require('bcrypt');
const authService = require('../services/authService');

exports.cadastrar = async (req, res) => {
  const { nome, email, senha, curso, semestre } = req.body;

  if (!nome || !email || !senha || !curso || !semestre) {
    return res.status(400).json({ error: 'Preencha todos os campos obrigatórios' });
  }

  try {
    // TODO: BANCO DE DADOS - Verificar duplicidade de e-mail e salvar
    /*
    const [existente] = await db.execute('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (existente.length > 0) {
      return res.status(400).json({ error: 'E-mail já cadastrado' });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const [result] = await db.execute(
      'INSERT INTO usuarios (nome, email, senha, curso, semestre, tipo) VALUES (?, ?, ?, ?, ?, "aluno")',
      [nome, email, senhaHash, curso, semestre]
    );

    const novoUsuario = { id: result.insertId, nome, email, tipo: 'aluno' };
    const token = authService.gerarToken(novoUsuario);

    return res.status(201).json({ usuario: novoUsuario, token });
    */

    return res.status(201).json({
      message: 'Cadastro simulado com sucesso (Aguardando conexão com banco)',
      token: 'mock-jwt-token'
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao cadastrar usuário' });
  }
};

exports.login = async (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ error: 'Informe e-mail e senha' });
  }

  try {
    // TODO: BANCO DE DADOS - Autenticação do Usuário
    /*
    const [rows] = await db.execute('SELECT * FROM usuarios WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const usuario = rows[0];
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    delete usuario.senha;
    const token = authService.gerarToken(usuario);

    return res.json({ usuario, token });
    */

    return res.json({
      message: 'Login simulado com sucesso',
      token: 'mock-jwt-token',
      usuario: { id: 1, nome: 'Estudante Teste', email, tipo: 'aluno' }
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao realizar login' });
  }
};