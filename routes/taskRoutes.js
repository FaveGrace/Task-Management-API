const express = require('express');
const router = express.Router();
const {createTask, getTask, getTaskById, updateById, deleteById, inviteCollab, updateProgress} = require('../controllers/taskController');
const {protect} = require('../middlewares/authMiddleware');
const {admin} = require('../middlewares/roleMiddleware');

router.post('/new-task', protect, admin, createTask);
router.get('/get-task', protect, getTask);
router.get('/get-task/:id', protect, getTaskById);
router.put('/update-task/:id', protect, updateById);
router.delete('/delete-task/:id', protect, deleteById);
router.post('/invite-collab/:id', protect, inviteCollab);
router.put('/update-progress/:id', protect, updateProgress);

module.exports = router;