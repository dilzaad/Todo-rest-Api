
import Todo from "../models/todo.model.js";

// 1. Create Todo
const createTodo = async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Todo title is required"
            });
        }

        const todo = await Todo.create({
            title,
            description,
            priority
        });

        return res.status(201).json({
            success: true,
            message: "Todo created successfully",
            data: todo
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Get All Todos
const getAllTodos = async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: todos.length,
            data: todos
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get Single Todo
const getTodoById = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: todo
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid Todo ID"
        });
    }
};


// 4. Update Todo
const updateTodo = async (req, res) => {
    try {
        const { title, description, priority, isCompleted } = req.body;

        const todo = await Todo.findByIdAndUpdate(
            req.params.id,
            {
                $set: {
                    title,
                    description,
                    priority,
                    isCompleted
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            data: todo
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 5. Delete Todo
const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findByIdAndDelete(req.params.id);

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully"
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid Todo ID"
        });
    }
};


// 6. Mark Todo Completed
const markTodoCompleted = async (req, res) => {
    try {
        const todo = await Todo.findByIdAndUpdate(
            req.params.id,
            {
                $set: { isCompleted: true }
            },
            {
                new: true
            }
        );

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Todo marked as completed",
            data: todo
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid Todo ID"
        });
    }
};


export {
    createTodo,
    getAllTodos,
    getTodoById,
    updateTodo,
    deleteTodo,
    markTodoCompleted
};
