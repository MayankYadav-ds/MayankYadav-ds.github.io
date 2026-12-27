/* ==========================================================================
   Mayank Yadav Portfolio — Interactive Engine & Living Starry Sky Canvas
   ========================================================================== */

// Single source of truth: drop your exact Gmail address into `email` below
// to activate one-click mailto + copy-to-clipboard Gmail everywhere.
const SITE_CONFIG = {
  name: "Mayank Yadav",
  role: "3rd Year B.Tech CSE (Data Science)",
  university: "Bennett University, India",
  github: "https://github.com/MayankYadav-ds",
  linkedin: "https://www.linkedin.com/in/mayank-yadav-ds06/",
  email: "", // e.g. "yourname@gmail.com"
};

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
    imageAlt: "Floating translucent research documents connected by cyan and amber constellation lines above a starry mountain lake",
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
      "IoT and ML prototype monitoring water flow and pressure behavior using an ESP32 sketch plus a Python anomaly detection service backed by SQLite alerts.",
    details:
      "Combines embedded hardware threshold sensing (`main.ino`) with a modular Python service (`LeakDetectionService`) that bootstraps models, simulates normal and leak scenarios, and logs alert history locally.",
    tags: ["Python", "ESP32", "IoT", "SQLite"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/Water-Leakage-Detection-IoT", primary: true },
    ],
  },
  {
    id: "crop-yield",
    title: "Crop Yield Time-Series Study",
    shortTitle: "Crop Yield ML",
    file: "crop-yield-forecasting",
    status: "0.5294 Val RMSE",
    isLive: false,
    category: "ml",
    categoryLabel: "ML & Data",
    language: "Python · XGBoost",
    image: "images/expanded_actual_predicted.png",
    imageClass: "light-plot",
    secondaryImage: "images/crop_comparison.png",
    secondaryCaption: "Companion research figure: weighted crop production-to-area ratios (2005–2014)",
    imageAlt: "Validation-selected XGBoost crop yield forecast comparing actual values and one-step test predictions",
    summary:
      "Agricultural time-series research (CSET 369) with executed notebook, 7-page report, and 16-slide deck. Validation-selected XGBoost reached 0.5294 RMSE (test: 0.5617).",
    details:
      "Includes 39 notebook cells with zero errors, 29 real plots, reproducibility audits, Hinglish viva answers, and a full academic submission report.",
    tags: ["Python", "XGBoost", "Time Series", "Research"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/Crop-Yield-Time-Series", primary: true },
    ],
  },
  {
    id: "food-waste",
    title: "Hostel Mess Food Waste MLOps",
    shortTitle: "Food Waste MLOps",
    file: "mp146-food-waste",
    status: "-47% MAE · FastAPI",
    isLive: false,
    category: "mlops",
    categoryLabel: "MLOps & IoT",
    language: "Python · FastAPI",
    image: "images/food-waste-results.svg",
    imageAlt: "Chart showing recorded MAE improving from 9.28 kg in v1 to 4.91 kg in v2, a 47 percent reduction",
    summary:
      "End-to-end MLOps pipeline with drift monitoring, chronological retraining, and a FastAPI prediction service. Reported v2 MAE improved from 9.28 kg to 4.91 kg.",
    details:
      "Built for SCSE3040 (MP146, Bennett University). Includes the full formatted academic project report and recorded chronological check-window evaluation (course dataset not redistributed).",
    tags: ["Python", "FastAPI", "MLOps", "Drift Monitoring"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/MP146-Hostel-Mess-Food-Waste-Prediction", primary: true },
    ],
  },
  {
    id: "automata",
    title: "Automata NFA → DFA Simulator",
    shortTitle: "Automata Simulator",
    file: "automata-simulator",
    status: "Offline Web App",
    isLive: false,
    category: "web",
    categoryLabel: "Web & UI",
    language: "HTML · JavaScript",
    image: "images/project-automata-artwork.svg",
    imageClass: "dark-frame",
    imageAlt: "Futuristic NFA to DFA automata visualization with glowing state nodes, transition arrows, and subset construction on a midnight navy background",
    summary:
      "Interactive Theory of Computation simulator visualizing ε-closures, subset construction, transition tables, and live word tracing right in the browser.",
    details:
      "Standalone zero-server build with automated tests, editable states and transitions, language equivalence checks, and SVG export for both NFA and DFA graphs.",
    tags: ["HTML", "JavaScript", "Automata", "Visualization"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/Automata-NFA-to-DFA-Simulation", primary: true },
    ],
  },
  {
    id: "mental-health",
    title: "Interactive Mental Health UI",
    shortTitle: "Mental Wellness UI",
    file: "mental-health-ui",
    status: "TypeScript · Figma",
    isLive: false,
    category: "web",
    categoryLabel: "Web & UI",
    language: "TypeScript · React",
    image: "images/project-mental-health-artwork.svg",
    imageClass: "balanced",
    imageAlt: "Premium digital mental wellness dashboard with violet and teal mood tracking, emotional health indicators, and wellness analytics on a midnight navy background",
    summary:
      "A soothing wellness interface exploring mood tracking, guided breathing rhythms, journaling, and an empathetic AI companion prototype.",
    details:
      "Designed with soft motion and visual calm, accompanied by its original interactive Figma design file so reviewers can inspect both flows and implementation.",
    tags: ["TypeScript", "Interactive UI", "Figma", "Wellness"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/Interactive-Mental-Health-UI", primary: true },
      { label: "Figma Design", url: "https://www.figma.com/design/nD8uYRvV0u3XgIA43fSpXy/Interactive-Mental-Health-UI" },
    ],
  },
  {
    id: "retainiq",
    title: "RetainIQ",
    shortTitle: "RetainIQ",
    file: "retain-iq",
    status: "v0.4.0 · Churn ML",
    isLive: false,
    category: "ml",
    categoryLabel: "ML & Data",
    language: "Python · FastAPI · React",
    svgArt: "retainiq",
    summary:
      "Local-first customer retention intelligence platform adding a protected churn benchmark, calibrated local inference, Model Lab, and Prediction simulator.",
    details:
      "Separates source code and aggregate evidence from local customer records and trained artifacts. Clean Windows setup with Python 3.11 FastAPI backend and React frontend.",
    tags: ["Python", "Calibration", "Churn ML", "Model Lab"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/RetainIQ", primary: true },
    ],
  },
  {
    id: "plant-disease",
    title: "Multi-Crop Disease Detection",
    shortTitle: "Plant Vision CV",
    file: "multi-crop-mobilenetv3",
    status: "MobileNetV3 · CV",
    isLive: false,
    category: "ai",
    categoryLabel: "AI & Vision",
    language: "PyTorch · Notebook",
    svgArt: "plant",
    summary:
      "Deep learning pipeline using MobileNetV3 on PlantSeg imagery for multi-crop disease classification, severity estimation, and offline PyTorch/ONNX inference.",
    details:
      "Full Google Colab workflow downloading PlantSeg v6 from Zenodo, tracking training curves, exporting `plant_model.pt` plus metadata JSON, and supporting offline single-leaf prediction.",
    tags: ["PyTorch", "MobileNetV3", "Computer Vision", "ONNX"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/MayankYadav-ds/Multi-crop-diseases_detection", primary: true },
    ],
  },
];

