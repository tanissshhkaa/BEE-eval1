const express = require('express');
const router = express.Router();
// 1. Import the middleware we just created
const { requireAuth } = require('../middleware/authMiddleware');

const Logo = require('../models/logo');
// Home page
router.get('/', (req, res) => res.render('home', { user: req.session.user }));

// Features page
router.get('/features', (req, res) => res.render('features', { user: req.session.user }));

// Templates page
router.get('/templates', (req, res) => res.render('templates', { user: req.session.user }));

// Editor page - NOW PROTECTED
// 2. Add the 'requireAuth' function before the route handler
router.get('/editor', requireAuth, (req, res) => res.render('editor', { user: req.session.user }));

// Login page
router.get('/login', (req, res) => {
    if (req.session.user) {
        return res.redirect('/');
    }
    res.render('login', { user: null });
});

// Registration page
router.get('/register', (req, res) => {
    if (req.session.user) {
        return res.redirect('/');
    }
    res.render('register', { user: null });
});

router.get('/dashboard', requireAuth, async (req, res) => {
    try {
        // This is the key change:
        // We are now telling the database to find ONLY the logos
        // where the 'user' field matches the logged-in user's ID.
        const logos = await Logo.find({ user: req.session.user.id }).sort({ createdAt: -1 });

        res.render('dashboard', {
            user: req.session.user,
            logos: logos // Pass the filtered logos to the page
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;