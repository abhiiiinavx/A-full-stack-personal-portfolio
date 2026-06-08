require("dotenv").config();

const mongoose = require("mongoose");
const Project = require("./models/Project");
const seedProjects = require("./data/seedProjects");

async function seed() {
  if (!process.env.MONGODB_URI) {
    throw new Error("Set MONGODB_URI in .env before running npm run seed.");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  await Project.deleteMany({});
  await Project.insertMany(seedProjects);
  await mongoose.disconnect();

  console.log(`Seeded ${seedProjects.length} projects.`);
}

seed().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