// Cohesive custom midnight-sky SVG artworks for RetainIQ & Plant Disease
function getInlineSvgArt(kind) {
  if (kind === "retainiq") {
    return `
      <div class="card-visual-art" style="background:radial-gradient(ellipse at 70% 35%, #162b54, #070d1f 72%);">
        <svg viewBox="0 0 640 360" aria-hidden="true">
          <defs>
            <linearGradient id="rqWave1" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.1"/>
              <stop offset="55%" stop-color="#2dd4bf" stop-opacity="0.8"/>
              <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.95"/>
            </linearGradient>
            <linearGradient id="rqWave2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#818cf8" stop-opacity="0.65"/>
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.15"/>
            </linearGradient>
          </defs>
          <g fill="#fff" opacity="0.55">
            <circle cx="92" cy="54" r="1.4"/><circle cx="178" cy="36" r="1"/><circle cx="290" cy="68" r="1.7"/>
            <circle cx="420" cy="40" r="1.2"/><circle cx="520" cy="76" r="1.6"/><circle cx="585" cy="42" r="1"/>
          </g>
          <path d="M0 290 Q140 245 270 265 T640 225 L640 360 L0 360 Z" fill="#091229"/>
          <path d="M0 315 Q180 278 360 302 T640 272 L640 360 L0 360 Z" fill="#050a18"/>
          <path d="M40 258 C140 240, 210 185, 310 175 C420 165, 495 110, 600 84" fill="none" stroke="url(#rqWave1)" stroke-width="5" stroke-linecap="round"/>
          <path d="M40 274 C150 255, 225 215, 330 202 C430 190, 505 150, 600 132" fill="none" stroke="url(#rqWave2)" stroke-width="3" stroke-linecap="round"/>
          <circle cx="310" cy="175" r="7" fill="#2dd4bf"/>
          <circle cx="310" cy="175" r="18" fill="#2dd4bf" opacity="0.16"/>
          <circle cx="465" cy="126" r="6" fill="#38bdf8"/>
          <circle cx="600" cy="84" r="8" fill="#fbbf24"/>
          <circle cx="600" cy="84" r="22" fill="#fbbf24" opacity="0.18"/>
        </svg>
      </div>`;
  }
  return `
    <div class="card-visual-art" style="background:radial-gradient(ellipse at 50% 45%, #11322e, #060d1c 74%);">
      <svg viewBox="0 0 640 360" aria-hidden="true">
        <defs>
          <linearGradient id="plLeaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#34d399"/>
            <stop offset="100%" stop-color="#0f766e"/>
          </linearGradient>
        </defs>
        <g fill="#fff" opacity="0.45">
          <circle cx="110" cy="60" r="1.4"/><circle cx="240" cy="40" r="1.1"/><circle cx="495" cy="52" r="1.6"/>
          <circle cx="560" cy="96" r="1.2"/><circle cx="80" cy="150" r="1"/>
        </g>
        <circle cx="320" cy="180" r="118" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="5 6" opacity="0.45"/>
        <circle cx="320" cy="180" r="90" fill="none" stroke="#2dd4bf" stroke-width="1.5" opacity="0.5"/>
        <circle cx="320" cy="180" r="62" fill="#10b981" opacity="0.09"/>
        <path d="M320 96 C380 124, 396 200, 320 264 C244 200, 260 124, 320 96 Z" fill="url(#plLeaf)" opacity="0.92"/>
        <path d="M320 112 L320 258 M320 156 L354 138 M320 184 L286 164 M320 212 L352 192" stroke="#d1fae5" stroke-width="2" stroke-linecap="round" opacity="0.72"/>
        <circle cx="354" cy="138" r="3.5" fill="#fbbf24"/>
        <circle cx="286" cy="164" r="3.5" fill="#38bdf8"/>
      </svg>
    </div>`;
}

