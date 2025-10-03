// models/Feedback.js
const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  messageId: { type: String, required: true }, // unique identifier for the message/card
  rating: { type: Number, required: true },
  comment: { type: String, default: "" },      // renamed to match frontend
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feedback', feedbackSchema);
