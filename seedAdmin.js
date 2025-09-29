const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGODB_URL)
.then(async () => {
    console.log('MongoDB connected.');

    const adminExists = await User.findOne({email: "superadmin@gmail.com"});
    if(adminExists){
        console.log("Admin user already exists", adminExists.email);
    }else{
        const admin = new User({
            name: "Super Admin",
            email: "superadmin@gmail.com",
            password: 'SuperAdmin123..',
            role: "admin"
        });
        await admin.save();
        
        console.log("Admin user created:", admin.email);
    }

    mongoose.disconnect();
})
.catch(error => {
    console.error('Error connecting to MongoDB:', error.message);
    mongoose.disconnect();
});