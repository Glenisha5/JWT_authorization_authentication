const express = require('express');
const User = require('../models/User');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// GET /users - admin only
router.get('/', authenticate, authorize('admin'), async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// GET /users/profile - authenticated users
router.get('/profile', authenticate, async (req, res) => {
  res.json(req.user);
});

// DELETE /users/:id - admin or owner
router.delete('/:id', authenticate, authorize('admin', 'owner'), async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;
