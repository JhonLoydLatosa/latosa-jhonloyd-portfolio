const DATA_URL = "data/portfolio.json";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let portfolioData;

async function loadPortfolio() {
  const loading = $("#loading-state");
  const error = $("#error-state");
  const content = $("#portfolio-content");
  loading.hidden = false;
  error.hidden = true;
  content.hidden = true;

  try {
    const response = await fetch(DATA_URL);
    if (!response.ok)
      throw new Error(
        `Unable to load portfolio.json (HTTP ${response.status}).`,
      );
    const data = await response.json();
    validatePortfolioData(data);
    portfolioData = data;
    renderPortfolio(data);
    loading.hidden = true;
    content.hidden = false;
    initializeInteractions();
  } catch (errorDetails) {
    console.error("Portfolio loading failed:", errorDetails);
    loading.hidden = true;
    error.hidden = false;
    $("#error-state p").textContent =
      `${errorDetails.message} Check the file path and JSON syntax, then reload.`;
  }
}

function validatePortfolioData(data) {
  const required = [
    "personalInfo",
    "socialLinks",
    "skillCategories",
    "education",
    "projects",
    "footer",
  ];
  const missing = required.filter((key) => !(key in data));
  if (missing.length)
    throw new Error(`Missing required JSON section(s): ${missing.join(", ")}.`);
  if (
    !Array.isArray(data.projects) ||
    !Array.isArray(data.skillCategories) ||
    !Array.isArray(data.education)
  ) {
    throw new Error("Projects, skillCategories, and education must be arrays.");
  }
}

function setText(selector, value) {
  const element = $(selector);
  if (element) element.textContent = value ?? "";
}

function safeExternalLink(url) {
  try {
    const parsed = new URL(url);
    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
}

function renderPortfolio(data) {
  const info = data.personalInfo;
  const [firstName = "", ...lastNames] = info.name.trim().split(/\s+/);
  setText("[data-site-name]", info.siteName);
  setText("[data-name-first]", firstName);
  setText("[data-name-last]", lastNames.join(" "));
  setText("[data-role]", info.role);
  setText("[data-tagline]", info.tagline);
  setText("[data-introduction]", info.introduction);
  setText("[data-about]", info.about);
  setText("[data-location]", `⌖ ${info.location}`);
  setText("[data-copyright]", data.footer.copyright);
  setText("[data-footer-note]", data.footer.note);

  const profileImage = $("[data-profile-image]");
  profileImage.src = info.profileImage;
  profileImage.alt = `Portrait of ${info.name}`;
  profileImage.onerror = () => {
    profileImage.alt =
      "Profile image unavailable. Check personalInfo.profileImage in portfolio.json.";
    profileImage.style.display = "none";
  };

  $("#hero-technologies").replaceChildren(
    ...data.skillCategories
      .flatMap((category) =>
        category.items.slice(0, 3).map((item) => {
          const tag = document.createElement("span");
          tag.className = "tech-tag";
          tag.textContent = item.name;
          return tag;
        }),
      )
      .slice(0, 7),
  );

  $("#goal-list").replaceChildren(
    ...(info.goals || []).map((goal) => {
      const li = document.createElement("li");
      li.textContent = goal;
      return li;
    }),
  );

  $("#skills-list").replaceChildren(
    ...data.skillCategories.map((category) => {
      const article = document.createElement("article");
      article.className = "skill-card";
      const heading = document.createElement("h3");
      heading.textContent = category.name;
      const items = document.createElement("div");
      items.className = "skill-items";
      category.items.forEach((item) => {
        const row = document.createElement("div");
        row.className = "skill-item";
        const name = document.createElement("strong");
        name.textContent = item.name;
        const level = document.createElement("span");
        level.textContent = item.level;
        row.append(name, level);
        items.append(row);
      });
      article.append(heading, items);
      return article;
    }),
  );

  const categories = [
    ...new Set(data.projects.map((project) => project.category)),
  ];
  const filter = $("#project-filter");
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    filter.append(option);
  });
  renderProjects(data.projects);

  $("#education-list").replaceChildren(
    ...data.education.map((record) => {
      const article = document.createElement("article");
      article.className = "education-card";
      const date = document.createElement("span");
      date.className = "education-date";
      date.textContent = record.dates;
      const title = document.createElement("h3");
      title.textContent = record.program;
      const institution = document.createElement("p");
      institution.textContent = record.institution;
      const description = document.createElement("p");
      description.textContent = record.description;
      article.append(date, title, institution, description);
      return article;
    }),
  );

  const email = $("#contact-email");
  const emailValue = info.email || "";
  if (emailValue && !emailValue.includes("REPLACE_WITH")) {
    email.href = `mailto:${emailValue}`;
    email.textContent = emailValue;
  } else {
    email.removeAttribute("href");
    email.hidden = true;
  }
  $("#social-links").replaceChildren(
    ...data.socialLinks.map((social) => {
      const link = document.createElement("a");
      link.className = "social-link";
      const href = safeExternalLink(social.url);
      if (href && !href.includes("REPLACE_WITH")) {
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.href = "#contact";
        link.addEventListener("click", (event) => event.preventDefault());
        link.title = "Replace this URL in data/portfolio.json";
      }
      link.textContent = social.label;
      return link;
    }),
  );
  document.title = `${info.name} | Portfolio`;
  const meta = $('meta[name="description"]');
  if (meta) meta.content = info.introduction;
}

