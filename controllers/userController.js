const User = require('../models/User');
const {createToken} = require('../Utils/generateToken');

exports.register = async (req, res) => {
    const {name, email, password} = req.body;

    try{
        const existingUser = await User.findOne({email});
        if(existingUser) return res.status(400).json({message: 'User already exists.'});

        const newUser = await User.create({name, email, password, role: 'user'});

        const token = createToken(newUser);
        return res.status(201).json({message: 'User registered.', user: {id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role}, token});
    }catch(error){
        return res.status(500).json({message: 'Server error.', error: error.message});
    }
};

exports.login = async (req, res) => {
    const {email, password} = req.body;

    try{
        const user = await User.findOne({email});
        console.log(user);
        if(!user || !(await user.matchPassword(password)))
            return res.status(401).json({message: 'Invalid login details'});

        const token = createToken(user);
        res.status(200).json({
            message: 'Login successful',  
            user: {id: user._id, name: user.name, email: user.email, role: user.role},
            token
        });
    }catch(error){
        return res.status(500).json({message: 'Server error.', error: error.message});
    }
};

exports.getProfile = async (req, res) => {
    try{
        const user = await User.findById(req.user.id).select('-password');
        if(!user) return res.status(404).json({message: 'User not found.'});

        res.status(200).json({user});
    }catch(error){
        res.status(500).json({message: 'Server error.', error: error.message});
    }
};

exports.getAllUsers = async (req, res) => {
    try{
        const users = await User.find().select('-password');
        res.status(200).json({users});
    }catch(error){
        res.status(500).json({message: 'Server error.', error: error.message});
    }
};

exports.deleteUser = async (req, res) => {
    try{
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({message: 'User not found.'});

        await user.deleteOne();
        res.status(200).json({message: 'User deleted successfully.'});
    }catch(error){
        res.status(500).json({message: 'Server error.', error: error.message});
    }
};