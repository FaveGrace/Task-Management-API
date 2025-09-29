const express = require('express');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const router = require('./routes/index');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors());
app.use(morgan('dev'));

app.use('/api', router);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URL)
.then(() => {
    console.log('MongoDB connected.');

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
});

app.get('/', (req, res) => {
    res.status(200).json({message: 'Welcome to your Task Management App V2.0.0'});
});