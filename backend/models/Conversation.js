const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema({
  role: { type: String, enum: ['user', 'assistant'], required: true },
  text: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
})

const conversationSchema = new mongoose.Schema({
  userId: { type: String, default: 'anonymous' },
  messages: [messageSchema]
}, { timestamps: true })

module.exports = mongoose.model('Conversation', conversationSchema)
