// backend/routes/medical.js
const express = require("express");
const router = express.Router();

router.post("/medical-suggestion", (req, res) => {
  const { userMessage } = req.body;

  if (!userMessage) return res.status(400).json({ error: "Message is required" });

  // Just echoing back the message for now
  res.json({
    aiMessage: `You said: "${userMessage}"`,
    recommendations: [
      { type: "home-remedy", title: "Home Care", description: "Rest, hydrate, monitor symptoms." },
      { type: "see-doctor", title: "See a Doctor", description: "Visit a doctor if symptoms persist." },
    ],
  });
});

module.exports = router;
