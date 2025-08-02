const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

//Routes
router.get("/add", taskController.getAddTask);
router.post("/add", taskController.postAddTask);
router.get("/user/:id", taskController.getUserTasks);
router.get("/export", taskController.exportToExcel);

module.exports = router;
