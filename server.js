const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint for high scores
app.post('/api/scores', (req, res) => {
  const { userId, score, level } = req.body;
  
  if (!userId || score === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // In a real app, save to database
  res.json({ 
    success: true, 
    message: 'Score saved',
    data: { userId, score, level, timestamp: new Date() }
  });
});

app.get('/api/scores/:userId', (req, res) => {
  const { userId } = req.params;
  
  // In a real app, fetch from database
  res.json({
    userId,
    highScore: 0,
    level: 1,
    gamesPlayed: 0
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Snake Legends Telegram Mini App running on http://localhost:${PORT}`);
});
