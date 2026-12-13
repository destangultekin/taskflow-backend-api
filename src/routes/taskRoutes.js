const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/taskController");
const { validateTask } = require("../middleware/validator");

router.get("/search", ctrl.searchTasks);
router.get("/assignee/:assignee", ctrl.getTasksByAssignee);
router.get("/", ctrl.getAllTasks);
router.get("/:id", ctrl.getTaskById);
router.post("/", validateTask, ctrl.createTask);
router.put("/:id", validateTask, ctrl.updateTask);
router.delete("/:id", ctrl.deleteTask);

module.exports = router;
