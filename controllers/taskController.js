const Task = require('../models/Task');

exports.createTask = async (req, res) => {
    try{
        let {title, description, category, deadline, status, assignees} = req.body;

        console.log("owner:", req.user.id);
        console.log("Assignees:", assignees);

        if(typeof assignees === 'string'){
            assignees = assignees.split(',').map(id => id.trim());
        }else if(!Array.isArray(assignees)){
            assignees = [];
        }

        const task = await Task.create({
            owner: req.user.id,
            assignees,
            title, description, category, deadline, status
        });
        console.log(task);

        const populatedTask = await Task.findById(task._id)
            .populate('owner', 'name email')
            .populate('assignees', 'name email');
        console.log(populatedTask);

        res.status(201).json({task: populatedTask});
    }catch(error){
        return res.status(500).json({message: 'Server error.', error: error.message});
    }
};

exports.getTask = async (req, res) => {
    try{
        const task = await Task.find()
            .populate('owner', 'name email')
            .populate('assignees', 'name email');

        res.status(200).json(task);
    }catch(error){
        return res.status(500).json({message: 'Internal server error.', error: error.message});
    }
};

exports.getTaskById = async (req, res) => {
    try{
        const task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({message: 'Task not found.'});
        
        res.status(200).json({task});
    }catch(error){
        return res.status(500).json({message: 'Internal server error', error: error.message});
    }
};

exports.updateById = async (req, res) => {
    try{
        const task = await Task.findOneAndUpdate({_id: req.params.id, owner: req.user.id}, req.body, {new: true});
        if(!task) return res.status(404).json({message: 'Task not found.'});
        
        res.status(200).json({message: 'Task updated successfully', task});
    }catch(error){
        return res.status(500).json({message: 'Internal server error', error: error.message});
    }
};

exports.deleteById = async (req, res) => {
    try{
        const task = await Task.findOneAndDelete({_id: req.params.id, owner: req.user.id});
        if(!task) return res.status(404).json({message: 'Task not found.'});
        
        res.status(200).json({message: 'Task deleted successfully', task});
    }catch(error){
        return res.status(500).json({message: 'Internal server error', error: error.message});
    }
};

exports.inviteCollab = async (req, res) => {
    try{
        const task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({message: 'Task not found.'});

        if(task.owner.toString() !== req.user.id){
            return res.status(403).json({message: 'Only owners can invite collaborators.'});
        }

        const {userId} = req.body;
        if(!task.assignees.includes(userId)) {
            task.assignees.push(userId);
            await task.save();
        }

        res.status(200).json({message: 'Collaborator invited successfully.', task});
    }catch(error){
        return res.status(500).json({message: 'Internal server error', error: error.message});
    }
}

exports.updateProgress = async (req, res) => {
    try{
        const {update, status} = req.body;

        const task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({message: 'Task not found.'});

        if(task.owner.toString() !== req.user.id && !task.assignees.includes(req.user.id)){
            return res.status(403).json({message: 'You are not part of this task.'});
        }

        task.progressUpdates.push({
            owner: req.user.id,
            update,
            status
        });
        await task.save();

        res.status(200).json({message: 'Task progress updated successfully.', task});
    }catch(error){
        return res.status(500).json({message: 'Server internal error', error: error.message});
    }
};