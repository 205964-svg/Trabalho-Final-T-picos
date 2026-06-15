const prisma = require("../lib/prisma");

class ProjetoController {

  async create(req, res) {

    try {

      const { nome, descricao } = req.body;

      const projeto = await prisma.projeto.create({
        data: {
          nome,
          descricao,
          usuarioId: req.usuarioId
        }
      });

      return res.status(201).json(projeto);

    } catch {

      return res.status(500).json({
        erro: "Erro ao criar projeto"
      });
    }
  }

  async findAll(req, res) {

    try {

      const projetos = await prisma.projeto.findMany({
        where: {
          usuarioId: req.usuarioId
        }
      });

      return res.json(projetos);

    } catch {

      return res.status(500).json({
        erro: "Erro ao listar projetos"
      });
    }
  }

  async listarTarefas(req, res) {
  try {
    const { id } = req.params;

    const projeto = await prisma.projeto.findFirst({
      where: {
        id: Number(id),
        usuarioId: req.usuarioId
      },
      include: {
        tarefas: true
      }
    });

    if (!projeto) {
      return res.status(404).json({
        erro: "Projeto não encontrado"
      });
    }

    return res.json(projeto);

  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao listar tarefas do projeto"
    });
  }
}

  async findOne(req, res) {

    try {

      const { id } = req.params;

      const projeto = await prisma.projeto.findFirst({
        where: {
          id: Number(id),
          usuarioId: req.usuarioId
        }
      });

      if (!projeto) {
        return res.status(404).json({
          erro: "Projeto não encontrado"
        });
      }

      return res.json(projeto);

    } catch {

      return res.status(500).json({
        erro: "Erro ao buscar projeto"
      });
    }
  }

  async update(req, res) {

    try {

      const { id } = req.params;
      const { nome, descricao } = req.body;

      const projeto = await prisma.projeto.findFirst({
        where: {
          id: Number(id),
          usuarioId: req.usuarioId
        }
      });

      if (!projeto) {
        return res.status(404).json({
          erro: "Projeto não encontrado"
        });
      }

      const atualizado = await prisma.projeto.update({
        where: {
          id: Number(id)
        },
        data: {
          nome,
          descricao
        }
      });

      return res.json(atualizado);

    } catch {

      return res.status(500).json({
        erro: "Erro ao atualizar projeto"
      });
    }
  }

  async delete(req, res) {

    try {

      const { id } = req.params;

      const projeto = await prisma.projeto.findFirst({
        where: {
          id: Number(id),
          usuarioId: req.usuarioId
        }
      });

      if (!projeto) {
        return res.status(404).json({
          erro: "Projeto não encontrado"
        });
      }

      await prisma.projeto.delete({
        where: {
          id: Number(id)
        }
      });

      return res.json({
        mensagem: "Projeto removido com sucesso"
      });

    } catch {

      return res.status(500).json({
        erro: "Erro ao remover projeto"
      });
    }
  }
}

module.exports = new ProjetoController();