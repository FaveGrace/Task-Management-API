const express = require('express');
const router = express.Router();

router.use('/auth', require('./userRoutes'));
router.use('/task', require('./taskRoutes'));
router.use('/admin', require('./adminRoutes'));

module.exports = router;