require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Root Route
app.get('/', (req, res) => {
  res.json({
    app: 'GovServe Unified Backend API',
    status: 'online',
    timestamp: new Date().toISOString()
  });
});

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'GovServe Backend is running smoothly!',
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

// Test Endpoint
app.get('/api/test', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend API connection test successful.',
    features: [
      'Express Server Active',
      'CORS Enabled',
      'Health Monitoring Live'
    ]
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 GovServe Backend Server listening on http://localhost:${PORT}`);
  console.log(`📡 Health Check URL: http://localhost:${PORT}/api/health`);
});

