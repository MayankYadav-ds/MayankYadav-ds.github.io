// ── Swiss Editorial Technology Portfolio — Interactive Engine ──────────────────

/* ==========================================================================
   Configuration
   ========================================================================== */
const SITE_CONFIG = {
  name: "Mayank Yadav",
  role: "3rd Year B.Tech CSE (Data Science)",
  university: "Bennett University, India",
  github: "https://github.com/MayankYadav-ds",
  linkedin: "https://www.linkedin.com/in/mayank-yadav-ds06/",
  email: "", // e.g. "yourname@gmail.com" — left empty to avoid fake addresses
};

/* ==========================================================================
   Project Data — verified against actual repositories
   ========================================================================== */
const PROJECTS = [
  {
    id: "rag-agent",
    title: "Enterprise Multi-Document RAG Agent",
    shortTitle: "Enterprise RAG",
    file: "enterprise-rag-agent",
    status: "Hybrid RAG · Citations",
    isLive: false,
    category: "ai",
    categoryLabel: "AI & RAG",
    language: "Python · FastAPI · React",
    featured: true,
    image: "images/proj-rag-agent.jpg",
    imageAlt: "Document retrieval pipeline with citation highlights above a starry mountain lake",
    summary:
      "Grounded multi-document research assistant combining dense + BM25 hybrid retrieval, Qdrant indexing, optional cross-encoder reranking, and page-level citations.",
    details:
      "Built to keep answers traceable to real passages rather than confident guesses. Includes PDF ingestion, chunking, FastAPI backend, React frontend, document lifecycle management, and retrieval evaluation. Also includes a multi-tenant portfolio edition with hybrid search and offline regression tests.",
    tags: ["Python", "Qdrant", "Hybrid Search", "FastAPI", "React"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/enterprise-rag-agent", primary: true },
      { label: "Portfolio Edition", url: "https://github.com/MayankYadav-ds/enterprise-rag-agent-portfolio" },
    ],
  },
  {
    id: "resume-studio",
    title: "Resume Studio · Promptlytics",
    shortTitle: "Resume Studio",
    file: "ai-resume-feedback",
    status: "Live on GitHub Pages",
    isLive: true,
    category: "web",
    categoryLabel: "AI · Live Web App",
    language: "JavaScript · WebLLM",
    image: "images/proj-resume-studio.jpg",
    imageAlt: "Glowing dark-glass analytics dashboard floating over twilight mountain peaks under a starry sky",
    summary:
      "Privacy-first resume feedback and gap analysis app for placement prep. Runs right in the browser with local skill parsing, prompt lab export, and optional on-device SmolLM2.",
    details:
      "Deployed publicly on GitHub Pages with zero backend dependency required for local resume parsing, explicit negation detection, source evidence checking, and prompt export (v3 final). Optional private review via WebLLM (SmolLM2) or a user-supplied Gemini API key.",
    tags: ["JavaScript", "WebLLM", "NLP", "GitHub Pages"],
    links: [
      { label: "Live Website", url: "https://mayankyadav-ds.github.io/ai-resume-feedback/", live: true },
      { label: "Demo Reel", url: "https://drive.google.com/file/d/1zRkTnkG0hvn-pARYuM6G4TrsBZcFcgzH/view" },
      { label: "GitHub", url: "https://github.com/MayankYadav-ds/ai-resume-feedback" },
    ],
  },
  {
    id: "datagenome",
    title: "DataGenome",
    shortTitle: "DataGenome",
    file: "datagenome-v0.7.0",
    status: "v0.7.0 · Self-Host Ready",
    isLive: false,
    category: "ml",
    categoryLabel: "ML & Data",
    language: "Python · Docker",
    image: "images/proj-datagenome.jpg",
    imageAlt: "Bioluminescent crystalline DNA double helix of data nodes hovering over a starry aurora alpine lake",
    summary:
      "Debug the data, not just the model. Local CSV profiler and reproducible ML diagnostics platform uncovering properties that explain model failures.",
    details:
      "Version 0.7.0 adds tested Linux amd64 Docker Compose deployment, validated production settings, session hardening, offline backup/restore, and interrupted-job recovery while keeping local data private.",
    tags: ["Python", "Data Profiling", "Docker", "Diagnostics"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/DataGenome", primary: true },
    ],
  },
  {
    id: "water-leak",
    title: "Smart Water Leakage Detection",
    shortTitle: "Water Leak IoT",
    file: "water-leakage-iot",
    status: "ESP32 · Anomaly ML",
    isLive: false,
    category: "mlops",
    categoryLabel: "MLOps & IoT",
    language: "Python · Arduino C++",
    image: "images/proj-water-leak.jpg",
    imageAlt: "Luminous cyan crystalline water-sensor conduit emitting glowing ripples in a midnight forest stream",
    summary:
      "ESP32 prototype with anomaly detection ML model. Python package for sensor data analysis and real-time leakage alerts.",
    tags: ["Python", "Arduino", "IoT", "Anomaly Detection"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/Water-Leakage-Detection-IoT", primary: true },
    ],
  },
  {
    id: "food-waste",
    title: "Hostel Mess Food Waste Prediction",
    shortTitle: "Food Waste",
    file: "MP146-Hostel-Mess-Food-Waste-Prediction",
    status: "MAE 9.28 kg → 4.91 kg",
    isLive: false,
    category: "mlops",
    categoryLabel: "MLOps",
    language: "Python · MLOps",
    image: "images/food-waste-results.svg",
    imageAlt: "Meal demand vs predicted waste chart with actual vs predicted trend lines",
    summary:
      "Chronological evaluation MAE improved from 9.28 kg to 4.91 kg using time-based evaluation and MLOps workflow with experiment tracking.",
    details:
      "Model monitoring over 146 meals served. MAE dropped from 9.28 kg to 4.91 kg. Do not describe as 47% reduction in actual food waste.",
    tags: ["Python", "MLOps", "Time-Series", "Experiment Tracking"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/MP146-Hostel-Mess-Food-Waste-Prediction", primary: true },
    ],
  },
  {
    id: "automata",
    title: "Automata NFA → DFA Simulator",
    shortTitle: "Automata Simulator",
    file: "automata-simulator",
    status: "Interactive prototype",
    isLive: false,
    category: "web",
    categoryLabel: "Web & UI",
    language: "HTML · CSS · JavaScript",
    image: "images/project-automata-artwork.svg",
    imageAlt: "State node diagram with directed transitions showing NFA to DFA conversion",
    summary:
      "Interactive NFA to DFA conversion visualizer with epsilon closures, transition tables and word tracing over finite automata.",
    details:
      "Built as a standalone web application with interactive state diagram. Supports epsilon closure computation, subset construction, and step-by-step word tracing. Validated against 12 test cases including dead-state handling.",
    tags: ["HTML", "CSS", "JavaScript", "Finite Automata"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/Automata-NFA-to-DFA-Simulation", primary: true },
    ],
  },
  {
    id: "mental",
    title: "Mental Wellness UI",
    shortTitle: "Mental Wellness",
    file: "mental-health-ui",
    status: "UI prototype",
    isLive: false,
    category: "ml-wellness",
    categoryLabel: "ML & Wellness",
    language: "TypeScript · Figma",
    image: "images/project-mental-health-artwork.svg",
    imageAlt: "Soothing violet and teal mood tracking dashboard with emotional health indicators",
    summary:
      "Soothing digital mental wellness dashboard with mood tracking, guided breathing rhythms, journaling and an empathetic AI companion prototype.",
    details:
      "Figma-designed interactive UI prototype. Features mood tracking, guided breathing exercises, journaling entries, and an AI companion that provides reflective prompts. Not a medical device or treatment tool.",
    tags: ["TypeScript", "Figma", "Wellness", "AI Companion"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/Interactive-Mental-Health-UI", primary: true },
      { label: "Figma Design", url: "https://www.figma.com/design/nD8uYRvV0u3XgIA43fSpXy/Interactive-Mental-Health-UI" },
    ],
  },
];

