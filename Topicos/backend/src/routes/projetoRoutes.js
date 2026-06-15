const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const projetoController = require("../controllers/projetoController");

router.use(authMiddleware);

router.post("/", projetoController.create);
router.get("/", projetoController.findAll);
router.get("/:id/tarefas", projetoController.listarTarefas);
router.get("/:id", projetoController.findOne);
router.put("/:id", projetoController.update);
router.delete("/:id", projetoController.delete);

module.exports = router;