const session = require('express-session');
const fs = require('fs');
require('dotenv').config(); // Loads .env file contents
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

const app = express();
const port = process.env.PORT || 3000;

// Connect to the database
connectDB();

// Set the View Engine to EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(morgan('dev')); // Logger for requests
app.use(cors()); // Allows requests from other origins
app.use(session({
  secret: 'a-super-secret-key-for-logo-maker', // Change this to a random string
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // In production, set this to true for HTTPS
}));
app.use(bodyParser.json({ limit: '5mb' })); // To parse JSON request bodies
app.use(bodyParser.urlencoded({ extended: true })); // To parse URL-encoded bodies
app.use(express.static(path.join(__dirname, 'public'))); // To serve static files like CSS/JS
app.use((req, res, next) => {
  const logMessage = `${new Date().toISOString()} - ${req.method} ${req.originalUrl}\n`;
  
  fs.appendFile('requests.log', logMessage, (err) => {
    if (err) {
      console.log('Failed to log request:', err);
    }
  });

  next(); // Move on to the next middleware or route
});

// --- Routes ---
const apiFeaturesRoutes = require('./routes/api/features');
const apiLogosRoutes = require('./routes/api/logos');
const viewRoutes = require('./routes/views');
const authRoutes = require('./routes/auth');

// API Routes
app.use('/api/features', apiFeaturesRoutes);
app.use('/api/logos', apiLogosRoutes);
app.use('/auth', authRoutes);

// View (Page) Routes
app.use('/', viewRoutes);

// Handle 404 - Page Not Found
app.use((req, res, next) => {
  res.status(404).send("Sorry, we couldn't find that page!");
});

app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error for debugging
  res.status(500).send('Something broke on our end!');
});

// Start the server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});