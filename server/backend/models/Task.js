const mongoose = require('mongoose');

const taskSchema = new 
mongoose.Schema({
    title: {
        type: String,
        require: true,
    },

    description: {
        type: String,
    },

    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true,
    },

    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Completed', 'On Hold'],
    },

    dueDate: {
        type: Date,
    },
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;