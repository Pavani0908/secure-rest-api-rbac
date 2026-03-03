const express = require('express');
const { auth } = require('../middleware/auth');

const authRoutes = require('./authRoutes');
const taskRoutes = require('./taskRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/tasks', auth, taskRoutes);

module.exports = router;

