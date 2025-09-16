const express = require('express');
const router = express.Router();
const User = require('../model/userSchema');
const authenticateToken = require('../middleware/authMiddleware');

// creating a router for the search point : GET api/users/search?quary=somevalue
router.get('/search', async (req, res) => {
    try {
        const query = req.query.query;
        if(!query) return res.status(400).json({error: 'Query parameter is required. '});

        // case-insensitive search by email or username
        const users = await User.find({
            $or: [
                { username: {$regex: query, $options: 'i' } },
                { email: {$regex: query, $options: 'i' } }
            ]
        }).select(' username email avatar');

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: 'Error searching user.' });
    }
});

// get /api/users/:id - Retrieves user details (username and avatar) by ID
router.get('/:id', authenticateToken, async (req, res) => {
    try {
      const user = await User.findById(req.params.id).select('username avatar');
      if (!user) {
        return res.status(404).json({ error: 'User not found.' });
      }
      res.status(200).json(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ error: 'Server error.' });
    }
  });

module.exports = router;