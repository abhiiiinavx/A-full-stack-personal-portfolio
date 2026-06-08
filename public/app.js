const projectsContainer = document.querySelector("[data-projects]");
const skillsContainer = document.querySelector("[data-skills]");
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = `project-card${project.featured ? " featured" : ""}`;

  card.innerHTML = `
    <div class="project-meta">
      <span>${project.category}</span>
      <span>${project.year}</span>
    </div>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="tag-row">
      ${project.technologies.map((technology) => `<span class="tag">${technology}</span>`).join("")}
    </div>
    <div class="project-links">
      <a href="${project.liveUrl}" target="_blank" rel="noreferrer">Live</a>
      <a href="${project.repoUrl}" target="_blank" rel="noreferrer">Code</a>
    </div>
  `;

  return card;
}

async function loadPortfolio() {
  const [profileResponse, projectsResponse] = await Promise.all([
    fetch("/api/profile"),
    fetch("/api/projects")
  ]);

  const profile = await profileResponse.json();
  const projects = await projectsResponse.json();

  document.title = `${profile.name} | ${profile.role}`;
  setText("[data-profile-name]", profile.name);
  setText("[data-footer-name]", profile.name);
  setText("[data-profile-location]", `${profile.location} / ${profile.email}`);
  setText("[data-profile-heading]", `${profile.name} is a ${profile.role} focused on complete web experiences.`);
  setText("[data-profile-summary]", profile.summary);

  projectsContainer.innerHTML = "";
  projects.forEach((project) => projectsContainer.appendChild(createProjectCard(project)));

  skillsContainer.innerHTML = profile.skills
    .map((skill) => `<span class="skill-pill">${skill}</span>`)
    .join("");
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "Sending...";

  const formData = new FormData(contactForm);
  const payload = Object.fromEntries(formData.entries());

  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  formStatus.textContent = result.message;

  if (response.ok) {
    contactForm.reset();
  }
});

loadPortfolio().catch(() => {
  projectsContainer.innerHTML = '<p class="loading">Unable to load projects right now.</p>';
});
