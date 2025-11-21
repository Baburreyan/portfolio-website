const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors()); // Allows React to talk to Node
app.use(express.json());

// --- YOUR DATA ---
const portfolioData = {
    hero: {
        name: "Akbar (Honey)",
        title: "CS Student & Aspiring Backend / AI Developer",
        desc: "Fumbling, learning, falling, and building my way through Computer Science. Obsessed with VR, Python, and Data Science.",
    },
    about: {
        school: "Amity University Mumbai",
        year: "1st Year B.Tech CSE",
        interests: ["Backend Dev", "AI/ML", "Virtual Reality"],
        hobby: "Chess",
        location: "India"
    },
    projects: [
        {
            id: 1,
            title: "ISS Cupola VR Experience",
            desc: "A VR simulation of the ISS Cupola module using Blender and Jio VR headset with Arduino drone integration.",
            stack: ["Blender", "Arduino", "VR", "C++"],
            link: "#",
            tag: "Featured"
        },
        {
            id: 2,
            title: "Outpass Management System",
            desc: "Digital workflow for student gate passes using JWT auth and SQL.",
            stack: ["Node.js", "Express", "MySQL", "JWT"],
            link: "#",
            tag: "Backend"
        },
        {
            id: 3,
            title: "Saba Hampers Brand",
            desc: "Digital content and marketing assets for a gifting business.",
            stack: ["Video Editing", "Social Media", "Design"],
            link: "#",
            tag: "Creative"
        },
        {
            id: 4,
            title: "Geospatial Tech Stack",
            desc: "Experiments with Google Earth Engine and Leaflet.js.",
            stack: ["Python", "Flask", "Leaflet.js"],
            link: "#",
            tag: "Data"
        }
    ],
    skills: [
        { category: "Languages", items: ["Python", "Java", "C", "JavaScript"] },
        { category: "Backend", items: ["Node.js", "Express", "SQL", "Flask"] },
        { category: "Tools", items: ["VS Code", "Git", "Postman", "Blender"] }
    ]
};

// --- API ROUTES ---

// Get all profile data
app.get('/api/portfolio', (req, res) => {
    res.json(portfolioData);
});

// Handle Contact Form (Simulation)
app.post('/api/contact', (req, res) => {
    const { name, message } = req.body;
    console.log(`Received message from ${name}: ${message}`);
    res.json({ success: true, message: "Message received!" });
});

app.listen(port, () => {
    console.log(`Backend running at http://localhost:${port}`);
});