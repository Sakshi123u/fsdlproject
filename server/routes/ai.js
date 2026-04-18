const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// @route   POST api/ai/generate
// @desc    Generate blog content using AI (Free API, no key required)
// @access  Private
router.post('/generate', auth, async (req, res) => {
    try {
        const { topic } = req.body;
        
        if (!topic) {
            return res.status(400).json({ msg: 'Topic is required' });
        }

        const prompt = `Write a comprehensive, engaging, and well-structured blog post about: "${topic}". Include an introduction, several main points, and a conclusion. Write entirely in plain text with regular paragraphs and line breaks. Do NOT use any Markdown formatting like hashes (#), asterisks (*), or backticks. Just plain readable text.`;

        // Using Pollinations AI - a free text generation API that uses top open source models
        const response = await fetch(`https://text.pollinations.ai/prompt/${encodeURIComponent(prompt)}`);
        
        if (!response.ok) {
            throw new Error('Failed to generate content from AI API');
        }

        const content = await response.text();

        res.json({ content });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error generating AI content');
    }
});

module.exports = router;
