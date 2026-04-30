const express = require('express');
const router = express.Router();
const { getAIResponse } = require('../services/aiService');
const Conversation = require('../models/Conversation');

router.post('/', async (req, res) => {
  const { message, conversationId } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    let conversation;
    
    // Find or create conversation
    if (conversationId) {
      conversation = await Conversation.findById(conversationId);
    }
    
    if (!conversation) {
      conversation = new Conversation({ userId: 'anonymous', messages: [] });
    }

    // Add user message
    conversation.messages.push({ role: 'user', text: message });
    
    // Get AI response (using last 5 messages for context context to maintain short token length)
    const recentHistory = conversation.messages.slice(-6, -1);
    const replyText = await getAIResponse(message, recentHistory);

    // Save assistant reply
    conversation.messages.push({ role: 'assistant', text: replyText });
    await conversation.save();

    res.json({
      reply: replyText,
      conversationId: conversation._id
    });
  } catch (error) {
    console.error("Chat Error:", error);
    res.status(500).json({ reply: 'Sorry, I’m having trouble responding right now.' });
  }
});

module.exports = router;
