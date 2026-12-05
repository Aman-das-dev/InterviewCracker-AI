const express = require('express');
const router = express.Router();
const { getPlatformStats, getUsers, deleteUser } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly); // All admin routes require admin role

router.get('/stats', getPlatformStats);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

module.exports = router;
