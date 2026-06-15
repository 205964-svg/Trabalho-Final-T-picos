const prisma = require("../lib/prisma");

class TarefaController {

  async create(req, res) {

    try {

      const { titulo, descricao, projetoId } = req.body;

      const tarefa = await prisma.tarefa.create({
        data: {
          titulo,
          descricao,
          projetoId: Number(projetoId)
        }
      });

      return res.status(201).json(tarefa);

    } catch {

      return res.status(500).json({
        erro: "Erro ao criar tarefa"
      });
    }
  }

  async findAll(req, res) {

    try {

      const tarefas = await prisma.tarefa.findMany();

      return res.json(tarefas);

    } catch {

      return res.status(500).json({
        erro: "Erro ao listar tarefas"
      });
    }
  }

  async findOne(req, res) {

    try {

      const { id } = req.params;

      const tarefa = await prisma.tarefa.findUnique({
        where: {
          id: Number(id)
        }
      });

      if (!tarefa) {
        return res.status(404).json({
          erro: "Tarefa não encontrada"
        });
      }

      return res.json(tarefa);

    } catch {

      return res.status(500).json({
        erro: "Erro ao buscar tarefa"
      });
    }
  }

  async update(req, res) {

    try {

      const { id } = req.params;

      const { titulo, descricao, status } = req.body;

      const tarefa = await prisma.tarefa.update({
        where: {
          id: Number(id)
        },
        data: {
          titulo,
          descricao,
          status
        }
      });

      return res.json(tarefa);

    } catch {

      return res.status(500).json({
        erro: "Erro ao atualizar tarefa"
      });
    }
  }

  async delete(req, res) {

    try {

      const { id } = req.params;

      await prisma.tarefa.delete({
        where: {
          id: Number(id)
        }
      });

      return res.json({
        mensagem: "Tarefa removida com sucesso"
      });

    } catch {

      return res.status(500).json({
        erro: "Erro ao remover tarefa"
      });
    }
  }

}

module.exports = new TarefaController();