const SHOWCASE_IDS = ["rag-agent", "resume-studio", "datagenome", "water-leak"];

const SHOWCASE_ICONS = {
  "rag-agent": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="11" cy="15" r="2.5"/><path d="M13 17l2 2"/></svg>`,
  "resume-studio": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6M7 17h4"/></svg>`,
  datagenome: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19h16M7 16V9M12 16V5M17 16v-4"/></svg>`,
  "water-leak": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
};

const CODE_SNIPPETS = {
  py: {
    filename: "mayank_profile.py",
    raw: `mayank = {
  "name": "Mayank Yadav",
  "degree": "B.Tech CSE (Data Science), Year 3",
  "university": "Bennett University, India",
  "focus": ["RAG Systems", "ML Pipelines", "MLOps", "DSA"],
  "goal": "Data Science & AI Engineering Internships",
  "github": "https://github.com/MayankYadav-ds",
  "linkedin": "https://www.linkedin.com/in/mayank-yadav-ds06/",
}`,
    html: `<span class="key">mayank</span> = {
  <span class="str">"name"</span>: <span class="str">"Mayank Yadav"</span>,
  <span class="str">"degree"</span>: <span class="str">"B.Tech CSE (Data Science), Year 3"</span>,
  <span class="str">"university"</span>: <span class="str">"Bennett University, India"</span>,
  <span class="str">"focus"</span>: [<span class="str">"RAG Systems"</span>, <span class="str">"ML Pipelines"</span>, <span class="str">"MLOps"</span>, <span class="str">"DSA"</span>],
  <span class="str">"goal"</span>: <span class="str">"Data Science &amp; AI Engineering Internships"</span>,
  <span class="str">"github"</span>: <span class="str">"https://github.com/MayankYadav-ds"</span>,
  <span class="str">"linkedin"</span>: <span class="str">"https://www.linkedin.com/in/mayank-yadav-ds06/"</span>,
}`,
  },
  ts: {
    filename: "goals.ts",
    raw: `export const roadmap = {
  now: "Building citation-verified RAG & MLOps projects",
  daily: "C++ DSA & LeetCode problem solving",
  seeking: "2026–2027 Data Science / ML Internships",
  liveDemo: "https://mayankyadav-ds.github.io/ai-resume-feedback/",
  repos: 14,
} as const;`,
    html: `<span class="kw">export const</span> <span class="key">roadmap</span> = {
  <span class="key">now</span>: <span class="str">"Building citation-verified RAG &amp; MLOps projects"</span>,
  <span class="key">daily</span>: <span class="str">"C++ DSA &amp; LeetCode problem solving"</span>,
  <span class="key">seeking</span>: <span class="str">"2026–2027 Data Science / ML Internships"</span>,
  <span class="key">liveDemo</span>: <span class="str">"https://mayankyadav-ds.github.io/ai-resume-feedback/"</span>,
  <span class="key">repos</span>: <span class="num">14</span>,
} <span class="kw">as const</span>;`,
  },
  sh: {
    filename: "stack.sh",
    raw: `# Explore Mayank's engineering toolkit
languages="Python  C++  SQL  JavaScript  R"
ml_data="NumPy  Pandas  Scikit-learn  PyTorch  XGBoost"
ai_mlops="Qdrant  Hybrid RAG  FastAPI  MLflow  Docker"
web_db="React  Node.js  MySQL  MongoDB  GitHub Pages"`,
    html: `<span class="cmt"># Explore Mayank's engineering toolkit</span>
<span class="key">languages</span>=<span class="str">"Python  C++  SQL  JavaScript  R"</span>
<span class="key">ml_data</span>=<span class="str">"NumPy  Pandas  Scikit-learn  PyTorch  XGBoost"</span>
<span class="key">ai_mlops</span>=<span class="str">"Qdrant  Hybrid RAG  FastAPI  MLflow  Docker"</span>
<span class="key">web_db</span>=<span class="str">"React  Node.js  MySQL  MongoDB  GitHub Pages"</span>`,
  },
};