/* ==========================================================================
   Init functions
   ========================================================================== */

/* --- Sky Canvas (background) --- */
function initSkyCanvas(canvasId, opts = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const defaults = {
    starCount: 95,
    fireflyCount: 28,
    skyDepth: 0.65,
    interactive: true,
    ...opts,
  };

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  const dpr = window.devicePixelRatio || 1;
  canvas.width *= dpr;
  canvas.height *= dpr;
  ctx.scale(dpr, dpr);

  let stars = [];
  let fireflies = [];
  let animId = null;

  function createStars() {
    const count = Math.max(1, defaults.starCount);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.5 + 0.3,
      });
    }
  }

  function createFireflies() {
    const count = Math.max(1, defaults.fireflyCount);
    for (let i = 0; i < count; i++) {
      fireflies.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        alpha: 0,
        targetAlpha: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 0.02 + 0.01,
      });
    }
  }

  function draw() {
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw stars
    ctx.fillStyle = "#fff";
    stars.forEach((s) => {
      ctx.globalAlpha = s.opacity;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw fireflies
    ctx.fillStyle = "#00d4aa";
    fireflies.forEach((f) => {
      f.alpha += (f.targetAlpha - f.alpha) * 0.05;
      f.y -= f.speed;
      if (f.alpha > 0.99 || f.y < 0) {
        f.y = canvas.height + 10;
        f.alpha = 0;
      }
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    animId = requestAnimationFrame(draw);
  }

  createStars();
  createFireflies();
  draw();

  // Resize handling
  window.addEventListener("resize", () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    canvas.width *= dpr;
    canvas.height *= dpr;
    ctx.scale(dpr, dpr);
    createStars();
    createFireflies();
  });

  // Interactive pointer
  if (defaults.interactive) {
    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      stars.forEach((s) => {
        const dx = s.x - x;
        const dy = s.y - y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) s.radius = 3;
      });
    });
  }

  return canvas;
}

