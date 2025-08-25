const Task = require('../models/Task');

exports.createTask = async (req, res) => {
    try{
        const {title, description, category, deadline, status} = req.body;

        const task = await Task.create({
            user: req.user.id.toString(),
            title, description, category, 
            deadline: new Date(deadline), status
        });

        res.status(201).json({task});
    }catch(error){
        return res.status(500).json({message: 'Server error.', error: error.message});
    }
};

exports.getTask = async (req, res) => {
    try{
        const task = await Task.find({user: req.user.id}).sort({created_at: -1});
        res.status(200).json({task});
    }catch(error){
        return res.status(500).json({message: 'Internal server error.'});
    }
};

exports.getTaskById = async (req, res) => {
    try{
        const task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({message: 'Task not found.'});
        
        res.status(200).json({task});
    }catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
};

exports.updateById = async (req, res) => {
    try{
        const task = await Task.findOneAndUpdate({_id: req.params.id, user: req.user.id}, req.body, {new: true});
        if(!task) return res.status(404).json({message: 'Task not found.'});
        
        res.status(200).json({message: 'Task updated successfully', task});
    }catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
};

exports.deleteById = async (req, res) => {
    try{
        const task = await Task.findOneAndDelete({_id: req.params.id, user: req.user.id});
        if(!task) return res.status(404).json({message: 'Task not found.'});
        
        res.status(200).json({message: 'Task deleted successfully', task});
    }catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
};