const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

global.localContacts = global.localContacts || [];

// @desc    Submit contact message
// @route   POST /api/contact
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please fill in all fields' });
    }

    if (global.dbConnected) {
      const contact = await Contact.create({ name, email, message });
      return res.status(201).json({ success: true, contact });
    } else {
      const newContact = {
        _id: Date.now().toString(),
        name,
        email,
        message,
        createdAt: new Date(),
      };
      global.localContacts.push(newContact);
      return res.status(201).json({ success: true, contact: newContact });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Get contacts (for developer dashboard profile matching)
// @route   GET /api/contact
// @access  Private
// We protect this route in general if authenticated users request it
const { protect } = require('../middleware/authMiddleware');
router.get('/', protect, async (req, res) => {
  try {
    if (global.dbConnected) {
      const contacts = await Contact.find().sort({ createdAt: -1 });
      return res.json({ success: true, contacts });
    } else {
      return res.json({ success: true, contacts: global.localContacts });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