const FAQS = [
  {
    cat: "roles",
    q: "What internship roles are you looking for?",
    a: "I’m actively seeking Data Science, Machine Learning, Applied AI, and Analytics internship opportunities where I can build reliable models, retrieval systems, and data pipelines with a strong engineering team.",
  },
  {
    cat: "projects",
    q: "Which project can I try live right in my browser?",
    a: "Open Resume Studio · Promptlytics (https://mayankyadav-ds.github.io/ai-resume-feedback/) — it runs completely client-side on GitHub Pages with resume parsing, gap analysis, prompt export, and optional on-device SmolLM2 review.",
  },
  {
    cat: "projects",
    q: "Are your reported metrics honest and reproducible?",
    a: "Yes. Every repository documents its exact evaluation scope and limits — for example, Crop Yield Forecasting reports validation RMSE 0.5294 and test RMSE 0.5617, and MP146 Hostel Mess notes that the course dataset is not included for independent reproduction.",
  },
  {
    cat: "stack",
    q: "What technologies do you work with most?",
    a: "Python, C++ (for DSA & competitive programming), SQL, Scikit-learn, XGBoost, PyTorch, FastAPI, Qdrant hybrid retrieval, MLflow, Docker, React, and GitHub Pages.",
  },
  {
    cat: "roles",
    q: "What is the best way to reach you?",
    a: "Message me on LinkedIn (linkedin.com/in/mayank-yadav-ds06) for the fastest reply, browse my repositories on GitHub, or open the Contact / Gmail dialog right on this page.",
  },
];

/* ==========================================================================
   Toast helper
   ========================================================================== */
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ==========================================================================
   Living Starry Sky, Fireflies, Meteors & Lake Reflection Canvas Engine
   ========================================================================== */
