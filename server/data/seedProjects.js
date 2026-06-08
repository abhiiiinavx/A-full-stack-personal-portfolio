const projects = [
  {
    title: "InsightBoard Analytics",
    category: "Full-stack dashboard",
    description:
      "A responsive analytics workspace with live KPI cards, chart-ready data endpoints, and team-friendly project tracking.",
    technologies: ["Node.js", "Express", "MongoDB", "Chart.js"],
    liveUrl: "https://example.com/insightboard",
    repoUrl: "https://github.com/example/insightboard",
    featured: true,
    year: 2026
  },
  {
    title: "Campus Connect",
    category: "Community platform",
    description:
      "A student events platform with searchable clubs, event registration flows, and admin-managed project listings.",
    technologies: ["React", "Express", "MongoDB", "JWT"],
    liveUrl: "https://example.com/campus-connect",
    repoUrl: "https://github.com/example/campus-connect",
    featured: true,
    year: 2025
  },
  {
    title: "TaskFlow API",
    category: "Backend service",
    description:
      "A clean REST API for task automation with validation, reusable controllers, and deployment-ready environment configuration.",
    technologies: ["Node.js", "Express", "Postman", "MongoDB"],
    liveUrl: "https://example.com/taskflow-api",
    repoUrl: "https://github.com/example/taskflow-api",
    featured: false,
    year: 2025
  }
];

module.exports = projects;
