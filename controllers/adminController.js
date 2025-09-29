const User = require('../models/User');

exports.getDashboardData = async (req, res) => {
    try{
        const totalUsers = await User.countDocuments();
        const totalAdmins = await User.countDocuments({role: 'admin'});
        res.status(200).json({
            totalUsers,
            totalAdmins
        });
    }catch(error){
        console.error(error);
        res.status(500).json({message: 'Internal server error', error: error.message});
    }
};

exports.makeAdmin = async (req, res) => {
    try{
        const {userId} = req.params;

        const user = await User.findById(userId);
        if(!user) return res.status(404).json({message: 'User not found'});

        user.role = 'admin';
        await user.save();

        res.status(200).json({message: `${user.name} is now an admin`, user: {id: user.id, email: user.email, role:user.role}});
    }catch(error){
        console.error(error);
        res.status(500).json({message: 'Internal server error', error: error.message});
    }
};