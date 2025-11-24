require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Gemini Setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/explore', async (req, res) => {
    try {
        const { city, country } = req.body;

        if (!city) {
            return res.status(400).json({ error: 'City name is required' });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `Tell me about ${city}${country ? `, ${country}` : ''}. 
        Include:
        1. A brief overview.
        2. Top 3 tourist attractions.
        3. Best time to visit.
        4. A fun fact.
        Format the response in Markdown.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ result: text });

    } catch (error) {
        console.error('Error exploring city:', error);
        res.status(500).json({ error: 'Failed to explore city. Please check the server logs.' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