function initSkyCanvas(canvasId, opts = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");

  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let pointer = { x: -9999, y: -9999, active: false };

  const starCount = opts.starCount ?? 86;
  const fireflyCount = opts.fireflyCount ?? 26;
  const stars = [];
  const fireflies = [];
  const meteors = [];
  let lastMeteor = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    stars.length = 0;
    fireflies.length = 0;
    for (let i = 0; i < starCount; i++) {
      const isCross = Math.random() < 0.22;
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h * (opts.skyDepth ?? 0.68),
        r: isCross ? 2.2 + Math.random() * 2.1 : 0.7 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.02,
        cross: isCross,
        hue: Math.random() < 0.16 ? "#fde68a" : Math.random() < 0.3 ? "#bae6fd" : "#f8fafc",
      });
    }
    for (let i = 0; i < fireflyCount; i++) {
      fireflies.push({
        x: Math.random() * w,
        y: h * (0.58 + Math.random() * 0.38),
        vx: (Math.random() - 0.5) * 0.26,
        vy: -0.08 - Math.random() * 0.22,
        r: 1.3 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() < 0.68,
      });
    }
  }

  function drawCrossStar(x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = size * 3;
    ctx.beginPath();
    ctx.moveTo(x, y - size * 1.7);
    ctx.lineTo(x + size * 0.36, y - size * 0.36);
    ctx.lineTo(x + size * 1.7, y);
    ctx.lineTo(x + size * 0.36, y + size * 0.36);
    ctx.lineTo(x, y + size * 1.7);
    ctx.lineTo(x - size * 0.36, y + size * 0.36);
    ctx.lineTo(x - size * 1.7, y);
    ctx.lineTo(x - size * 0.36, y - size * 0.36);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnMeteor(now) {
    if (now - lastMeteor < 4200 + Math.random() * 4800) return;
    lastMeteor = now;
    meteors.push({
      x: Math.random() * w * 0.72 + w * 0.1,
      y: Math.random() * h * 0.26,
      vx: 5.2 + Math.random() * 3.2,
      vy: 2.3 + Math.random() * 1.6,
      len: 75 + Math.random() * 55,
      life: 0,
      maxLife: 48 + Math.random() * 22,
    });
  }

  function render(now) {
    ctx.clearRect(0, 0, w, h);

    // Subtle cursor-linked constellation filaments in the sky
    if (pointer.active) {
      const nearby = stars.filter((s) => Math.hypot(s.x - pointer.x, s.y - pointer.y) < 135);
      ctx.save();
      ctx.lineWidth = 0.8;
      for (let i = 0; i < nearby.length; i++) {
        for (let j = i + 1; j < nearby.length; j++) {
          const d = Math.hypot(nearby[i].x - nearby[j].x, nearby[i].y - nearby[j].y);
          if (d < 105) {
            ctx.strokeStyle = `rgba(125, 211, 252, ${(1 - d / 105) * 0.28})`;
            ctx.beginPath();
            ctx.moveTo(nearby[i].x, nearby[i].y);
            ctx.lineTo(nearby[j].x, nearby[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // Stars
    for (const s of stars) {
      s.phase += reduced ? 0 : s.speed;
      const alpha = 0.35 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.65;
      if (s.cross) {
        drawCrossStar(s.x, s.y, s.r, s.hue, alpha);
      } else {
        ctx.save();
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Shooting stars
    if (!reduced) {
      spawnMeteor(now);
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;
        const p = m.life / m.maxLife;
        const alpha = p < 0.2 ? p / 0.2 : (1 - p) / 0.8;
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.len, m.y - m.len * (m.vy / m.vx));
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.92})`);
        grad.addColorStop(0.35, `rgba(125, 211, 252, ${alpha * 0.5})`);
        grad.addColorStop(1, "rgba(125, 211, 252, 0)");
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.len, m.y - m.len * (m.vy / m.vx));
        ctx.stroke();
        ctx.restore();
        if (m.life >= m.maxLife) meteors.splice(i, 1);
      }
    }

    // Floating warm amber & cyan fireflies near trees and lake
    for (const f of fireflies) {
      if (!reduced) {
        f.x += f.vx + Math.sin(f.phase * 0.7) * 0.14;
        f.y += f.vy;
        f.phase += 0.028;
        if (f.y < h * 0.48) {
          f.y = h * (0.86 + Math.random() * 0.14);
          f.x = Math.random() * w;
        }
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;
      }
      const glow = 0.28 + (Math.sin(f.phase) * 0.5 + 0.5) * 0.72;
      const color = f.warm ? "251, 191, 36" : "56, 189, 248";
      ctx.save();
      const rg = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 5.2);
      rg.addColorStop(0, `rgba(${color}, ${glow * 0.92})`);
      rg.addColorStop(0.4, `rgba(${color}, ${glow * 0.25})`);
      rg.addColorStop(1, `rgba(${color}, 0)`);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (!reduced) requestAnimationFrame(render);
  }

  resize();
  seed();
  requestAnimationFrame(render);

  window.addEventListener("resize", () => {
    resize();
    seed();
  }, { passive: true });

  const parent = canvas.parentElement;
  if (parent && opts.interactive) {
    parent.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });
    parent.addEventListener("pointerleave", () => {
      pointer.active = false;
    }, { passive: true });
  }
}

/* ==========================================================================
   Hero Parallax & Sticky Header & Scroll Progress
   ========================================================================== */
const header = document.getElementById("site-header");
const progressBar = document.getElementById("scroll-progress");
const heroBg = document.getElementById("hero-bg");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    header.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      header.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );
}

let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  header.classList.toggle("scrolled", y > 24);
  if (heroBg && y < 1100) {
    heroBg.style.setProperty("--hero-parallax", `${(y * 0.16).toFixed(1)}px`);
  }
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });
onScroll();

/* ==========================================================================
   Interactive Hero Explorer Composer
   ========================================================================== */
const composerForm = document.getElementById("composer-form");
const composerInput = document.getElementById("composer-input");
const composerResponse = document.getElementById("composer-response");
const composerTag = document.getElementById("composer-response-tag");
const composerText = document.getElementById("composer-response-text");
const composerActions = document.getElementById("composer-response-actions");

const PROMPT_ANSWERS = {
  projects: {
    tag: "● FEATURED PROJECTS",
    text: "Mayank has 14 public repositories — highlights include the Enterprise Multi-Document RAG Agent (Qdrant hybrid search + page citations), live Resume Studio · Promptlytics web app, DataGenome (v0.7.0 data profiler), and Smart Water Leakage IoT.",
    actions: [
      { label: "Jump to projects ↓", href: "#projects", white: true },
      { label: "Open Resume Studio ↗", href: "https://mayankyadav-ds.github.io/ai-resume-feedback/", external: true },
    ],
  },
  goals: {
    tag: "● GOALS & ROADMAP",
    text: "Currently a 3rd-year CSE (Data Science) student at Bennett University, focused on shipping grounded AI/RAG systems, mastering C++ DSA, and joining a thoughtful Data Science or ML Engineering team for 2026–2027 internships.",
    actions: [
      { label: "See roadmap ↓", href: "#goals", white: true },
      { label: "Connect on LinkedIn ↗", href: SITE_CONFIG.linkedin, external: true },
    ],
  },
  stack: {
    tag: "● TECHNICAL STACK",
    text: "Languages: Python, C++, SQL, JavaScript, R · ML & Data: NumPy, Pandas, Scikit-learn, XGBoost, PyTorch, Matplotlib · AI & MLOps: Qdrant, Hybrid RAG, FastAPI, MLflow, Docker · Web: React, Node.js, MySQL, MongoDB.",
    actions: [
      { label: "View code profile ↓", href: "#about", white: true },
      { label: "Browse GitHub ↗", href: SITE_CONFIG.github, external: true },
    ],
  },
  contact: {
    tag: "● LINKEDIN & GMAIL",
    text: SITE_CONFIG.email
      ? `Reach Mayank directly at ${SITE_CONFIG.email}, connect on LinkedIn (mayank-yadav-ds06), or open the contact composer.`
      : "Fastest ways to reach Mayank: message on LinkedIn (mayank-yadav-ds06), explore GitHub (MayankYadav-ds), or open the Gmail/message dialog below.",
    actions: [
      { label: "Open Gmail / Contact", contact: true, white: true },
      { label: "LinkedIn ↗", href: SITE_CONFIG.linkedin, external: true },
    ],
  },
};

function renderComposerAnswer(keyOrQuery) {
  if (!composerTag || !composerText || !composerActions || !composerResponse) return;
  const q = keyOrQuery.toLowerCase();
  let answer = PROMPT_ANSWERS[q];
  if (!answer) {
    if (/goal|intern|career|future|job|hire|vision/.test(q)) answer = PROMPT_ANSWERS.goals;
    else if (/mail|gmail|email|contact|linkedin|reach|connect|hello/.test(q)) answer = PROMPT_ANSWERS.contact;
    else if (/skill|stack|python|c\+\+|tool|tech|lang|framework/.test(q)) answer = PROMPT_ANSWERS.stack;
    else answer = PROMPT_ANSWERS.projects;
  }
  composerTag.textContent = answer.tag;
  composerText.textContent = answer.text;
  composerActions.innerHTML = "";
  answer.actions.forEach((act) => {
    const el = act.contact ? document.createElement("button") : document.createElement("a");
    el.className = `btn btn-sm ${act.white ? "btn-white" : ""}`;
    el.textContent = act.label;
    if (act.contact) {
      el.type = "button";
      el.addEventListener("click", openContactModal);
    } else {
      el.href = act.href;
      if (act.external) {
        el.target = "_blank";
        el.rel = "noreferrer";
      }
    }
    composerActions.appendChild(el);
  });
  composerResponse.hidden = false;
}

if (composerForm) {
  composerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    renderComposerAnswer(composerInput.value.trim() || "projects");
  });
}

if (composerInput) {
  composerInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      renderComposerAnswer(composerInput.value.trim() || "projects");
    }
  });
}

const composerCloseBtn = document.getElementById("composer-close");
if (composerCloseBtn && composerResponse) {
  composerCloseBtn.addEventListener("click", () => {
    composerResponse.hidden = true;
  });
}

document.querySelectorAll("[data-prompt]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-prompt");
    if (composerInput) composerInput.value = btn.textContent.trim();
    renderComposerAnswer(key);
  });
});

/* ==========================================================================
   Interactive Showcase Switcher
   ========================================================================== */
const tabsEl = document.getElementById("showcase-tabs");
const scWin = document.getElementById("showcase-window");
let activeShowcase = SHOWCASE_IDS[0];

function renderShowcaseTabs() {
  tabsEl.innerHTML = SHOWCASE_IDS.map((id) => {
    const p = PROJECTS.find((x) => x.id === id);
    return `
      <button class="showcase-tab ${id === activeShowcase ? "active" : ""}" type="button" role="tab" aria-selected="${id === activeShowcase}" data-sc-id="${id}">
        <span class="tab-icon">${SHOWCASE_ICONS[id]}</span>
        <span class="tab-body">
          <strong>${p.shortTitle}</strong>
          <small>${p.categoryLabel} · ${p.status}</small>
        </span>
        <span class="tab-indicator" aria-hidden="true"></span>
      </button>`;
  }).join("");

  tabsEl.querySelectorAll("[data-sc-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-sc-id");
      if (id === activeShowcase) return;
      activeShowcase = id;
      renderShowcaseTabs();
      updateShowcaseWindow(id);
    });
  });
}

function updateShowcaseWindow(id) {
  const p = PROJECTS.find((x) => x.id === id);
  scWin.classList.add("swapping");
  setTimeout(() => {
    document.getElementById("sc-file").textContent = p.file;
    document.getElementById("sc-status").textContent = `● ${p.status}`;
    const img = document.getElementById("sc-img");
    img.src = p.image;
    img.alt = p.imageAlt;
    document.getElementById("sc-title").textContent = p.title;
    document.getElementById("sc-desc").textContent = p.summary;
    document.getElementById("sc-tags").innerHTML = p.tags.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join("");
    document.getElementById("sc-actions").innerHTML =
      p.links
        .slice(0, 2)
        .map(
          (l, idx) =>
            `<a class="btn btn-sm ${idx === 0 ? "btn-white" : ""}" href="${l.url}" target="_blank" rel="noreferrer">${l.label} ↗</a>`
        )
        .join("") +
      `<button class="btn btn-sm" type="button" data-preview="${p.id}">Details</button>`;
    document.getElementById("sc-actions").querySelector("[data-preview]").addEventListener("click", () => openProjectModal(p.id));
    scWin.classList.remove("swapping");
  }, 140);
}

renderShowcaseTabs();
updateShowcaseWindow(activeShowcase);

/* ==========================================================================
   Filterable Projects Grid
   ========================================================================== */
const gridEl = document.getElementById("projects-grid");
let activeFilter = "all";

function renderProjects() {
  const list = activeFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);
  gridEl.innerHTML = list
    .map((p) => {
      const isFeat = activeFilter === "all" && p.featured;
      const mediaHtml = p.image
        ? `<img src="${p.image}" alt="${p.imageAlt}" class="${p.imageClass || ""}" loading="lazy" />`
        : getInlineSvgArt(p.svgArt);

      return `
        <article class="project-card ${isFeat ? "featured" : ""}">
          <button class="card-media" type="button" data-preview="${p.id}" aria-label="Preview ${p.title}">
            ${mediaHtml}
            <div class="media-scrim"></div>
            <span class="media-badge ${p.isLive ? "live" : ""}">${p.status}</span>
          </button>
          <div class="card-body">
            <div class="card-meta">
              <span class="card-cat">${p.categoryLabel}</span>
              <span class="card-lang">${p.language}</span>
            </div>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="tag-row">
              ${p.tags.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
            <div class="card-links">
              <div class="card-link-row">
                ${p.links
                  .slice(0, 2)
                  .map(
                    (l) =>
                      `<a class="link-pill ${l.live ? "primary-accent" : ""}" href="${l.url}" target="_blank" rel="noreferrer">${l.label} ↗</a>`
                  )
                  .join("")}
              </div>
              <button class="details-btn" type="button" data-preview="${p.id}">Preview →</button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  gridEl.querySelectorAll("[data-preview]").forEach((el) => {
    el.addEventListener("click", () => openProjectModal(el.getAttribute("data-preview")));
  });
}

document.querySelectorAll("#filter-bar .filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.getAttribute("data-filter");
    document.querySelectorAll("#filter-bar .filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderProjects();
  });
});

renderProjects();

/* ==========================================================================
   Project Deep-Dive Modal
   ========================================================================== */
const projectModal = document.getElementById("project-modal");

function openProjectModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("pm-category").textContent = `● ${p.categoryLabel.toUpperCase()} · ${p.status}`;
  document.getElementById("pm-title").textContent = p.title;
  document.getElementById("pm-desc").textContent = p.details;
  document.getElementById("pm-media").innerHTML = p.image
    ? `<img src="${p.image}" alt="${p.imageAlt}" class="${p.imageClass || ""}" />`
    : getInlineSvgArt(p.svgArt);

  document.getElementById("pm-extra").innerHTML = p.secondaryImage
    ? `<figure class="modal-secondary-img"><img src="${p.secondaryImage}" alt="${p.secondaryCaption}" /><figcaption style="font-size:12px;color:#334155;margin-top:8px;text-align:center;">${p.secondaryCaption}</figcaption></figure>`
    : "";

  document.getElementById("pm-tags").innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");
  document.getElementById("pm-actions").innerHTML = p.links
    .map(
      (l, i) =>
        `<a class="btn ${i === 0 ? "btn-white" : ""}" href="${l.url}" target="_blank" rel="noreferrer">${l.label} ↗</a>`
    )
    .join("");

  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

/* ==========================================================================
   Interactive Code Card Switcher
   ========================================================================== */
let activeCodeTab = "py";
const codeFilename = document.getElementById("code-filename");
const codePre = document.getElementById("code-pre");

function renderCodeTab(tab) {
  activeCodeTab = tab;
  const snippet = CODE_SNIPPETS[tab];
  codeFilename.textContent = snippet.filename;
  codePre.innerHTML = snippet.html;
  document.querySelectorAll("[data-code-tab]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-code-tab") === tab));
}

document.querySelectorAll("[data-code-tab]").forEach((btn) => {
  btn.addEventListener("click", () => renderCodeTab(btn.getAttribute("data-code-tab")));
});

document.getElementById("copy-code-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CODE_SNIPPETS[activeCodeTab].raw);
    showToast(`Copied ${CODE_SNIPPETS[activeCodeTab].filename}`);
  } catch {
    showToast("Copy unavailable in this browser context");
  }
});

renderCodeTab("py");

/* ==========================================================================
   Filterable FAQ Accordion
   ========================================================================== */
const faqList = document.getElementById("faq-list");
let activeFaqCat = "all";

function renderFaqs() {
  const list = activeFaqCat === "all" ? FAQS : FAQS.filter((f) => f.cat === activeFaqCat);
  faqList.innerHTML = list
    .map(
      (item, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button class="faq-trigger" type="button" aria-expanded="${idx === 0}">
            <span>${item.q}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer">
            <div class="faq-answer-inner">
              <p>${item.a}</p>
            </div>
          </div>
        </div>`
    )
    .join("");

  faqList.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.parentElement;
      const open = parent.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });
}

document.querySelectorAll("#faq-tabs .faq-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFaqCat = btn.getAttribute("data-faq-cat");
    document.querySelectorAll("#faq-tabs .faq-tab").forEach((b) => b.classList.toggle("active", b === btn));
    renderFaqs();
  });
});

renderFaqs();

/* ==========================================================================
   Contact / Gmail Modal (Config-driven, zero fake addresses)
   ========================================================================== */
const contactModal = document.getElementById("contact-modal");
const emailBanner = document.getElementById("email-banner");
const emailDisplay = document.getElementById("email-display");
const gmailCardLabel = document.getElementById("gmail-card-label");
const sendEmailBtn = document.getElementById("send-email-btn");

if (SITE_CONFIG.email) {
  emailDisplay.textContent = SITE_CONFIG.email;
  gmailCardLabel.textContent = SITE_CONFIG.email;
  emailBanner.hidden = false;
} else {
  sendEmailBtn.textContent = "Copy Draft & Open LinkedIn ↗";
}

function openContactModal() {
  contactModal.classList.add("open");
  contactModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

document.querySelectorAll("[data-open-contact]").forEach((el) => {
  el.addEventListener("click", (e) => {
    if (el.tagName === "A") e.preventDefault();
    openContactModal();
  });
});

document.getElementById("copy-email-btn")?.addEventListener("click", async () => {
  if (!SITE_CONFIG.email) return;
  try {
    await navigator.clipboard.writeText(SITE_CONFIG.email);
    showToast("Gmail address copied");
  } catch {
    showToast(SITE_CONFIG.email);
  }
});

document.getElementById("contact-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const subject = document.getElementById("msg-subject").value.trim();
  const body = document.getElementById("msg-body").value.trim();

  if (SITE_CONFIG.email) {
    window.location.href = `mailto:${encodeURIComponent(SITE_CONFIG.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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

/* Close modal helpers */
function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
});

[projectModal, contactModal].forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m) closeModal(m.id);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("project-modal");
    closeModal("contact-modal");
  }
});

/* ==========================================================================
   Scroll Reveal Observer & Sky Canvas Boot
   ========================================================================== */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

initSkyCanvas("hero-sky-canvas", { starCount: 95, fireflyCount: 28, skyDepth: 0.65, interactive: true });
initSkyCanvas("banner-sky-canvas", { starCount: 55, fireflyCount: 16, skyDepth: 0.72, interactive: true });
