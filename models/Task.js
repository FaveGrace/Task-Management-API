const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref:'User', required: true},
    title: {type: String, required: true},
    description: {type: String, required: true},
    category: {
        type: String, 
        enum: ['Work', 'Personal', 'Study', 'Other', 'Private', 'Finances'],
        default: 'Other'
        },
    deadline: Date,
    status:{
        type: String,
        enum: ['Started', 'In progress', 'On hold', 'Completed', 'Cancelled'],
        default: 'Started'
    }
}, {timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at'
    }
});

module.exports = mongoose.model('Task', taskSchema);