/* --- Reveal Observer --- */
function initRevealObserver() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length === 0) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  reveals.forEach((el) => obs.observe(el));
}

/* --- Navbar toggle --- */
function initNavToggle() {
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (!navToggle || !navLinks) return;

  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    if (header) header.classList.toggle("menu-open", open);
  });

  // Close on link click
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      if (header) header.classList.remove("menu-open");
    })
  );
}

/* --- Project Modal --- */
function initProjectModal() {
  const projectModal = document.getElementById("project-modal");
  if (!projectModal) return;

  // Close on overlay click
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeModal(projectModal.id);
  });

  // Close on ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal("project-modal");
  });
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  if (!modal) return;

  // Media
  const mediaEl = document.getElementById("pm-media");
  if (mediaEl) {
    mediaEl.innerHTML = `<img src="${project.image}" alt="${project.imageAlt}" />`;
  }

  // Details
  const titleEl = document.getElementById("pm-title");
  if (titleEl) titleEl.textContent = project.title;

  const descEl = document.getElementById("pm-desc");
  if (descEl) descEl.textContent = project.summary;

  const extraEl = document.getElementById("pm-extra");
  if (extraEl) {
    extraEl.innerHTML = `
      <div class="tag-row" style="margin-bottom: 12px;">
        ${project.tags.map((t) => `<span class="tag">${t}</span>`).join(" ")}
      </div>
      <div class="action-group" style="margin-top: 12px;">
        <a class="btn btn-secondary" href="${project.links[0]?.url}" target="_blank" rel="noreferrer">
          ${project.links[0]?.label}
        </a>
        ${project.links.length > 1
          ? `<a class="btn btn-ghost" href="${project.links[1]?.url}" target="_blank" rel="noreferrer">
              ${project.links[1]?.label}
            </a>`
          : ""}
      </div>
    `;
  }

  // Tags
  const tagsEl = document.getElementById("pm-tags");
  if (tagsEl) {
    tagsEl.innerHTML = project.tags.map((t) => `<span class="tag">${t}</span>`).join(" ");
  }

  // Actions
  const actionsEl = document.getElementById("pm-actions");
  if (actionsEl) {
    actionsEl.innerHTML = project.links
      .map(
        (l) =>
          `<a class="btn ${l.primary ? "btn-primary" : "btn-ghost"} ${
            l.external ? 'target="_blank" rel="noreferrer"' : ""
          }" href="${l.url}" ${
            l.external ? 'target="_blank" rel="noreferrer"' : ""
          }>${l.label} ${l.external ? "↗" : ""}</a>`
      )
      .join("");
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* --- Contact Modal --- */
function initContactModal() {
  const contactModal = document.getElementById("contact-modal");
  const emailBanner = document.getElementById("email-banner");
  const emailDisplay = document.getElementById("email-display");
  const gmailCardLabel = document.getElementById("gmail-card-label");
  const sendEmailBtn = document.getElementById("send-email-btn");

  if (!contactModal) return;

  // Configure email banner
  if (SITE_CONFIG.email) {
    emailDisplay.textContent = SITE_CONFIG.email;
    gmailCardLabel.textContent = SITE_CONFIG.email;
    emailBanner.hidden = false;
  } else {
    const btn = document.getElementById("copy-email-btn");
    if (btn) {
      btn.textContent = "Copy Draft & Open LinkedIn →";
    }
  }

  // Open modal
  document.querySelectorAll("[data-open-contact]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.tagName === "A") e.preventDefault();
      contactModal.classList.add("open");
      contactModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  // Close on overlay click
  contactModal.addEventListener("click", (e) => {
    if (e.target === contactModal) closeModal("contact-modal");
  });

  // Close on ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal("contact-modal");
  });

  // Copy email
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      if (!SITE_CONFIG.email) return;
      try {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        showToast("Gmail address copied");
      } catch {
        showToast(SITE_CONFIG.email);
      }
    });
  }

  // Contact form
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const subject = document.getElementById("msg-subject").value.trim();
      const body = document.getElementById("msg-body").value.trim();

      if (SITE_CONFIG.email) {
        window.location.href = `mailto:${encodeURIComponent(
          SITE_CONFIG.email
        )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          body
        )}`;
        showToast("Opening your mail client...");
      } else {
        try {
          await navigator.clipboard.writeText(`${subject}\n\n${body}`);
          showToast("Message copied — opening LinkedIn");
        } catch {
          showToast("Opening LinkedIn profile");
        }
        window.open(SITE_CONFIG.linkedin, "_blank", "noopener,noreferrer");
      }
    });
  }
}

