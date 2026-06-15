const prisma = require("../lib/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class AuthController {

  async signup(req, res) {

    try {

      const { nome, email, senha } = req.body;

      const usuarioExiste = await prisma.usuario.findUnique({
        where: {
          email
        }
      });

      if (usuarioExiste) {
        return res.status(400).json({
          erro: "Email já cadastrado"
        });
      }

      const senhaHash = await bcrypt.hash(senha, 10);

      const usuario = await prisma.usuario.create({
        data: {
          nome,
          email,
          senha: senhaHash
        }
      });

      return res.status(201).json({
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
      });

    } catch (error) {

      return res.status(500).json({
        erro: "Erro ao cadastrar usuário"
      });

    }

  }

  async login(req, res) {

    try {

      const { email, senha } = req.body;

      const usuario = await prisma.usuario.findUnique({
        where: {
          email
        }
      });

      if (!usuario) {
        return res.status(401).json({
          erro: "Credenciais inválidas"
        });
      }

      const senhaCorreta = await bcrypt.compare(
        senha,
        usuario.senha
      );

      if (!senhaCorreta) {
        return res.status(401).json({
          erro: "Credenciais inválidas"
        });
      }

      const token = jwt.sign(
        {
          id: usuario.id
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d"
        }
      );

      return res.json({
        token
      });

    } catch {

      return res.status(500).json({
        erro: "Erro ao realizar login"
      });

    }

  }

}

module.exports = new AuthController();