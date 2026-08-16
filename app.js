// Main express app setup
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const recipeRoutes = require('./routes/recipeRoutes');
const ingredientRoutes = require('./routes/ingredientRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve uploaded images as static files so the frontend can display them
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/ingredients', ingredientRoutes);

// simple test route to check the server is alive
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

// catch multer errors (like file too big or wrong file type) and other errors
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(400).json({ message: err.message || 'Something went wrong' });
});

// catch any route that doesn't exist
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;
