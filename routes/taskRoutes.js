const express = require('express');
const router = express.Router();
const {createTask, getTask, getTaskById, updateById, deleteById} = require('../controllers/taskController');
const {protect} = require('../middlewares/authMiddleware');

router.post('/new-task', protect, createTask);
router.get('/get-task', protect, getTask);
router.get('/get-task/:id', protect, getTaskById);
router.put('/update-task/:id', protect, updateById);
router.delete('/delete-task/:id', protect, deleteById);

module.exports = router;