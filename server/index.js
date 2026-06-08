require("dotenv").config();

const path = require("path");
const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const Project = require("./models/Project");
const seedProjects = require("./data/seedProjects");

const app = express();
const PORT = process.env.PORT || 3000;
let usingMongo = false;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    console.log("MONGODB_URI not set; using bundled demo project data.");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    usingMongo = true;
    console.log("Connected to MongoDB.");

    const count = await Project.countDocuments();
    if (count === 0) {
      await Project.insertMany(seedProjects);
      console.log("Seeded starter portfolio projects.");
    }
  } catch (error) {
    console.warn("MongoDB connection failed; using bundled demo data.");
    console.warn(error.message);
  }
}

function normalizeProject(project) {
  const raw = typeof project.toObject === "function" ? project.toObject() : project;
  return {
    id: String(raw._id || raw.id || raw.title),
    title: raw.title,
    category: raw.category,
    description: raw.description,
    technologies: raw.technologies || [],
    liveUrl: raw.liveUrl,
    repoUrl: raw.repoUrl,
    featured: Boolean(raw.featured),
    year: raw.year
  };
}

app.get("/api/profile", (req, res) => {
  res.json({
    name: process.env.PORTFOLIO_NAME || "Abhinav Pratap Singh",
    role: process.env.PORTFOLIO_ROLE || "Full-stack Developer",
    location: process.env.PORTFOLIO_LOCATION || "India",
    summary:
      process.env.PORTFOLIO_SUMMARY ||
      "I build thoughtful web products with clean interfaces, reliable APIs, and practical database design.",
    email: process.env.PORTFOLIO_EMAIL || "alex.parker@example.com",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "Responsive UI",
      "Deployment"
    ]
  });
});

app.get("/api/projects", async (req, res) => {
  try {
    const projects = usingMongo
      ? await Project.find().sort({ featured: -1, year: -1, title: 1 })
      : seedProjects;

    res.json(projects.map(normalizeProject));
  } catch (error) {
    res.status(500).json({ message: "Unable to load projects." });
  }
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Name, email, and message are required." });
  }

  console.log("Portfolio contact request:", { name, email, message });
  return res.status(201).json({ message: "Thanks. Your message has been received." });
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

if (require.main === module) {
  connectDatabase().then(() => {
    app.listen(PORT, () => {
      console.log(`Portfolio app running at http://localhost:${PORT}`);
    });
  });
} else {
  connectDatabase();
}

module.exports = app;
