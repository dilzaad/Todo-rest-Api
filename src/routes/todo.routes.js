
import { Router } from "express";

import {
    createTodo,
    getAllTodos,
    getTodoById,
    updateTodo,
    deleteTodo,
    markTodoCompleted
} from "../controllers/todo.controller.js";

const router = Router();

// Create Todo
router.post("/", createTodo);

// Get All Todos
router.get("/", getAllTodos);

// Get Single Todo
router.get("/:id", getTodoById);

// Update Todo
router.patch("/:id", updateTodo);

// Delete Todo
router.delete("/:id", deleteTodo);

// Mark Todo Completed
router.patch("/:id/complete", markTodoCompleted);

export default router;
