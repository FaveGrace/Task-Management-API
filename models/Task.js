const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    owner: {type: mongoose.Schema.Types.ObjectId, ref:'User', required: true},
    assignees: [{type: mongoose.Schema.Types.ObjectId, ref:'User'}],
    title: {type: String, required: true},
    description: {type: String, required: true},
    category: {type: String},
    deadline: Date,
    status:{
        type: String,
        enum: ['Started', 'In progress', 'On hold', 'Completed', 'Cancelled'],
        default: 'Started'
    },
    progressUpdates: [{
        user: {type: mongoose.Schema.Types.ObjectId, ref:'User'},
        update: String,
        status: {
            type: String,
            enum: ['Started', 'In progress', 'On hold', 'Completed', 'Cancelled']
        },
        updatedAt: {type: Date, default: Date.now}
    }]
}, {timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at'
    }
});

module.exports = mongoose.model('Task', taskSchema);