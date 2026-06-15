const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const tarefaController = require("../controllers/tarefaController");

router.use(authMiddleware);

router.post("/", tarefaController.create);
router.get("/", tarefaController.findAll);
router.get("/:id", tarefaController.findOne);
router.put("/:id", tarefaController.update);
router.delete("/:id", tarefaController.delete);

module.exports = router;