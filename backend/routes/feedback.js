const express = require('express');
const router = express.Router();
const Feedback = require('../models/feedback');

// POST → Save feedback
router.post('/feedback', async (req, res) => {
  try {
    const newFeedback = new Feedback(req.body);
    await newFeedback.save();
    res.json({ message: 'Feedback saved successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET all feedback
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find(); // fetch all documents
    res.json(feedbacks); // send as JSON
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
