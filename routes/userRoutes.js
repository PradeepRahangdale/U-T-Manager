const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

//Routes
router.get("/", userController.getAllUsers);
router.get("/add", userController.getAddUser);
router.post("/add", userController.postAddUser);

module.exports = router;
