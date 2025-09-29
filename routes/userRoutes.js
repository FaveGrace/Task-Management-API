const express = require('express');
const router = express.Router();
const {register, login, getAllUsers, getProfile, deleteUser} = require('../controllers/userController');
const {protect} = require('../middlewares/authMiddleware');
const {admin} = require('../middlewares/roleMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/get-all-users', protect, admin, getAllUsers);
router.get('/get-profile', protect, getProfile);
router.delete('/delete-user/:id', protect, admin, deleteUser);

module.exports = router;