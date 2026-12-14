/* ==========================================================================
   Suriya.Dev — Main Portfolio JavaScript (Vanilla JS, No Frameworks)
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Editable Portfolio Data (Edit directly in code or via UI controls)
     ------------------------------------------------------------------------ */

  /**
   * Default Skills List:
   * Percentages start at 0 and levels at "[Edit Level / %]" so nothing is
   * assumed without your confirmation.
   */
  const DEFAULT_SKILLS = [
    { id: "html", name: "HTML", category: "Frontend Markup", icon: "fa-brands fa-html5", percent: 0, level: "[Edit Level / %]" },
    { id: "css", name: "CSS", category: "Styling & Responsive UI", icon: "fa-brands fa-css3-alt", percent: 0, level: "[Edit Level / %]" },
    { id: "javascript", name: "JavaScript", category: "Client-Side Logic", icon: "fa-brands fa-js", percent: 0, level: "[Edit Level / %]" },
    { id: "c", name: "C", category: "Procedural Programming", icon: "fa-solid fa-code", percent: 0, level: "[Edit Level / %]" },
    { id: "python", name: "Python", category: "Scripting & Problem Solving", icon: "fa-brands fa-python", percent: 0, level: "[Edit Level / %]" },
    { id: "java", name: "Java", category: "Object-Oriented Programming", icon: "fa-brands fa-java", percent: 0, level: "[Edit Level / %]" },
    { id: "react", name: "React", category: "UI Library (Optional)", icon: "fa-brands fa-react", percent: 0, level: "[Edit Level / %]" },
    { id: "git", name: "Git & GitHub", category: "Version Control", icon: "fa-brands fa-git-alt", percent: 0, level: "[Edit Level / %]" },
    { id: "mysql", name: "MySQL", category: "Relational Database", icon: "fa-solid fa-database", percent: 0, level: "[Edit Level / %]" }
  ];

  /**
   * Default Projects List (No GitHub API — manually managed):
   * Includes your Suriya.Dev portfolio plus two editable template cards.
   */
  const DEFAULT_PROJECTS = [
    {
      id: "proj-1",
      title: "Suriya.Dev Personal Portfolio",
      description: "Multi-page dark-theme developer portfolio built with semantic HTML5, CSS3 glassmorphism, and Vanilla JavaScript featuring theme persistence and interactive editors.",
      image: "images/project1.png",
      tech: ["HTML5", "CSS3", "Vanilla JavaScript"],
      github: "https://github.com/your-username/suriya-portfolio",
      demo: "index.html"
    },
    {
      id: "proj-2",
      title: "[Upcoming Frontend Project — Edit Me]",
      description: "[Placeholder for your next frontend build: Describe the responsive layout, user interface, and features you create.]",
      image: "images/project2.png",
      tech: ["HTML5", "CSS3", "Responsive UI"],
      github: "https://github.com/your-username/project-2",
      demo: "#"
    },
    {
      id: "proj-3",
      title: "[Upcoming Coding Project — Edit Me]",
      description: "[Placeholder for a programming or database project: Add problem statement, technologies, and repository link once ready.]",
      image: "images/project3.png",
      tech: ["JavaScript", "Python", "MySQL"],
      github: "https://github.com/your-username/project-3",
      demo: "#"
    }
  ];

  /* ------------------------------------------------------------------------
     2. Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeStorageGet(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }

  /* ------------------------------------------------------------------------
     3. Page Loader & Smooth Page Transitions
     ------------------------------------------------------------------------ */
  function initPageLoader() {
    const loader = document.getElementById("page-loader");
    if (!loader) return;

    const hideLoader = () => loader.classList.add("hidden");
    if (prefersReducedMotion) {
      hideLoader();
    } else {
      setTimeout(hideLoader, 200);
    }

    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        link.target === "_blank"
      ) {
        return;
      }

      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || prefersReducedMotion) {
          return;
        }
        event.preventDefault();
        loader.classList.remove("hidden");
        setTimeout(() => {
          window.location.href = href;
        }, 140);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Dark / Light Theme Toggle (localStorage)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");

    const applyTheme = (theme) => {
      root.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("suriya-theme", theme);
      } catch {
        // Ignore storage errors
      }
      if (toggleBtn) {
        const isLight = theme === "light";
        toggleBtn.setAttribute("aria-pressed", String(isLight));
        toggleBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
        toggleBtn.innerHTML = isLight
          ? '<i class="fa-solid fa-moon" aria-hidden="true"></i>'
          : '<i class="fa-solid fa-sun" aria-hidden="true"></i>';
      }
    };

    let savedTheme = "dark";
    try {
      savedTheme = localStorage.getItem("suriya-theme") || "dark";
    } catch {
      savedTheme = "dark";
    }
    applyTheme(savedTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Navigation Active Indicator & Mobile Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      if (target === currentFile) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });

    const hamburger = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    if (!hamburger || !navMenu) return;

    const closeMenu = () => {
      navMenu.classList.remove("open");
      hamburger.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
    };

    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburger.classList.toggle("is-open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Progress Bar & Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initScrollControls() {
    const progressBar = document.getElementById("scroll-progress");
    const backToTopBtn = document.getElementById("back-to-top");

    const updateOnScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (progressBar) {
        const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = `${progress.toFixed(1)}%`;
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle("visible", scrollTop > 280);
      }
    };

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Image Error Fallback Handler
     ------------------------------------------------------------------------ */
  function attachImageFallback(img) {
    if (!img || img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = "true";

    const renderFallback = () => {
      const parent = img.parentElement;
      if (!parent || parent.querySelector(".img-fallback-box")) return;

      const label = img.getAttribute("data-fallback-label") || img.alt || "Image placeholder";
      const isProfile = img.classList.contains("profile-img");

      img.style.display = "none";
      const fallback = document.createElement("div");
      fallback.className = "img-fallback-box";
      if (isProfile) {
        fallback.style.borderRadius = "50%";
        fallback.style.minHeight = "100%";
      }
      fallback.innerHTML = `
        <i class="fa-regular fa-image" aria-hidden="true"></i>
        <span>${escapeHTML(label)}</span>
      `;
      parent.appendChild(fallback);
    };

    img.addEventListener("error", renderFallback);
    if (img.complete && img.naturalWidth === 0) {
      renderFallback();
    }
  }

  function initImageFallbacks() {
    document.querySelectorAll("img").forEach(attachImageFallback);
  }

  /* ------------------------------------------------------------------------
     8. Typing Effect (Home Hero)
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    const target = document.getElementById("typing-text");
    if (!target) return;

    const roles = [
      "B.Tech IT Student",
      "Frontend Developer",
      "Software Developer",
      "Programmer"
    ];

    if (prefersReducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const tick = () => {
      const currentRole = roles[roleIndex];
      charIndex += isDeleting ? -1 : 1;
      target.textContent = currentRole.slice(0, charIndex);

      let delay = isDeleting ? 48 : 88;
      if (!isDeleting && charIndex === currentRole.length) {
        delay = 1400;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 320;
      }

      setTimeout(tick, delay);
    };

    tick();
  }

  /* ------------------------------------------------------------------------
     9. Honest Demo Visitor Counter (localStorage)
     ------------------------------------------------------------------------ */
  function initVisitorCounter() {
    const countEl = document.getElementById("visitor-count");
    if (!countEl) return;

    const storageKey = "suriya-demo-visitor-count";
    const sessionKey = "suriya-session-visited";

    let count = 1;
    try {
      const stored = parseInt(localStorage.getItem(storageKey) || "0", 10);
      count = Number.isNaN(stored) ? 0 : stored;

      if (!sessionStorage.getItem(sessionKey)) {
        count += 1;
        localStorage.setItem(storageKey, String(count));
        sessionStorage.setItem(sessionKey, "true");
      } else if (count === 0) {
        count = 1;
      }
    } catch {
      count = 1;
    }

    if (prefersReducedMotion) {
      countEl.textContent = String(count);
      return;
    }

    const duration = 600;
    const startTime = performance.now();

    const animate = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      countEl.textContent = String(Math.max(1, Math.round(progress * count)));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }

  /* ------------------------------------------------------------------------
     10. Technical Skills Page (Editable Skills & Proficiency)
     ------------------------------------------------------------------------ */
  function initSkillsPage() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    const STORAGE_KEY = "suriya-portfolio-skills";
    const toggleEditBtn = document.getElementById("toggle-skill-edit");
    const resetSkillsBtn = document.getElementById("reset-skills-btn");
    const addSkillForm = document.getElementById("add-skill-form");

    let isEditing = false;
    let skills = safeStorageGet(STORAGE_KEY, DEFAULT_SKILLS);
    const saveSkills = () => safeStorageSet(STORAGE_KEY, skills);

    const renderSkills = () => {
      grid.innerHTML = "";
      skills.forEach((skill, idx) => {
        const clampedPct = Math.max(0, Math.min(100, Number(skill.percent) || 0));
        const card = document.createElement("article");
        card.className = "glass-panel skill-card";
        card.innerHTML = `
          <div class="skill-header">
            <div class="skill-title-wrap">
              <div class="skill-icon"><i class="${escapeHTML(skill.icon)}" aria-hidden="true"></i></div>
              <div>
                <h2 class="skill-name">${escapeHTML(skill.name)}</h2>
                <p class="skill-category">${escapeHTML(skill.category)}</p>
              </div>
            </div>
            <span class="badge">${clampedPct > 0 ? `${clampedPct}%` : escapeHTML(skill.level)}</span>
          </div>
          <div class="skill-progress-track" aria-label="${escapeHTML(skill.name)} proficiency indicator">
            <div class="skill-progress-fill" style="width: ${clampedPct}%"></div>
          </div>
          <div class="skill-editor-controls ${isEditing ? "visible" : ""}">
            <label class="form-label" for="skill-pct-${idx}">Proficiency (0 = unset): <strong>${clampedPct}%</strong></label>
            <input id="skill-pct-${idx}" class="form-control skill-pct-input" type="range" min="0" max="100" value="${clampedPct}" data-index="${idx}" />
            <label class="form-label" for="skill-lvl-${idx}">Label</label>
            <input id="skill-lvl-${idx}" class="form-control skill-lvl-input" type="text" value="${escapeHTML(skill.level)}" data-index="${idx}" />
            <button type="button" class="btn btn-sm btn-danger remove-skill-btn" data-index="${idx}">
              <i class="fa-solid fa-trash" aria-hidden="true"></i> Remove
            </button>
          </div>
        `;
        grid.appendChild(card);
      });

      grid.querySelectorAll(".skill-pct-input").forEach((input) => {
        input.addEventListener("input", (e) => {
          const i = Number(e.target.dataset.index);
          const val = Number(e.target.value);
          skills[i].percent = val;
          if (val > 0 && skills[i].level === "[Edit Level / %]") {
            skills[i].level = `${val}%`;
          }
          saveSkills();
          renderSkills();
        });
      });

      grid.querySelectorAll(".skill-lvl-input").forEach((input) => {
        input.addEventListener("change", (e) => {
          const i = Number(e.target.dataset.index);
          skills[i].level = e.target.value.trim() || "[Edit Level / %]";
          saveSkills();
          renderSkills();
        });
      });

      grid.querySelectorAll(".remove-skill-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const i = Number(e.currentTarget.dataset.index);
          skills.splice(i, 1);
          saveSkills();
          renderSkills();
        });
      });
    };

    if (toggleEditBtn) {
      toggleEditBtn.addEventListener("click", () => {
        isEditing = !isEditing;
        toggleEditBtn.innerHTML = isEditing
          ? '<i class="fa-solid fa-check" aria-hidden="true"></i> Done editing'
          : '<i class="fa-solid fa-pen-to-square" aria-hidden="true"></i> Edit proficiency';
        if (addSkillForm) {
          addSkillForm.style.display = isEditing ? "grid" : "none";
        }
        renderSkills();
      });
    }

    if (resetSkillsBtn) {
      resetSkillsBtn.addEventListener("click", () => {
        skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
        saveSkills();
        renderSkills();
      });
    }

    if (addSkillForm) {
      addSkillForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = document.getElementById("new-skill-name");
        const catInput = document.getElementById("new-skill-category");
        const pctInput = document.getElementById("new-skill-percent");
        const name = nameInput.value.trim();
        if (!name) return;

        const pct = Math.max(0, Math.min(100, Number(pctInput.value) || 0));
        skills.push({
          id: `skill-${Date.now()}`,
          name,
          category: catInput.value.trim() || "Custom Skill",
          icon: "fa-solid fa-microchip",
          percent: pct,
          level: pct > 0 ? `${pct}%` : "[Edit Level / %]"
        });
        saveSkills();
        addSkillForm.reset();
        renderSkills();
      });
    }

    renderSkills();
  }

  /* ------------------------------------------------------------------------
     11. Projects Page (Manual Add / Edit / Remove — No GitHub API)
     ------------------------------------------------------------------------ */
  function initProjectsPage() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const STORAGE_KEY = "suriya-portfolio-projects";
    const togglePanelBtn = document.getElementById("toggle-project-form");
    const resetProjectsBtn = document.getElementById("reset-projects-btn");
    const formPanel = document.getElementById("project-form-panel");
    const projectForm = document.getElementById("project-manager-form");
    const formHeading = document.getElementById("project-form-heading");
    const editIdInput = document.getElementById("edit-project-id");
    const cancelEditBtn = document.getElementById("cancel-project-edit");

    let projects = safeStorageGet(STORAGE_KEY, DEFAULT_PROJECTS);
    const saveProjects = () => safeStorageSet(STORAGE_KEY, projects);

    const resetFormUI = () => {
      if (!projectForm) return;
      projectForm.reset();
      editIdInput.value = "";
      if (formHeading) formHeading.textContent = "Add project";
    };

    const renderProjects = () => {
      grid.innerHTML = "";
      if (!projects.length) {
        grid.innerHTML = `
          <div class="glass-panel" style="grid-column: 1 / -1;">
            <p class="page-subtitle">No projects listed yet. Select <strong>Add project</strong> above to create your first entry.</p>
          </div>
        `;
        return;
      }

      projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "glass-panel interactive-card project-card";
        const tagsHTML = (project.tech || [])
          .map((t) => `<span class="tag">${escapeHTML(t)}</span>`)
          .join("");

        card.innerHTML = `
          <div class="card-media">
            <img src="${escapeHTML(project.image || "images/project1.png")}" alt="${escapeHTML(project.title)} screenshot" data-fallback-label="${escapeHTML(project.title)} Screenshot" loading="lazy" />
          </div>
          <div class="card-body">
            <h2 class="card-title">${escapeHTML(project.title)}</h2>
            <p class="card-text">${escapeHTML(project.description)}</p>
            <div class="tag-list">${tagsHTML}</div>
            <div class="card-actions">
              <a class="btn btn-sm btn-outline" href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer">
                <i class="fa-brands fa-github" aria-hidden="true"></i> GitHub
              </a>
              <a class="btn btn-sm btn-primary" href="${escapeHTML(project.demo)}" target="_blank" rel="noopener noreferrer">
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live demo
              </a>
              <button type="button" class="btn btn-sm btn-outline edit-project-btn" data-id="${escapeHTML(project.id)}">
                <i class="fa-solid fa-pen" aria-hidden="true"></i> Edit
              </button>
              <button type="button" class="btn btn-sm btn-danger delete-project-btn" data-id="${escapeHTML(project.id)}">
                <i class="fa-solid fa-trash" aria-hidden="true"></i> Remove
              </button>
            </div>
          </div>
        `;

        grid.appendChild(card);
        attachImageFallback(card.querySelector("img"));
      });

      grid.querySelectorAll(".edit-project-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = projects.find((p) => p.id === btn.dataset.id);
          if (!found || !projectForm) return;
          editIdInput.value = found.id;
          document.getElementById("proj-title").value = found.title;
          document.getElementById("proj-desc").value = found.description;
          document.getElementById("proj-image").value = found.image;
          document.getElementById("proj-tech").value = (found.tech || []).join(", ");
          document.getElementById("proj-github").value = found.github;
          document.getElementById("proj-demo").value = found.demo;
          if (formHeading) formHeading.textContent = "Edit project";
          formPanel.classList.add("open");
          formPanel.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
        });
      });

      grid.querySelectorAll(".delete-project-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          projects = projects.filter((p) => p.id !== btn.dataset.id);
          saveProjects();
          renderProjects();
        });
      });
    };

    if (togglePanelBtn && formPanel) {
      togglePanelBtn.addEventListener("click", () => {
        formPanel.classList.toggle("open");
      });
    }

    if (cancelEditBtn && formPanel) {
      cancelEditBtn.addEventListener("click", () => {
        resetFormUI();
        formPanel.classList.remove("open");
      });
    }

    if (resetProjectsBtn) {
      resetProjectsBtn.addEventListener("click", () => {
        projects = JSON.parse(JSON.stringify(DEFAULT_PROJECTS));
        saveProjects();
        resetFormUI();
        renderProjects();
      });
    }

    if (projectForm) {
      projectForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("proj-title").value.trim();
        const description = document.getElementById("proj-desc").value.trim();
        const image = document.getElementById("proj-image").value.trim() || "images/project1.png";
        const tech = document.getElementById("proj-tech").value
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
        const github = document.getElementById("proj-github").value.trim() || "#";
        const demo = document.getElementById("proj-demo").value.trim() || "#";

        if (!title || !description) return;

        const existingId = editIdInput.value;
        if (existingId) {
          projects = projects.map((p) =>
            p.id === existingId ? { ...p, title, description, image, tech, github, demo } : p
          );
        } else {
          projects.unshift({
            id: `proj-${Date.now()}`,
            title,
            description,
            image,
            tech: tech.length ? tech : ["Web"],
            github,
            demo
          });
        }

        saveProjects();
        resetFormUI();
        formPanel.classList.remove("open");
        renderProjects();
      });
    }

    renderProjects();
  }

  /* ------------------------------------------------------------------------
     12. Certifications Category Filter
     ------------------------------------------------------------------------ */
  function initCertificationFilters() {
    const tabs = document.querySelectorAll(".filter-tab[data-filter]");
    const cards = document.querySelectorAll(".cert-card[data-category]");
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.filter;
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");

        cards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter;
          card.style.display = matches ? "flex" : "none";
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     13. Contact Form Validation (Honest Frontend Validation Notice)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");
    const statusBox = document.getElementById("contact-status");

    const setFieldError = (input, errorId, message) => {
      const errorEl = document.getElementById(errorId);
      if (errorEl) errorEl.textContent = message;
      input.classList.toggle("is-invalid", Boolean(message));
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let isValid = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        setFieldError(nameInput, "error-name", "Enter your name (at least 2 characters).");
        isValid = false;
      } else {
        setFieldError(nameInput, "error-name", "");
      }

      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, "error-email", "Enter a valid email address (for example, name@domain.com).");
        isValid = false;
      } else {
        setFieldError(emailInput, "error-email", "");
      }

      if (subjectVal.length < 3) {
        setFieldError(subjectInput, "error-subject", "Enter a subject (at least 3 characters).");
        isValid = false;
      } else {
        setFieldError(subjectInput, "error-subject", "");
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, "error-message", "Write a message of at least 10 characters.");
        isValid = false;
      } else {
        setFieldError(messageInput, "error-message", "");
      }

      if (!isValid) {
        statusBox.className = "form-status error";
        statusBox.innerHTML =
          '<strong><i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i> Check highlighted fields:</strong> Fix the validation errors above and try again.';
        return;
      }

      statusBox.className = "form-status success";
      statusBox.innerHTML = `
        <strong><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Message validated:</strong>
        Thanks, <strong>${escapeHTML(nameVal)}</strong>. All fields passed browser validation.
        <br /><br />
        <em>Note:</em> This static portfolio does not send emails on its own. Connect a backend endpoint or a form service such as Formspree, Web3Forms, or EmailJS for live message delivery.
      `;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     14. Footer Year Helper
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPageLoader();
    initThemeToggle();
    initNavigation();
    initScrollControls();
    initImageFallbacks();
    initTypingEffect();
    initVisitorCounter();
    initSkillsPage();
    initProjectsPage();
    initCertificationFilters();
    initContactForm();
    initFooterYear();
  });
})();
