const Task = require('../models/Task');

// GET all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('project');

    res.json({
      message: 'Tasks retrieved successfully!',
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve tasks',
      error: error.message,
    });
  }
};

// GET one task
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('project');

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    res.json({
      message: 'Task retrieved successfully!',
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve task',
      error: error.message,
    });
  }
};

// POST a new task
const createTask = async (req, res) => {
  try {
    const newTask = new Task(req.body);
    const savedTask = await newTask.save();

    res.status(201).json({
      message: 'Task created successfully!',
      task: savedTask,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        error: error.message,
      });
    }

    res.status(500).json({
      message: 'Failed to create task',
      error: error.message,
    });
  }
};

// PUT - replace task fields
const replaceTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    task.title = req.body.title;
    task.description = req.body.description;
    task.project = req.body.project;
    task.status = req.body.status;
    task.dueDate = req.body.dueDate;

    const updatedTask = await task.save();

    res.json({
      message: 'Task replaced successfully!',
      task: updatedTask,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        error: error.message,
      });
    }

    res.status(500).json({
      message: 'Failed to replace task',
      error: error.message,
    });
  }
};

// PATCH - update selected fields
const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    res.json({
      message: 'Task updated successfully!',
      task: updatedTask,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        error: error.message,
      });
    }

    res.status(500).json({
      message: 'Failed to update task',
      error: error.message,
    });
  }
};

// DELETE a task
const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    res.json({
      message: 'Task deleted successfully!',
      task: deletedTask,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete task',
      error: error.message,
    });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  replaceTask,
  updateTask,
  deleteTask,
};