const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const BrandIdea = require('../models/BrandIdea');

global.localBrandIdeas = global.localBrandIdeas || [];

// Optional authentication helper for AI route
const getOptionalUser = async (req) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretjwtkeyfornexusai');

      if (global.dbConnected) {
        return await User.findById(decoded.id).select('-password');
      } else {
        const users = global.localUsers || [];
        return users.find(u => u._id.toString() === decoded.id);
      }
    } catch (error) {
      console.error('AI Auth Helper Error:', error.message);
    }
  }
  return null;
};

// @desc    Brainstorm brand concept using Gemini API
// @route   POST /api/ai/brainstorm
// @access  Public (Optionally Authenticated)
router.post('/brainstorm', async (req, res) => {
  try {
    const { businessName, industry } = req.body;

    if (!businessName || !industry) {
      return res.status(400).json({ success: false, message: 'Please provide business name and industry' });
    }

    const authenticatedUser = await getOptionalUser(req);
    let ideas;

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey.trim() !== '') {
      try {
        const prompt = `Generate a modern creative brand strategy and visual design guidelines for a business named "${businessName}" in the "${industry}" industry.
        You must respond with a raw JSON object containing these exact keys:
        - tagline (a catchy, modern brand slogan)
        - logoConcept (a visual description of how the logo emblem should look)
        - colors (an array of 3 hex color codes that look professional: primary, secondary, accent)
        - strategy (a paragraph outlining the core digital strategy and visual identity)
        Do not include markdown wrappers (like \`\`\`json) in your response, just return the raw JSON text.`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          }
        );

        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content.parts[0].text) {
          let textResponse = data.candidates[0].content.parts[0].text.trim();
          
          // Strip any accidental markdown formatting if the model ignored instructions
          if (textResponse.startsWith('```')) {
            textResponse = textResponse.replace(/^```json/, '').replace(/```$/, '').trim();
          }
          
          ideas = JSON.parse(textResponse);
        } else {
          throw new Error('Invalid response from Gemini API');
        }
      } catch (geminiError) {
        console.error('Gemini API Error:', geminiError.message);
        ideas = getMockBranding(businessName, industry);
      }
    } else {
      console.log('🤖 [GEMINI KEY MISSING] Generating local styled branding mocks.');
      ideas = getMockBranding(businessName, industry);
    }

    // Save the branding results to database/memory if the user is authenticated
    if (authenticatedUser) {
      const userId = authenticatedUser._id.toString();
      if (global.dbConnected) {
        await BrandIdea.create({ userId, businessName, industry, ideas });
      } else {
        global.localBrandIdeas.push({
          _id: Date.now().toString(),
          userId,
          businessName,
          industry,
          ideas,
          createdAt: new Date(),
        });
      }
    }

    res.json({ success: true, ideas });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Get saved brand ideas for authenticated user
// @route   GET /api/ai/saved
// @access  Private
const { protect } = require('../middleware/authMiddleware');
router.get('/saved', protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();
    if (global.dbConnected) {
      const ideas = await BrandIdea.find({ userId }).sort({ createdAt: -1 });
      res.json({ success: true, ideas });
    } else {
      const ideas = global.localBrandIdeas.filter((idea) => idea.userId === userId);
      res.json({ success: true, ideas });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Helper to generate a mockup design framework in case of missing keys/timeouts
function getMockBranding(businessName, industry) {
  // Generate slightly randomized hex color sets based on simple hashes
  const colorPalettes = [
    ['#7C3AED', '#F43F5E', '#F59E0B'], // Violet, Rose, Amber
    ['#0D9488', '#0EA5E9', '#10B981'], // Teal, Sky Blue, Emerald
    ['#EC4899', '#8B5CF6', '#3B82F6'], // Pink, Purple, Blue
    ['#F97316', '#EF4444', '#EC4899'], // Orange, Red, Pink
  ];
  const charSum = businessName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const palette = colorPalettes[charSum % colorPalettes.length];

  return {
    tagline: `Redefining the standard of excellence in the ${industry} landscape.`,
    logoConcept: `A premium geometric icon representing dynamic fusion. It combines clean typography outlines of "${businessName.substring(0, 1).toUpperCase()}" surrounded by a soft glowing ring.`,
    colors: palette,
    strategy: `For ${businessName}, the core identity focuses on minimalist, futuristic design layouts. We recommend utilizing the secondary accent colors for interactive elements, coupled with smooth keyframe animations to build an online identity that instantly engages and converts visitors.`,
  };
}

module.exports = router;