function renderProjects(projects) {
  const query = $("#project-search").value.trim().toLowerCase();
  const category = $("#project-filter").value;
  const filtered = projects.filter((project) => {
    const searchable =
      `${project.title} ${project.description} ${project.technologies.join(" ")}`.toLowerCase();
    return (
      (category === "all" || project.category === category) &&
      searchable.includes(query)
    );
  });
  $("#projects-list").replaceChildren(
    ...filtered.map((project) => {
      const article = document.createElement("article");
      article.className = "project-card";
      const image = document.createElement("img");
      image.className = "project-image";
      image.src = project.image;
      image.alt = `Illustration for ${project.title}`;
      image.loading = "lazy";
      image.onerror = () => {
        image.alt = `Project artwork unavailable for ${project.title}`;
        image.removeAttribute("src");
      };
      const content = document.createElement("div");
      content.className = "project-content";
      const category = document.createElement("span");
      category.className = "project-category";
      category.textContent = project.category;
      const title = document.createElement("h3");
      title.textContent = project.title;
      const description = document.createElement("p");
      description.textContent = project.description;
      const status = document.createElement("div");
      status.className = "project-status";
      status.textContent = project.status || "";
      const tags = document.createElement("div");
      tags.className = "tag-list";
      project.technologies.forEach((technology) => {
        const tag = document.createElement("span");
        tag.textContent = technology;
        tags.append(tag);
      });
      content.append(category, title, description, status, tags);
      const href = safeExternalLink(project.link);
      if (href) {
        const link = document.createElement("a");
        link.className = "project-link";
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = project.linkLabel || "View project ↗";
        content.append(link);
      }
      article.append(image, content);
      return article;
    }),
  );
  $("#project-empty").hidden = filtered.length > 0;
}

function initializePhotoTilt() {
  const frame = $(".photo-frame");
  if (!frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;

  const resetTilt = () => {
    frame.classList.remove("is-talking");
    frame.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  frame.addEventListener("pointermove", (event) => {
    const rect = frame.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;

    frame.classList.add("is-talking");
    frame.style.setProperty("--glare-x", `${x * 100}%`);
    frame.style.setProperty("--glare-y", `${y * 100}%`);
    frame.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.035, 1.035, 1.035)`;
  });

  frame.addEventListener("pointerleave", resetTilt);
  frame.addEventListener("pointercancel", resetTilt);
}

function initializeInteractions() {
  initializePhotoTilt();

  const menuButton = $(".menu-toggle");
  const navLinks = $(".nav-links");
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Open navigation" : "Close navigation",
    );
    navLinks.classList.toggle("open", !isOpen);
  });
  $$(".nav-links a").forEach((link) =>
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }),
  );

  const themeButton = $(".theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.documentElement.dataset.theme = "light";
  themeButton.addEventListener("click", () => {
    const next =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("portfolio-theme", next);
  });

  $("#project-search").addEventListener("input", () =>
    renderProjects(portfolioData.projects),
  );
  $("#project-filter").addEventListener("change", () =>
    renderProjects(portfolioData.projects),
  );

  const topButton = $("#back-to-top");
  const updateTopButton = () =>
    topButton.classList.toggle("visible", window.scrollY > 450);
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();
  topButton.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

  const sections = $$("main section[id]");
  const navAnchors = $$(".nav-links a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting)
          navAnchors.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`,
            );
          });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );
  sections.forEach((section) => observer.observe(section));
}

$("#retry-load").addEventListener("click", loadPortfolio);
loadPortfolio();
