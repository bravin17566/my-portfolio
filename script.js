"use strict";

const SETTINGS = Object.freeze({
  githubUsername: "bravin17566",
  contactEmail: "enockkoech856@gmail.com",
  linkedinUrl: "",
  whatsappNumber: ""
});

const PROJECTS = [
  {
    id: "invoice-generator",
    name: "Invoice Generator",
    category: "Web Development",
    description: "An example browser-based invoicing concept for creating invoices, managing line items and calculating totals without a database.",
    objective: "Explore a clear invoice workflow, responsive layout and client-side calculations. Replace this example with the real project scope and status before publishing.",
    technologies: ["HTML", "CSS", "JavaScript"],
    symbol: "▤",
    status: "Illustrative example",
    repositoryUrl: "",
    demoUrl: ""
  },
  {
    id: "study-planner",
    name: "Study Planner Utility",
    category: "Software Development",
    description: "An illustrative small-software concept for organizing study tasks and tracking personal progress.",
    objective: "Practice breaking a small productivity problem into clear features. Replace this example with a verified implementation, language and project outcome.",
    technologies: ["Python", "Problem solving"],
    symbol: "⌘",
    status: "Illustrative example",
    repositoryUrl: "",
    demoUrl: ""
  },
  {
    id: "records-dashboard",
    name: "Records Management Concept",
    category: "IT Systems",
    description: "An example dashboard concept exploring structured digital records, clear navigation and organized information workflows.",
    objective: "Practice information hierarchy and dashboard interface design. Add verified project details, screenshots and links when available.",
    technologies: ["HTML", "CSS", "JavaScript"],
    symbol: "▦",
    status: "Illustrative example",
    repositoryUrl: "",
    demoUrl: ""
  },
  {
    id: "security-practice",
    name: "Cybersecurity Practice Notes",
    category: "Cybersecurity",
    description: "An example learning repository outline for documenting Linux practice, networking concepts and defensive security exercises in authorized lab environments.",
    objective: "Document only owned, authorized or intentionally vulnerable lab exercises. Do not publish sensitive information or claim completed work that has not been done.",
    technologies: ["Linux", "Networking", "Documentation"],
    symbol: "◇",
    status: "Illustrative example",
    repositoryUrl: "",
    demoUrl: ""
  }
];

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const projectGrid = document.getElementById("projectsGrid");
const githubGrid = document.getElementById("githubRepos");
const projectDialog = document.getElementById("projectDialog");

document.getElementById("year").textContent = String(new Date().getFullYear());

function setTheme(theme, persist) {
  const selectedTheme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = selectedTheme;
  document.querySelector('meta[name="theme-color"]').content = selectedTheme === "light" ? "#f3f7fc" : "#080d18";
  themeToggle.setAttribute("aria-pressed", String(selectedTheme === "light"));
  themeToggle.setAttribute("aria-label", `Switch to ${selectedTheme === "light" ? "dark" : "light"} theme`);
  themeToggle.querySelector(".theme-label").textContent = selectedTheme === "light" ? "Dark" : "Light";
  themeToggle.querySelector("[aria-hidden='true']").textContent = selectedTheme === "light" ? "☾" : "☼";

  if (persist) {
    try {
      localStorage.setItem("enock-portfolio-theme", selectedTheme);
    } catch (error) {
      console.warn("Theme preference could not be saved in this browser.", error);
    }
  }
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("enock-portfolio-theme") || "dark";
} catch (error) {
  console.warn("Theme preference could not be read in this browser.", error);
}
setTheme(savedTheme, false);

themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
  if (event.key === "Escape" && projectDialog.open && typeof projectDialog.close === "function") {
    projectDialog.close();
  }
});

const revealObserver = !REDUCED_MOTION && "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 })
  : null;

function observeReveal(element) {
  if (!element.classList.contains("reveal")) return;
  if (revealObserver) {
    revealObserver.observe(element);
  } else {
    element.classList.add("is-visible");
  }
}

document.querySelectorAll(".reveal").forEach(observeReveal);

if (!REDUCED_MOTION) {
  const roles = [
    "IT Professional",
    "Web Developer",
    "Software Development Enthusiast",
    "Cybersecurity Enthusiast"
  ];
  const typingText = document.getElementById("typingText");
  let roleIndex = 0;
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    typingText.textContent = roles[roleIndex];
  }, 2600);
}

const sectionObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll("a[href^='#']").forEach((link) => {
        if (link.hash === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-25% 0px -65% 0px" })
  : null;

if (sectionObserver) {
  document.querySelectorAll("#about, #skills, #projects, #journey, #github, #contact")
    .forEach((section) => sectionObserver.observe(section));
}

function onScroll() {
  backToTop.classList.toggle("is-visible", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" }));

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function appendExternalLink(container, href, label) {
  const url = safeExternalUrl(href);
  if (!url) return;
  const link = makeElement("a", "", label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  container.append(link);
}

function renderProject(project) {
  const card = makeElement("article", "project-card reveal");
  card.dataset.category = project.category;

  const visual = makeElement("div", "project-visual");
  visual.setAttribute("aria-hidden", "true");
  visual.append(makeElement("span", "project-visual-symbol", project.symbol));

  const content = makeElement("div", "project-content");
  const type = makeElement("div", "project-type");
  type.append(makeElement("span", "", project.category.toUpperCase()));
  type.append(makeElement("span", "", "EXAMPLE"));

  const title = makeElement("h3", "", project.name);
  const description = makeElement("p", "", project.description);
  const chips = makeElement("div", "chip-list");
  project.technologies.forEach((technology) => chips.append(makeElement("span", "", technology)));

  const badge = makeElement("span", "example-badge", project.status);
  const actions = makeElement("div", "project-actions");
  const details = makeElement("button", "", "View details");
  details.type = "button";
  details.addEventListener("click", () => showProjectDetails(project));
  actions.append(details);

  if (safeExternalUrl(project.repositoryUrl)) {
    appendExternalLink(actions, project.repositoryUrl, "Repository ↗");
  } else {
    actions.append(makeElement("span", "pending-link", "Repository pending"));
  }
  if (safeExternalUrl(project.demoUrl)) {
    appendExternalLink(actions, project.demoUrl, "Live demo ↗");
  } else {
    actions.append(makeElement("span", "pending-link", "Demo pending"));
  }

  content.append(type, title, description, chips, badge, actions);
  card.append(visual, content);
  return card;
}

PROJECTS.forEach((project) => {
  const card = renderProject(project);
  projectGrid.append(card);
  observeReveal(card);
});

document.getElementById("projectFilters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  const filter = button.dataset.filter;
  document.querySelectorAll(".filter-button").forEach((filterButton) => {
    const isActive = filterButton === button;
    filterButton.classList.toggle("is-active", isActive);
    filterButton.setAttribute("aria-pressed", String(isActive));
  });

  projectGrid.querySelectorAll(".project-card").forEach((card) => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
});

function showProjectDetails(project) {
  document.getElementById("dialogCategory").textContent = project.category.toUpperCase();
  document.getElementById("dialogTitle").textContent = project.name;
  document.getElementById("dialogDescription").textContent = project.objective;
  document.getElementById("dialogNote").textContent =
    "Illustrative portfolio example. Replace with a verified project description and actual links before publishing.";

  const technologies = document.getElementById("dialogTech");
  technologies.replaceChildren(...project.technologies.map((technology) => makeElement("span", "", technology)));

  const links = document.getElementById("dialogLinks");
  links.replaceChildren();
  appendExternalLink(links, project.repositoryUrl, "Open repository ↗");
  appendExternalLink(links, project.demoUrl, "Open live demo ↗");
  if (!links.childElementCount) {
    links.append(makeElement("span", "dialog-note", "No repository or live demo has been supplied."));
  }

  if (typeof projectDialog.showModal === "function") {
    projectDialog.showModal();
  } else {
    projectDialog.setAttribute("open", "");
  }
  document.getElementById("dialogClose").focus();
}

document.getElementById("dialogClose").addEventListener("click", () => {
  if (typeof projectDialog.close === "function") projectDialog.close();
  else projectDialog.removeAttribute("open");
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog && typeof projectDialog.close === "function") {
    projectDialog.close();
  }
});

function applyConfiguredLinks() {
  const username = SETTINGS.githubUsername.trim();
  const githubUrl = username ? `https://github.com/${encodeURIComponent(username)}` : "";
  document.querySelectorAll(".github-profile-link, .github-summary > a, .social-links a[href*='github.com']")
    .forEach((link) => {
      if (githubUrl) link.href = githubUrl;
      else link.remove();
    });

  const email = SETTINGS.contactEmail.trim();
  document.querySelectorAll("a[href^='mailto:']").forEach((link) => {
    if (email) {
      link.href = `mailto:${email}?subject=Portfolio%20enquiry`;
      if (link.classList.contains("contact-email")) link.firstChild.textContent = email;
    } else {
      link.remove();
    }
  });

  const socialLinks = document.querySelector(".contact-links .social-links");
  const heroSocial = document.getElementById("heroSocial");
  const linkedinUrl = safeExternalUrl(SETTINGS.linkedinUrl);
  if (linkedinUrl) {
    [socialLinks, heroSocial].forEach((container) => {
      const link = makeElement("a", "", "LinkedIn ↗");
      link.href = linkedinUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      container.append(link);
    });
  }

  const phone = SETTINGS.whatsappNumber.replace(/\D/g, "");
  if (phone.length >= 7 && phone.length <= 15) {
    const link = makeElement("a", "", "WhatsApp ↗");
    link.href = `https://wa.me/${phone}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    socialLinks.append(link);
  }
}
applyConfiguredLinks();

function renderGithubFallback(message) {
  githubGrid.replaceChildren(makeElement("p", "github-fallback", message));
}

function renderGithubRepositories(repositories) {
  const sortedRepositories = repositories
    .filter((repository) => !repository.fork)
    .sort((first, second) => new Date(second.updated_at) - new Date(first.updated_at))
    .slice(0, 4);

  if (!sortedRepositories.length) {
    renderGithubFallback("No public repositories are available to show yet. Visit the profile for the latest updates.");
    return;
  }

  const cards = sortedRepositories.map((repository) => {
    const card = makeElement("article", "github-card reveal");
    const title = makeElement("h3");
    const link = makeElement("a", "", repository.name);
    link.href = safeExternalUrl(repository.html_url) || `https://github.com/${encodeURIComponent(SETTINGS.githubUsername)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    title.append(link);
    const description = makeElement("p", "", repository.description || "No description provided for this repository.");
    const meta = makeElement("div", "repo-meta");
    if (repository.language) {
      const language = makeElement("span", "", repository.language);
      language.insertBefore(makeElement("i", "repo-language-dot"), language.firstChild);
      meta.append(language);
    }
    meta.append(makeElement("span", "", `${repository.stargazers_count} stars`));
    meta.append(makeElement("span", "", `Updated ${new Date(repository.updated_at).toLocaleDateString()}`));
    card.append(title, description, meta);
    return card;
  });

  githubGrid.replaceChildren(...cards);
  cards.forEach(observeReveal);
}

async function loadGithubRepositories() {
  const status = document.getElementById("githubStatus");
  if (!SETTINGS.githubUsername.trim()) {
    status.textContent = "Add your GitHub username in script.js to load public repositories.";
    renderGithubFallback("GitHub repository loading is not configured yet.");
    return;
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(SETTINGS.githubUsername)}/repos?sort=updated&per_page=8`,
      { headers: { Accept: "application/vnd.github+json" }, signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) throw new Error("GitHub API returned an unexpected response");
    renderGithubRepositories(repositories);
    status.textContent = `Showing public repositories for @${SETTINGS.githubUsername}.`;
  } catch (error) {
    console.warn("Could not load GitHub repositories.", error);
    status.textContent = "Live repositories are temporarily unavailable.";
    renderGithubFallback("The GitHub API is unavailable or rate-limited. Use the profile link to browse repositories.");
  } finally {
    window.clearTimeout(timeout);
  }
}

loadGithubRepositories();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("formStatus");
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const senderEmail = String(data.get("email") || "").trim();
  const subject = String(data.get("subject") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!form.reportValidity()) return;
  if (!SETTINGS.contactEmail.trim()) {
    status.textContent = "Contact email is not configured. Update SETTINGS.contactEmail in script.js.";
    status.classList.add("is-error");
    return;
  }
  if (name.length < 2 || subject.length < 3 || message.length < 10) {
    status.textContent = "Please enter a name, subject and message with enough detail.";
    status.classList.add("is-error");
    return;
  }

  const body = `Name: ${name}\nReply email: ${senderEmail}\n\n${message}`;
  const mailto = `mailto:${encodeURIComponent(SETTINGS.contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.classList.remove("is-error");
  status.textContent = "Your email app should open with a draft. Review it and press Send there; nothing has been sent yet.";
  window.location.href = mailto;
});
