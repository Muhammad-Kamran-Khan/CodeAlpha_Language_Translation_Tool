// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
// IMPORTANT: You need to install the 'translate-google' package: npm install translate-google
const translate = require('translate-google');

const app = express();
const port = process.env.PORT || 5000;

// Middleware configuration
// Use cors() to allow cross-origin requests from the React frontend
app.use(cors()); 
app.use(bodyParser.json());

// Translation Endpoint
app.post('/api/translate', async (req, res) => {
    // Extract text and language codes from the request body
    const { text, sourceLang, targetLang } = req.body;

    // Input validation
    if (!text || !sourceLang || !targetLang) {
        return res.status(400).json({ error: "Missing required fields: text, sourceLang, or targetLang" });
    }

    try {
        // Use the translate function with the provided language codes
        // 'from' and 'to' need to be 2-letter codes (e.g., 'en', 'es'), or 'auto' for source
        const translatedText = await translate(text, { from: sourceLang, to: targetLang });
        
        // Send the translated text back to the client
        res.json({ translatedText });
    } catch (error) {
        // Log error and send a 500 status back
        console.error("Translation API Error:", error.message);
        res.status(500).json({ error: "Failed to process translation. Please ensure the 'translate-google' package is installed and the language codes are valid." });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});
