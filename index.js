// server.js
const express = require('express');
const app = express();
// Use the environment variable PORT, or default to 3000
const PORT = process.env.PORT || 3000;

// Test endpoint
app.get('/status', (req, res) => {
    res.status(200).json({ 
        status: 'Running',
        message: 'Express Server is operational on EC2!'
    });
});

// Root endpoint (optional)
app.get('/', (req, res) => {
    res.send('Welcome to the Express Server.');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});