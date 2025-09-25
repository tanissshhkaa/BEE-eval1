// In routes/api/logos.js
const express = require('express');
const router = express.Router();
const Logo = require('../../models/logo.js');
const { requireAuth } = require('../../middleware/authMiddleware'); // Import our guard

// @route   POST api/logos
// @desc    Save a new logo to the database for the logged-in user
// We add 'requireAuth' to protect this route
router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, logoData } = req.body;

    const newLogo = new Logo({
      name: name,
      logoData: logoData,
      user: req.session.user.id, // Get user ID from the session
    });

    await newLogo.save();

    res.status(201).json({ message: 'Logo saved successfully!', logo: newLogo });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while saving logo' });
  }
});

router.get('/dashboard', requireAuth, async (req, res) => {
  try {
    // Find all logos that belong to the current user, sorted by newest first
    const logos = await Logo.find({ user: req.session.user.id }).sort({ createdAt: -1 });
    res.render('dashboard', { user: req.session.user, logos: logos });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;