/* --- Scroll progress --- */
function initScrollProgress() {
  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;

  const docHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const go = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const percent = Math.min((scrollTop / docHeight) * 100, 100);
    progressBar.style.width = percent + "%";
  };
  window.addEventListener("scroll", go, { passive: true });
}

/* --- Toast --- */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

/* --- FAQ --- */
const FAQS = [
  { cat: "roles", q: "Who is Mayank?", a: "Mayank Yadav is a 3rd-year CSE (Data Science) student at Bennett University, building grounded AI/ML systems and seeking internships." },
  { cat: "projects", q: "What projects has he built?", a: "Mayank has built 10+ projects including Enterprise RAG Agent, DataGenome, RetainIQ, and hostel mess food waste prediction. See the Projects section for details." },
  { cat: "stack", q: "What technologies does he work with?", a: "Python, SQL, C++, JavaScript, Machine Learning, Deep Learning, NLP, RAG systems, MLOps, FastAPI, Docker, Qdrant, React." },
  { cat: "internships", q: "What type of internship is he looking for?", a: "Mayank is looking for Data Science, Machine Learning, and AI internships for the 2026–2028 placement cycle, focusing on grounded AI systems and reliable ML pipelines." },
];

function renderFaqs() {
  const faqList = document.getElementById("faq-list");
  if (!faqList) return;

  let html = "";
  FAQS.forEach((f) => {
    html += `
      <div class="faq-item" data-faq-cat="${f.cat}">
        <div class="faq-question" tabindex="0" role="button" aria-controls="faq-${f.cat}" aria-expanded="false">
          <span>${f.q}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/><path d="M15 6l6 6-6 6"/></svg>
        </div>
        <div class="faq-answer" id="faq-${f.cat}" hidden>
          <p>${f.a}</p>
        </div>
      </div>
    `;
  });
  faqList.innerHTML = html;

  // Add click/toggle handlers
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-faq-cat");
      const answer = document.getElementById(`faq-${cat}`);
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isOpen));
      answer.hidden = isOpen;
    });
  });
}

renderFaqs();

/* --- Initialise all --- */
document.addEventListener("DOMContentLoaded", () => {
  initSkyCanvas("hero-sky-canvas", { starCount: 80, fireflyCount: 20, skyDepth: 0.65, interactive: true });
  initSkyCanvas("banner-sky-canvas", { starCount: 50, fireflyCount: 14, skyDepth: 0.72, interactive: true });
  initRevealObserver();
  initNavToggle();
  initProjectModal();
  initContactModal();
  initScrollProgress();
});