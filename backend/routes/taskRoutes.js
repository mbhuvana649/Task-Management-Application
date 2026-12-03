const express = require('express');
const router = express.Router();
const tasks = require('../models/Task');
const authMiddleware=require('../middleware/authMiddleware');

// Get all tasks
router.get('/', authMiddleware, (req, res) => {
    res.json(tasks);
});

// Get task by ID
router.get('/:id', authMiddleware, (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    res.json(task);
});

// Create a new task
router.post('/',authMiddleware, (req, res) => {
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description || '',
        date: req.body.date || '',
        completed: false
    };

    if (!newTask.title) {
        return res.status(400).json({
            message: 'Task title is required'
        });
    }

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Update a task
router.put('/:id',authMiddleware, (req, res) => {
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.date = req.body.date ?? task.date;
    task.completed = req.body.completed ?? task.completed;

    res.json(task);
});

// Delete a task
router.delete('/:id', authMiddleware,(req, res) => {
    const taskId = Number(req.params.id);
    const index = tasks.findIndex(t => t.id === taskId);

    if (index === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    const deletedTask = tasks.splice(index, 1);

    res.json({
        message: 'Task deleted successfully',
        task: deletedTask[0]
    });
});

module.exports = router;