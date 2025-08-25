const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const router = require('./routes/index');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URL)
.then(() => {
    console.log('MongoDB connected.');

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
});

app.use('/api', router);

app.get('/', (req, res) => {
    res.status(200).json({message: 'Welcome to your Task Management App'});
});