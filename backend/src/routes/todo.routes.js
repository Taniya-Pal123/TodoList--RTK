const express = require('express')
const router = express.Router()
const todoController = require('../controllers/todo.controller')


router.get("/",todoController.getTodos);
router.post("/",todoController.createTodo);
router.put("/:id",todoController.updatedTodo);
router.patch("/toggle/:id", todoController.toggle);
router.delete("/:id",todoController.deleteTodo)

module.exports = router