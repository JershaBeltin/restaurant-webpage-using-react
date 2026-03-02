const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// Save contact message
router.post("/", async (req, res) => {
  const newMessage = new Contact(req.body);
  const savedMessage = await newMessage.save();
  res.json(savedMessage);
});

module.exports = router;