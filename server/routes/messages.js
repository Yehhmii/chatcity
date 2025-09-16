const express = require('express');
const router = express.Router();
const Message = require('../model/messageSchema');
const Conversation = require('../model/conversationModel');

// Send a message
router.post('/send', async (req, res) => {
  try {
    const { conversationId, sender, content } = req.body;

    const message = new Message({
      conversationId,
      sender,
      content,
      timestamp: new Date()
    });

    await message.save();

    // Update streak count in conversation
    const conversation = await Conversation.findById(conversationId);
    conversation.streaks = (conversation.streaks || 0) + 1;
    
    if (conversation.streaks % 10 === 0) {
      conversation.badges = (conversation.badges || 0) + 1;
    }

    await conversation.save();

    res.status(200).json({ message });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch messages and streak data
router.get('/:conversationId/messages', async (req, res) => {
  try {
    const { conversationId } = req.params;
    const messages = await Message.find({ conversationId }).sort({ timestamp: 1 });
    const conversation = await Conversation.findById(conversationId);

    res.json({
      messages,
      streaks: conversation.streaks || 0,
      badges: conversation.badges || 0
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
