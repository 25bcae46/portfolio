const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the parent directory
app.use(express.static(path.join(__dirname, '..')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Mock database for contact submissions
let contactSubmissions = [];

app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const newSubmission = {
        id: Date.now(),
        name,
        email,
        message,
        date: new Date().toISOString()
    };

    contactSubmissions.push(newSubmission);
    console.log('New Contact Submission:', newSubmission);

    res.status(200).json({ message: 'Submission received successfully!' });
});

// Get all submissions (for testing/admin purposes)
app.get('/api/contact', (req, res) => {
    res.json(contactSubmissions);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
