const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.protect = async (req, res, next) => {
    let token = req.headers.authorization?.split(' ')[1];
    if(!token) return res.status(401).json({message: 'Unauthorized access'});

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select('-password');
        if(!user) return res.status(401).json({message: 'User not found'});

        req.user = user;    
        next();
    }catch(error){
        return res.status(500).json({error});
    }
};