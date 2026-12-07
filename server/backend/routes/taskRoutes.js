const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

const {
    getTasks,
    getTaskById,
    createTask,
    replaceTask,
    updateTask,
    deleteTask,
} = require('../controllers/taskController');

const validateTaskId = (req, res, next) => {
    if(!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: 'Invalid Task ID',
        });
    }

    next();
};

router.get('/', getTasks);
router.get('/:id', validateTaskId, getTaskById);
router.post('/', createTask);
router.put('/:id', validateTaskId, replaceTask);
router.patch('/:id', validateTaskId, updateTask);
router.delete('/:id', validateTaskId, deleteTask);

module.exports = router;
