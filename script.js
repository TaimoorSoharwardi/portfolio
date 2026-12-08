/* ==========================================================================
   Taimoor Soharwardi — Modern Portfolio Interactivity & Scroll-Reveal Engine
   ========================================================================== */

const PROJECTS = {
  autovexa: {
    id: 'autovexa',
    rank: '01 / BUSINESS AUTOMATION',
    title: 'AutoVexa — Hands-Free B2B Sales Assistant',
    subtitle: 'Finds prospects, writes personalized outreach, reads replies, and books meetings automatically',
    github: 'https://github.com/TaimoorSoharwardi/Wiselink-Lead-Generation-agent-',
    overview: {
      summary:
        'AutoVexa / WiseLink is a complete automated sales assistant. Unlike basic AI chat tools that only draft text, it runs the full outreach cycle end to end inside a persistent database—and also includes a dual-mode Sourcing + Outreach workflow.',
      steps: [
        'Lead Discovery (Apollo.io): Automatically finds matching decision-makers and companies based on target criteria.',
        'Smart Lead Scoring (Gemini 2.0 Flash): Scores each prospect from 1 to 10 and creates a tailored outreach angle.',
        'Natural Email Delivery (Gmail API): Sends clean, link-free emails with human-like 45–120s spacing and daily caps to protect inbox reputation.',
        'Reply Monitoring (Every 3 Hours): Reads incoming responses, understands interest level, and respects opt-outs automatically.',
        'Automatic Calendar Booking (Google Calendar + Meet): Checks open time slots, books a Google Meet call, and notifies the business owner.'
      ]
    },
    benchmarks: [
      { label: 'Automation Scope', value: '5 Closed-Loop Steps', note: 'Find → Score → Email → Read Reply → Book Meeting' },
      { label: 'Inbox Check Schedule', value: 'Every 3 Hours', note: 'Runs continuously in the background via APScheduler' },
      { label: 'Spam Protection', value: '45–120s Pacing', note: 'Randomized delays, link-free copy, and daily send limits' },
      { label: 'Deployment Ready', value: 'Docker + Railway', note: 'Includes operator web dashboard and SQLite persistence' }
    ],
    gallery: [
      { src: 'assets/autovexa-emblem.png', caption: 'AutoVexa brand emblem' }
    ],
    modules: [
      { file: 'sales_agent.py', desc: 'Main 5-phase automation engine (with dual-mode Sourcing/Outreach support)' },
      { file: 'main.py & dashboard.html', desc: 'FastAPI backend, background scheduler, and operator web dashboard' },
      { file: 'apollo_client.py & lead_scorer.py', desc: 'Apollo.io lead discovery + Gemini 2.0 Flash 1–10 scoring & sentiment sorting' },
      { file: 'gmail_client.py & calendar_client.py', desc: 'Gmail OAuth2 sender, calendar availability checks, and Google Meet invites' },
      { file: 'DOCUMENTATION.md & SPAM_PREVENTION_CHECKLIST.md', desc: 'Full architecture guide, DNS/DKIM/SPF deliverability checklist, and cloud config' }
    ]
  },

  truck: {
    id: 'truck',
    rank: '02 / FLEET & LOGISTICS',
    title: 'Truck Scan — AI Vehicle Check & Route Planner',
    subtitle: 'Instant photo-based truck inspection paired with custom road-map routing',
    github: 'https://github.com/TaimoorSoharwardi/AI-Truck-Monitoring-system',
    overview: {
      summary:
        'Built for dispatch and logistics teams: staff upload a photo of a truck, the AI extracts key details into a structured record, tracks the vehicle lifecycle, and computes optimal street routes without relying on paid third-party routing APIs.',
      steps: [
        'Photo Inspection (Claude Vision): Reads truck type, license plate, color, visible cargo, and condition straight from a photo.',
        'Staff Review & Confirmation: Lets operators verify or edit the extracted details in one click before saving.',
        'Fleet Status Tracking: Tracks every vehicle through clear stages (idle → dispatched → in transit → returned).',
        'Custom Road Routing (A* Search + OpenStreetMap): Downloads real drivable street maps locally and finds the shortest path using a smart distance heuristic.',
        'One-Tap Driver Navigation: Generates a ready-to-open Google Maps turn-by-turn link for the driver.'
      ]
    },
    benchmarks: [
      { label: 'Vision Model', value: 'Claude Opus Vision', note: 'Extracts truck type, plate number, cargo load, and condition' },
      { label: 'Map Engine', value: 'Custom A* + osmnx', note: 'Self-contained OpenStreetMap road routing with no external routing fees' },
      { label: 'Smart Guidance', value: 'Haversine Heuristic', note: 'Explores fewer intersections while guaranteeing the shortest road path' },
      { label: 'Engineering Docs', value: 'docs/astar_routing.md', note: '386-line walkthrough explaining map building and route calculation' }
    ],
    gallery: [],
    modules: [
      { file: 'app/vision.py', desc: 'Claude Vision integration extracting structured truck inspection JSON' },
      { file: 'app/routing.py', desc: 'OpenStreetMap graph loader (osmnx), Haversine heuristic, and A* route solver' },
      { file: 'app/models.py & database.py', desc: 'SQLAlchemy database models for trucks, scans, drivers, and dispatch routes' },
      { file: 'app/main.py & templates/', desc: 'FastAPI web app with camera scan interface, fleet dashboard, and route planner' },
      { file: 'docs/astar_routing.md', desc: 'Step-by-step documentation of the custom street-graph routing algorithm' }
    ]
  },

  snake: {
    id: 'snake',
    rank: '03 / HEALTHCARE AI',
    title: 'Snakebite Wound Identification & Risk Triage',
    subtitle: 'Identifies snake species from wound photos and highlights visual bite evidence for clinicians',
    github: null,
    overview: {
      summary:
        'A medical decision-support web tool built to help distinguish venomous vs. non-venomous snakebite wounds when the snake itself cannot be safely captured—complete with visual heatmaps so clinicians can see exactly what the model focused on.',
      steps: [
        'Standardized Image Prep: Processes wound photos cleanly across 7 categories (6 snake species plus non-snake control wounds).',
        'Deep Learning Classifier (EfficientNetB0): Trained via transfer learning for high accuracy even on subtle wound differences.',
        'Visual Explanation (Grad-CAM): Overlays a clear heatmap on the wound photo highlighting fang marks, swelling, or tissue marks.',
        'Clinician Web Interface (Flask): Allows quick photo upload and returns predicted species, venom category, and confidence score.',
        'Full Research Verification: Backed by confusion matrices, ROC curves, a 519-line guide, and a complete research paper.'
      ]
    },
    benchmarks: [
      { label: 'Test Accuracy (n=141)', value: '99.29%', note: '140 out of 141 test wound images classified correctly' },
      { label: 'Macro ROC-AUC', value: '1.0000', note: '1.00 per-class separation across all 7 categories' },
      { label: 'Macro F1 / Precision / Recall', value: '99.29% / 99.32% / 99.29%', note: '20 samples per snake species + 21 control wounds' },
      { label: 'Visual Trust (XAI)', value: 'Grad-CAM Heatmaps', note: 'Shows clinicians exact wound areas behind each prediction' }
    ],
    gallery: [
      { src: 'assets/snakebite-gradcam.png', caption: 'Grad-CAM visual heatmaps highlighting wound features across species' },
      { src: 'assets/snakebite-architecture.png', caption: 'System methodology and model training pipeline' },
      { src: 'assets/snakebite-cm.png', caption: 'Confusion matrix across 141 test images (99.29% accuracy)' },
      { src: 'assets/snakebite-roc.png', caption: 'Multi-class ROC curves achieving 1.0000 Macro ROC-AUC' },
      { src: 'assets/snakebite-ui.png', caption: 'Flask clinical web application interface' }
    ],
    modules: [
      { file: 'train_snakebite_model.py', desc: 'EfficientNetB0 transfer-learning and data augmentation pipeline' },
      { file: 'explainability.py', desc: 'Grad-CAM heatmap generator showing visual wound evidence' },
      { file: 'app.py & templates/index.html', desc: 'Flask web interface for uploading wound images and viewing triage results' },
      { file: 'evaluation_results/performance_metrics.json', desc: 'Complete per-class precision, recall, F1, and ROC-AUC records' },
      { file: 'README.md & research_article.md', desc: '519-line engineering documentation and full research write-up' }
    ]
  },

  ser: {
    id: 'ser',
    rank: '04 / VOICE & AUDIO AI',
    title: 'Real-Time Voice Emotion Recognition',
    subtitle: 'Filters room noise and detects 5 spoken emotions accurately from live audio',
    github: 'https://github.com/TaimoorSoharwardi/Acted-Emotion-detection-from-the-real-time-voice-.git',
    overview: {
      summary:
        'A real-time speech analysis service that cleans up microphone noise and combines three speech AI models to accurately recognize five human emotions—anger, disgust, fear, happiness, and sadness.',
      steps: [
        'Audio Noise Cleanup: Removes low-frequency room rumble (70 Hz Butterworth filter) and background static before analysis.',
        'Three-Model Voice Fusion: Extracts speech characteristics from three specialized voice AI models (WavLM + two Wav2Vec2 models).',
        'Balanced Classification: Combines normalized voice features through a calibrated classifier for steady confidence scores.',
        'Cross-Validated Accuracy: Tested across 604 voice recordings with 95.36% overall accuracy and 95.20% 10-fold validation.',
        'Live FastAPI Web App: Includes live browser microphone testing and an interactive /results performance dashboard.'
      ]
    },
    benchmarks: [
      { label: 'Overall Accuracy (n=604)', value: '95.36%', note: 'Holdout mean accuracy 95.51% (results_summary.json)' },
      { label: '10-Fold Cross-Validation', value: '95.20%', note: 'Consistent reliability across different speakers and folds' },
      { label: 'Macro ROC-AUC', value: '0.9937', note: 'Micro ROC-AUC: 0.9936 across 5 emotion categories' },
      { label: 'Macro F1 / Precision / Recall', value: '95.33% / 95.38% / 95.34%', note: 'Evaluated on anger, disgust, fear, happiness, and sadness' }
    ],
    gallery: [
      { src: 'assets/ser-baseline-vs-enhanced.png', caption: 'Accuracy improvement over single-model baseline' },
      { src: 'assets/ser-roc.png', caption: 'Multi-class ROC curves (0.9937 Macro ROC-AUC)' },
      { src: 'assets/ser-cm.png', caption: 'Confusion matrix across 604 voice samples' },
      { src: 'assets/ser-val.png', caption: 'Validation accuracy and stability across folds' }
    ],
    modules: [
      { file: 'app/inference.py', desc: 'Audio noise filtering, 3-backbone voice embedding extraction, and emotion prediction' },
      { file: 'app/api.py', desc: 'FastAPI web server exposing live prediction endpoints and /results analytics UI' },
      { file: 'show_results.py', desc: 'Generates evaluation charts, confusion matrix, ROC plots, and results_summary.json' },
      { file: 'artifacts/RealTime_SER_Model.joblib', desc: 'Saved calibrated multi-backbone emotion classification model' }
    ]
  }
};

// Verified per-class metrics from performance_metrics.json and results_summary.json
const BENCHMARK_DATA = {
  snake: [
    { name: 'Cobra (Naja naja)', f1: 100.0, auc: '1.0000', support: 20, extra: 'Precision 100% · Recall 100%' },
    { name: 'Common Krait (Bungarus)', f1: 97.44, auc: '1.0000', support: 20, extra: 'Precision 100% · Recall 95.0%' },
    { name: 'Python Molurus', f1: 100.0, auc: '1.0000', support: 20, extra: 'Precision 100% · Recall 100%' },
    { name: 'Rattle Snake (Crotalus)', f1: 100.0, auc: '1.0000', support: 20, extra: 'Precision 100% · Recall 100%' },
    { name: 'Ring Python', f1: 97.56, auc: '1.0000', support: 20, extra: 'Precision 95.24% · Recall 100%' },
    { name: 'Russel Viper', f1: 100.0, auc: '1.0000', support: 20, extra: 'Precision 100% · Recall 100%' },
    { name: 'Random / Control Wounds', f1: 100.0, auc: '1.0000', support: 21, extra: 'Precision 100% · Recall 100%' }
  ],
  ser: [
    { name: 'Anger', f1: 96.77, auc: '0.9933', support: 121, extra: 'Precision 94.49% · Recall 99.17%' },
    { name: 'Sadness', f1: 96.39, auc: '0.9952', support: 122, extra: 'Precision 94.49% · Recall 98.36%' },
    { name: 'Disgust', f1: 95.83, auc: '0.9957', support: 122, extra: 'Precision 97.46% · Recall 94.26%' },
    { name: 'Fear', f1: 95.40, auc: '0.9920', support: 120, extra: 'Precision 95.80% · Recall 95.00%' },
    { name: 'Happiness', f1: 92.24, auc: '0.9924', support: 119, extra: 'Precision 94.69% · Recall 89.92%' }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  initScrollEffects();
  initManifestoScrollytelling();
  initScrollytellingProjects();
  initCinematicScrollAndTilt();
  initCounters();
  initProjectFilters();
  initLabTabs();
  initSdrSimulation();
  initAstarLab();
  initBenchmarksLab();
  initModalAndLightbox();
  initCopyAndMobileNav();
});

/* --------------------------------------------------------------------------
   1. Scroll Progress, Navbar State & Smooth Scroll-Reveal Observer
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const progress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const chapterFill = document.getElementById('chapterFill');
  const chapterDots = document.querySelectorAll('.chapter-dot');
  const navLinks = document.querySelectorAll('.nav-link');
  const drawerLinks = document.querySelectorAll('.drawer-link[href^="#"]');
  const sections = ['about', 'services', 'projects', 'interactive-demo', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    if (progress) progress.style.width = `${pct}%`;
    if (chapterFill) chapterFill.style.height = `${pct}%`;
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);

    if (sections.length) {
      const marker = window.scrollY + window.innerHeight * 0.38;
      let activeId = sections[0].id;
      sections.forEach((sec) => {
        if (sec.offsetTop <= marker) activeId = sec.id;
      });
      chapterDots.forEach((dot) => {
        dot.classList.toggle('active', dot.dataset.section === activeId);
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
      });
      drawerLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
      });
    }
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  const revealEls = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   1A. Scroll-Lit Manifesto Words, Scroll-Drawn SVG & Services Connector
   -------------------------------------------------------------------------- */
function initManifestoScrollytelling() {
  const manifestoEl = document.getElementById('manifestoText');
  const drawPath = document.getElementById('storyDrawPath');
  const servicesStage = document.querySelector('.services-stage');
  const servicesConnectorFill = document.getElementById('servicesConnectorFill');

  let words = [];
  if (manifestoEl) {
    const highlightTerms = new Set([
      'complete,',
      'dependable',
      'systems',
      'clients,',
      'fleets,',
      'clinicians,',
      'human',
      'voice',
      'real',
      'people'
    ]);
    const rawWords = manifestoEl.textContent.trim().split(/\s+/);
    manifestoEl.innerHTML = rawWords
      .map((w) => {
        const cls = highlightTerms.has(w.toLowerCase()) ? 'manifesto-word key-word' : 'manifesto-word';
        return `<span class="${cls}">${escapeHtml(w)}</span>`;
      })
      .join(' ');
    words = Array.from(manifestoEl.querySelectorAll('.manifesto-word'));
  }

  let pathLength = 0;
  if (drawPath && typeof drawPath.getTotalLength === 'function') {
    pathLength = drawPath.getTotalLength();
    drawPath.style.strokeDasharray = String(pathLength);
    drawPath.style.strokeDashoffset = String(pathLength);
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    words.forEach((w) => w.classList.add('lit'));
    if (drawPath) drawPath.style.strokeDashoffset = '0';
    if (servicesConnectorFill) servicesConnectorFill.style.width = '100%';
    return;
  }

  const updateScrub = () => {
    const vh = window.innerHeight;

    if (manifestoEl && words.length) {
      const rect = manifestoEl.getBoundingClientRect();
      // Progress goes 0 -> 1 as manifesto moves across the viewport
      const startY = vh * 0.88;
      const endY = window.innerWidth <= 768 ? vh * 0.44 : vh * 0.25;
      const rawProgress = (startY - rect.top) / (startY - endY);
      const progress = Math.min(1, Math.max(0, rawProgress));
      const litCount = Math.floor(progress * words.length);
      words.forEach((w, idx) => {
        w.classList.toggle('lit', idx <= litCount && progress > 0.02);
      });
      if (drawPath && pathLength > 0) {
        drawPath.style.strokeDashoffset = String(pathLength * (1 - progress));
      }
    }

    if (servicesStage && servicesConnectorFill) {
      const sRect = servicesStage.getBoundingClientRect();
      const sProg = Math.min(1, Math.max(0, (vh * 0.85 - sRect.top) / (vh * 0.48)));
      servicesConnectorFill.style.width = `${(sProg * 100).toFixed(1)}%`;
    }
  };

  window.addEventListener('scroll', updateScrub, { passive: true });
  window.addEventListener('resize', updateScrub, { passive: true });
  updateScrub();
}

/* --------------------------------------------------------------------------
   1B. Sticky Split-Screen Scrollytelling Showcase (Projects Chapters)
   -------------------------------------------------------------------------- */
function initScrollytellingProjects() {
  const layout = document.getElementById('scrollyLayout');
  const beats = Array.from(document.querySelectorAll('.story-beat'));
  const spineFill = document.getElementById('storySpineFill');
  const storyCol = document.querySelector('.scrolly-story-col');

  const stageCard = document.getElementById('stickyStageCard');
  const chapterBadge = document.getElementById('stickyChapterBadge');
  const statusTag = document.getElementById('stickyStatusTag');
  const visualWrap = document.getElementById('stickyVisualWrap');
  const stageTitle = document.getElementById('stickyStageTitle');
  const stageDesc = document.getElementById('stickyStageDesc');
  const inspectBtn = document.getElementById('stickyInspectBtn');
  const dots = Array.from(document.querySelectorAll('#stickyProgressDots .sp-dot'));

  if (!layout || !beats.length || !stageCard) return;

  const CHAPTERS = [
    {
      id: 'autovexa',
      badge: 'CHAPTER 01 / 04',
      status: 'Flagship System',
      title: 'AutoVexa — Hands-Free B2B Sales Assistant',
      desc: 'Finds matching business prospects, scores quality, sends human-paced emails, reads replies, and books Google Meet calls automatically.',
      visual: `
        <div class="sticky-emblem-showcase">
          <img src="assets/autovexa-emblem.png" alt="AutoVexa Emblem" />
          <div style="font-size:0.86rem;color:var(--text-2);max-width:300px;">
            <strong style="color:var(--accent);display:block;margin-bottom:0.25rem;">5-Step Closed-Loop Pipeline</strong>
            Discovery → Score → Email → Reply Check → Book Call
          </div>
        </div>`
    },
    {
      id: 'truck',
      badge: 'CHAPTER 02 / 04',
      status: 'Vision + A* Routing',
      title: 'Truck Scan — AI Vehicle Check & Route Planner',
      desc: 'Reads license plates & cargo from a single truck photo, tracks dispatch state, and finds the shortest road path on OpenStreetMap.',
      visual: `
        <div style="width:100%;padding:0.4rem 0.6rem;">
          <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent);margin-bottom:0.5rem;">LIVE PHOTO → SHORTEST STREET PATH</div>
          <svg viewBox="0 0 260 110" style="width:100%;height:auto;" aria-hidden="true">
            <path d="M18,86 L72,62 L124,72 L182,36 L242,24" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2.5" stroke-dasharray="5 4"/>
            <path d="M18,86 L76,36 L138,44 L182,36 L242,24" fill="none" stroke="#3fe0c5" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="18" cy="86" r="6" fill="#f4f7f6"/>
            <circle cx="76" cy="36" r="4.5" fill="#3fe0c5"/>
            <circle cx="138" cy="44" r="4.5" fill="#3fe0c5"/>
            <circle cx="182" cy="36" r="4.5" fill="#3fe0c5"/>
            <circle cx="242" cy="24" r="7" fill="#3fe0c5"/>
          </svg>
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-2);margin-top:0.4rem;">
            <span>Origin Scan</span><span>One-Tap Google Maps</span>
          </div>
        </div>`
    },
    {
      id: 'snake',
      badge: 'CHAPTER 03 / 04',
      status: '99.29% Accuracy',
      title: 'Snakebite Wound Identification & Risk Triage',
      desc: 'Analyzes wound photos across 7 categories and highlights exact bite evidence via Grad-CAM heatmaps so clinicians can verify fast.',
      visual: `<img src="assets/snakebite-gradcam.png" alt="Snakebite Grad-CAM Heatmap Evidence" decoding="async" class="sticky-visual-img" />`
    },
    {
      id: 'ser',
      badge: 'CHAPTER 04 / 04',
      status: '95.36% Accuracy',
      title: 'Real-Time Voice Emotion Recognition',
      desc: 'Filters background rumble and fuses three speech AI models to recognize 5 emotions reliably from live spoken audio.',
      visual: `<img src="assets/ser-roc.png" alt="Speech Emotion ROC Accuracy Curves" decoding="async" class="sticky-visual-img" />`
    }
  ];

  let activeIdx = -1;

  function setChapter(idx) {
    if (idx === activeIdx || !CHAPTERS[idx]) return;
    activeIdx = idx;
    const ch = CHAPTERS[idx];

    beats.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));

    stageCard.classList.add('switching');
    setTimeout(() => {
      if (chapterBadge) chapterBadge.textContent = ch.badge;
      if (statusTag) statusTag.textContent = ch.status;
      if (visualWrap) visualWrap.innerHTML = ch.visual;
      if (stageTitle) stageTitle.textContent = ch.title;
      if (stageDesc) stageDesc.textContent = ch.desc;
      if (inspectBtn) inspectBtn.dataset.project = ch.id;
      stageCard.classList.remove('switching');
    }, 120);
  }

  if (inspectBtn) {
    inspectBtn.addEventListener('click', () => {
      const id = inspectBtn.dataset.project || 'autovexa';
      openProjectModal(id);
    });
  }

  const updateStoryScroll = () => {
    if (layout.classList.contains('is-filtered')) return;

    if (storyCol && spineFill) {
      const colRect = storyCol.getBoundingClientRect();
      const focal = window.innerHeight * 0.5;
      const spineProg = Math.min(1, Math.max(0, (focal - colRect.top) / Math.max(1, colRect.height)));
      spineFill.style.height = `${(spineProg * 100).toFixed(1)}%`;
    }

    const targetY = window.innerHeight * 0.42;
    let bestIdx = 0;
    let bestDist = Infinity;
    beats.forEach((beat, idx) => {
      const rect = beat.getBoundingClientRect();
      const center = rect.top + rect.height * 0.4;
      const dist = Math.abs(center - targetY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setChapter(bestIdx);
  };

  setChapter(0);
  window.addEventListener('scroll', updateStoryScroll, { passive: true });
  window.addEventListener('resize', updateStoryScroll, { passive: true });
  window.addEventListener('portfolio:filterchange', updateStoryScroll);
}

/* --------------------------------------------------------------------------
   1C. Framer-Style Scroll Scrubbing, 3D Magnetic Card Tilt & Cursor Aura
   -------------------------------------------------------------------------- */
function initCinematicScrollAndTilt() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // Scroll-scrubbed parallax on hero portrait & studio ambient glows
  if (!reduced) {
    const portraitStage = document.querySelector('.portrait-stage');
    const glow1 = document.querySelector('.ambient-glow-1');
    const glow2 = document.querySelector('.ambient-glow-2');
    let ticking = false;

    const scrubOnScroll = () => {
      const y = window.scrollY;
      if (portraitStage) {
        if (window.innerWidth > 980) {
          const heroShift = Math.min(36, y * 0.07);
          const heroScale = Math.max(0.95, 1 - y * 0.00012);
          portraitStage.style.transform = `translate3d(0, ${heroShift}px, 0) scale(${heroScale})`;
        } else {
          portraitStage.style.transform = '';
        }
      }
      if (glow1) glow1.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
      if (glow2) glow2.style.transform = `translate3d(0, ${-y * 0.05}px, 0)`;
      ticking = false;
    };

    window.addEventListener('resize', scrubOnScroll, { passive: true });

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(scrubOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // Smooth 3D magnetic tilt + radial spotlight on service and project cards
  if (finePointer && !reduced) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        const rotateY = ((x / rect.width) - 0.5) * 6;
        const rotateX = ((y / rect.height) - 0.5) * -6;
        card.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Subtle ambient cursor follower
    const aura = document.getElementById('cursorAura');
    if (aura) {
      let cx = -500;
      let cy = -500;
      let tx = -500;
      let ty = -500;

      document.addEventListener('mousemove', (e) => {
        tx = e.clientX;
        ty = e.clientY;
        aura.classList.add('active');
      });

      document.addEventListener('mouseleave', () => {
        aura.classList.remove('active');
      });

      const follow = () => {
        cx += (tx - cx) * 0.14;
        cy += (ty - cy) * 0.14;
        aura.style.left = `${cx}px`;
        aura.style.top = `${cy}px`;
        requestAnimationFrame(follow);
      };
      requestAnimationFrame(follow);
    }
  }
}

/* --------------------------------------------------------------------------
   2. Animated KPI Counters
   -------------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 1150;
      const start = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(decimals);
      }

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.35 });

  counters.forEach((c) => observer.observe(c));
}

/* --------------------------------------------------------------------------
   3. Project Category Filters & Inspect Triggers
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const layout = document.getElementById('scrollyLayout');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      if (layout) layout.classList.toggle('is-filtered', filter !== 'all');
      cards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !show);
        if (show) card.classList.add('visible');
      });
      window.dispatchEvent(new CustomEvent('portfolio:filterchange'));
    });
  });

  document.querySelectorAll('.inspect-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
  });
}

/* --------------------------------------------------------------------------
   4. Interactive Demo Tabs
   -------------------------------------------------------------------------- */
function initLabTabs() {
  const tabs = document.querySelectorAll('.lab-tab');
  const panels = document.querySelectorAll('.lab-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(`lab-${tab.dataset.lab}`);
      if (target) target.classList.add('active');
      if (tab.dataset.lab === 'metrics') {
        animateBenchmarkBars();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. AutoVexa 5-Phase Automated Sales Simulator
   -------------------------------------------------------------------------- */
function initSdrSimulation() {
  const runBtn = document.getElementById('runSdrSimBtn');
  const resetBtn = document.getElementById('resetSdrSimBtn');
  const consoleEl = document.getElementById('sdrConsole');
  const stages = document.querySelectorAll('#sdrStages .sdr-stage');
  let timerIds = [];

  const logs = [
    { step: 0, tag: '[STEP 1 · DISCOVERY]', cls: 'log-tag', msg: 'Found 12 matching operations directors on Apollo.io.' },
    { step: 1, tag: '[STEP 2 · SCORING]', cls: 'log-tag', msg: 'Rated "Alex Rivera @ Meridian Supply" 9/10 and drafted a tailored message.' },
    { step: 2, tag: '[STEP 3 · EMAIL SENT]', cls: 'log-amber', msg: 'Sent personalized email with human-like pacing (68s gap, spam-safe format).' },
    { step: 3, tag: '[STEP 4 · REPLY CHECK]', cls: 'log-tag', msg: 'Reply received after 3h check → Marked as Interested ("Tuesday afternoon works").' },
    { step: 4, tag: '[STEP 5 · BOOKED]', cls: 'log-ok', msg: 'Checked free calendar slot → Booked Google Meet invite & alerted owner!' }
  ];

  function clearTimers() {
    timerIds.forEach(clearTimeout);
    timerIds = [];
  }

  function resetSim() {
    clearTimers();
    stages.forEach((s, i) => {
      s.classList.remove('done', 'active');
      if (i === 0) s.classList.add('active');
    });
    if (consoleEl) {
      consoleEl.innerHTML =
        '<div class="console-line"><span class="log-tag">[READY]</span> Press "Run Demo" to watch a complete sales cycle happen automatically.</div>';
    }
  }

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      clearTimers();
      stages.forEach((s) => s.classList.remove('done', 'active'));
      if (consoleEl) consoleEl.innerHTML = '';

      logs.forEach((item, idx) => {
        const id = setTimeout(() => {
          stages.forEach((s, sIdx) => {
            if (sIdx < idx) {
              s.classList.remove('active');
              s.classList.add('done');
            } else if (sIdx === idx) {
              s.classList.add('active');
            }
          });
          if (consoleEl) {
            const line = document.createElement('div');
            line.className = 'console-line';
            line.innerHTML = `<span class="${item.cls}">${item.tag}</span> ${item.msg}`;
            consoleEl.appendChild(line);
            consoleEl.scrollTop = consoleEl.scrollHeight;
          }
          if (idx === logs.length - 1) {
            const doneTimer = setTimeout(() => {
              stages[idx].classList.remove('active');
              stages[idx].classList.add('done');
            }, 550);
            timerIds.push(doneTimer);
          }
        }, idx * 750);
        timerIds.push(id);
      });
    });
  }

  if (resetBtn) resetBtn.addEventListener('click', resetSim);
}

/* --------------------------------------------------------------------------
   6. Smart A* Guided Route vs. Standard Dijkstra Comparison
   -------------------------------------------------------------------------- */
function initAstarLab() {
  const astarCanvas = document.getElementById('astarCanvas');
  const dijkstraCanvas = document.getElementById('dijkstraCanvas');
  const runBtn = document.getElementById('runAstarBtn');
  const regenBtn = document.getElementById('regenGraphBtn');
  const astarStats = document.getElementById('astarStats');
  const dijkstraStats = document.getElementById('dijkstraStats');
  if (!astarCanvas || !dijkstraCanvas) return;

  const LOGICAL_W = 460;
  const LOGICAL_H = 270;
  let graph = null;
  let animTimer = null;

  function configureCanvasDpi(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function buildStreetGraph() {
    const cols = 10;
    const rows = 6;
    const w = LOGICAL_W;
    const h = LOGICAL_H;
    const padX = 36;
    const padY = 30;
    const stepX = (w - padX * 2) / (cols - 1);
    const stepY = (h - padY * 2) / (rows - 1);

    const nodes = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        nodes.push({
          id: r * cols + c,
          x: padX + c * stepX + (Math.random() - 0.5) * 14,
          y: padY + r * stepY + (Math.random() - 0.5) * 12
        });
      }
    }

    const adj = Array.from({ length: nodes.length }, () => []);
    function connect(u, v) {
      const dist = Math.hypot(nodes[u].x - nodes[v].x, nodes[u].y - nodes[v].y);
      const trafficFactor = 0.85 + Math.random() * 0.5;
      const weight = dist * trafficFactor;
      adj[u].push({ to: v, w: weight });
      adj[v].push({ to: u, w: weight });
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const id = r * cols + c;
        if (c + 1 < cols && Math.random() > 0.12) connect(id, r * cols + (c + 1));
        if (r + 1 < rows && Math.random() > 0.12) connect(id, (r + 1) * cols + c);
        if (c + 1 < cols && r + 1 < rows && Math.random() > 0.65) connect(id, (r + 1) * cols + (c + 1));
      }
    }

    const start = 2 * cols + 1;
    const goal = 3 * cols + (cols - 2);
    for (let c = 1; c < cols - 2; c++) {
      const u = 2 * cols + c;
      const v = 2 * cols + c + 1;
      if (!adj[u].some((e) => e.to === v)) connect(u, v);
    }
    if (!adj[2 * cols + (cols - 2)].some((e) => e.to === goal)) {
      connect(2 * cols + (cols - 2), goal);
    }

    graph = { nodes, adj, start, goal };
  }

  function runSearch(useHeuristic) {
    const { nodes, adj, start, goal } = graph;
    const gScore = new Float64Array(nodes.length).fill(Infinity);
    const parent = new Int32Array(nodes.length).fill(-1);
    const closed = new Set();
    const visitedOrder = [];
    gScore[start] = 0;

    const hFn = (id) =>
      useHeuristic ? Math.hypot(nodes[id].x - nodes[goal].x, nodes[id].y - nodes[goal].y) * 0.85 : 0;

    const open = [{ id: start, f: hFn(start) }];

    while (open.length > 0) {
      open.sort((a, b) => a.f - b.f);
      const current = open.shift().id;
      if (closed.has(current)) continue;
      closed.add(current);
      visitedOrder.push(current);
      if (current === goal) break;

      for (const edge of adj[current]) {
        if (closed.has(edge.to)) continue;
        const tentative = gScore[current] + edge.w;
        if (tentative < gScore[edge.to]) {
          gScore[edge.to] = tentative;
          parent[edge.to] = current;
          open.push({ id: edge.to, f: tentative + hFn(edge.to) });
        }
      }
    }

    const path = [];
    let cur = goal;
    while (cur !== -1) {
      path.unshift(cur);
      cur = parent[cur];
    }

    return { visitedOrder, path, cost: Math.round(gScore[goal]) };
  }

  function drawGraph(canvas, visitedSlice, showPath, path, accentColor) {
    const ctx = configureCanvasDpi(canvas);
    const { nodes, adj, start, goal } = graph;
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

    ctx.strokeStyle = 'rgba(180, 192, 189, 0.16)';
    ctx.lineWidth = 1.2;
    for (let u = 0; u < nodes.length; u++) {
      for (const e of adj[u]) {
        if (u < e.to) {
          ctx.beginPath();
          ctx.moveTo(nodes[u].x, nodes[u].y);
          ctx.lineTo(nodes[e.to].x, nodes[e.to].y);
          ctx.stroke();
        }
      }
    }

    const visitedSet = new Set(visitedSlice);

    if (showPath && path.length > 1) {
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(nodes[path[0]].x, nodes[path[0]].y);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(nodes[path[i]].x, nodes[path[i]].y);
      }
      ctx.stroke();
    }

    nodes.forEach((n) => {
      let fill = 'rgba(180, 192, 189, 0.34)';
      let rad = 3.2;
      if (visitedSet.has(n.id)) {
        fill = accentColor;
        rad = 4.4;
      }
      if (n.id === start) {
        fill = '#f4f7f6';
        rad = 6.5;
      } else if (n.id === goal) {
        fill = '#3fe0c5';
        rad = 6.5;
      }
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function animateComparison() {
    if (animTimer) clearInterval(animTimer);
    const aRes = runSearch(true);
    const dRes = runSearch(false);
    let step = 0;
    const maxSteps = Math.max(aRes.visitedOrder.length, dRes.visitedOrder.length);

    animTimer = setInterval(() => {
      step++;
      const aDone = step >= aRes.visitedOrder.length;
      const dDone = step >= dRes.visitedOrder.length;

      drawGraph(astarCanvas, aRes.visitedOrder.slice(0, step), aDone, aRes.path, '#3fe0c5');
      drawGraph(dijkstraCanvas, dRes.visitedOrder.slice(0, step), dDone, dRes.path, '#93c5fd');

      if (astarStats) {
        astarStats.textContent = aDone
          ? `Checked: ${aRes.visitedOrder.length} points | Cost: ${aRes.cost}`
          : `Checking: ${Math.min(step, aRes.visitedOrder.length)} points...`;
      }
      if (dijkstraStats) {
        dijkstraStats.textContent = dDone
          ? `Checked: ${dRes.visitedOrder.length} points | Cost: ${dRes.cost}`
          : `Checking: ${Math.min(step, dRes.visitedOrder.length)} points...`;
      }

      if (step >= maxSteps) clearInterval(animTimer);
    }, 55);
  }

  buildStreetGraph();
  drawGraph(astarCanvas, [], false, [], '#3fe0c5');
  drawGraph(dijkstraCanvas, [], false, [], '#93c5fd');

  if (runBtn) runBtn.addEventListener('click', animateComparison);
  if (regenBtn) {
    regenBtn.addEventListener('click', () => {
      if (animTimer) clearInterval(animTimer);
      buildStreetGraph();
      drawGraph(astarCanvas, [], false, [], '#3fe0c5');
      drawGraph(dijkstraCanvas, [], false, [], '#93c5fd');
      if (astarStats) astarStats.textContent = 'Checked: — | Cost: —';
      if (dijkstraStats) dijkstraStats.textContent = 'Checked: — | Cost: —';
    });
  }
}

/* --------------------------------------------------------------------------
   7. Per-Class Accuracy Bars
   -------------------------------------------------------------------------- */
function renderBenchmarks(datasetKey) {
  const container = document.getElementById('benchmarkBars');
  if (!container) return;
  const rows = BENCHMARK_DATA[datasetKey] || [];
  container.innerHTML = rows
    .map(
      (r) => `
      <div class="bench-row">
        <div class="bench-row-top">
          <strong>${escapeHtml(r.name)}</strong>
          <span class="bench-meta">Score (F1): ${r.f1.toFixed(2)}% · AUC: ${r.auc} · ${r.support} samples</span>
        </div>
        <div class="bench-track">
          <div class="bench-fill" data-width="${r.f1}%"></div>
        </div>
      </div>`
    )
    .join('');

  requestAnimationFrame(animateBenchmarkBars);
}

function animateBenchmarkBars() {
  document.querySelectorAll('#benchmarkBars .bench-fill').forEach((bar) => {
    bar.style.width = '0%';
    setTimeout(() => {
      bar.style.width = bar.dataset.width || '0%';
    }, 40);
  });
}

function initBenchmarksLab() {
  const btns = document.querySelectorAll('.benchmark-switch');
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => {
        b.classList.remove('active', 'btn-accent');
        b.classList.add('btn-outline');
      });
      btn.classList.add('active', 'btn-accent');
      btn.classList.remove('btn-outline');
      renderBenchmarks(btn.dataset.dataset);
    });
  });

  renderBenchmarks('snake');
}

/* --------------------------------------------------------------------------
   8. Deep-Dive Modal & Image Lightbox
   -------------------------------------------------------------------------- */
let currentModalProject = null;
let currentModalTab = 'overview';

function openProjectModal(projectId) {
  const proj = PROJECTS[projectId];
  const modal = document.getElementById('projectModal');
  const header = document.getElementById('modalHeader');
  if (!proj || !modal || !header) return;

  currentModalProject = proj;
  currentModalTab = 'overview';

  header.innerHTML = `
    <div class="project-num">${escapeHtml(proj.rank)}</div>
    <h2 id="modalTitle" style="font-family:var(--font-display);font-size:1.45rem;margin:0.35rem 0 0.35rem;">${escapeHtml(proj.title)}</h2>
    <p style="color:var(--text-2);font-size:0.94rem;">${escapeHtml(proj.subtitle)}</p>
    ${proj.github ? `<div style="margin-top:0.85rem;"><a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm">Open GitHub Repository ↗</a></div>` : ''}
  `;

  document.querySelectorAll('.modal-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.mtab === 'overview');
  });

  renderModalBody();
  const dialog = modal.querySelector('.modal-dialog');
  if (dialog) dialog.scrollTop = 0;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function renderModalBody() {
  const body = document.getElementById('modalBody');
  const proj = currentModalProject;
  if (!body || !proj) return;
  const dialog = document.querySelector('#projectModal .modal-dialog');
  if (dialog) dialog.scrollTop = 0;

  if (currentModalTab === 'overview') {
    body.innerHTML = `
      <div class="modal-box">
        <h4>Plain-English Summary</h4>
        <p>${escapeHtml(proj.overview.summary)}</p>
      </div>
      <div class="modal-box">
        <h4>How It Works Step by Step</h4>
        <ul>
          ${proj.overview.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      </div>
    `;
  } else if (currentModalTab === 'metrics') {
    body.innerHTML = `
      <div class="modal-grid-2">
        ${proj.benchmarks
          .map(
            (b) => `
          <div class="modal-box">
            <span class="preview-label">${escapeHtml(b.label)}</span>
            <h4 style="font-size:1.2rem;color:var(--accent);margin-bottom:0.3rem;">${escapeHtml(b.value)}</h4>
            <p>${escapeHtml(b.note)}</p>
          </div>`
          )
          .join('')}
      </div>
    `;
  } else if (currentModalTab === 'gallery') {
    if (!proj.gallery.length) {
      body.innerHTML = `
        <div class="modal-box">
          <h4>Interactive Route Visualization</h4>
          <p>This system runs a full multi-page web app with camera upload, AI truck scanning, and custom OpenStreetMap A* route computation. Close this window and select <strong>2. Smart Route Finder</strong> in the "How It Works" section to see the routing algorithm live.</p>
        </div>
      `;
    } else {
      body.innerHTML = `
        <div class="modal-gallery">
          ${proj.gallery
            .map(
              (g) => `
            <figure class="modal-img-card" data-lightbox="${escapeHtml(g.src)}" data-caption="${escapeHtml(g.caption)}">
              <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" decoding="async" />
              <figcaption>${escapeHtml(g.caption)}</figcaption>
            </figure>`
            )
            .join('')}
        </div>
      `;
      body.querySelectorAll('.modal-img-card').forEach((fig) => {
        fig.addEventListener('click', () => openLightbox(fig.dataset.lightbox, fig.dataset.caption));
      });
    }
  } else if (currentModalTab === 'files') {
    body.innerHTML = `
      <div class="modal-box">
        <h4>Verified Code Modules</h4>
        <ul>
          ${proj.modules
            .map((m) => `<li><code>${escapeHtml(m.file)}</code> — ${escapeHtml(m.desc)}</li>`)
            .join('')}
        </ul>
      </div>
    `;
  }
}

function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!lb || !img || !cap) return;
  img.src = src;
  img.alt = caption || 'Project preview';
  cap.textContent = caption || '';
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
}

function initModalAndLightbox() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const lb = document.getElementById('lightbox');
  const lbClose = document.getElementById('lightboxClose');

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.querySelectorAll('.modal-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.modal-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      currentModalTab = tab.dataset.mtab;
      renderModalBody();
    });
  });

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.dataset.lightbox, el.dataset.caption));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lb && lb.classList.contains('open')) closeLightbox();
      else if (modal && modal.classList.contains('open')) closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   9. Copy Contact Actions & Mobile Drawer
   -------------------------------------------------------------------------- */
function initCopyAndMobileNav() {
  const toast = document.getElementById('toast');
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied "${value}" to clipboard`);
      } catch {
        showToast(value);
      }
    });
  });

  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', closeDrawer);
    });

    document.addEventListener('click', (e) => {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && !menuBtn.contains(e.target)) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && drawer.classList.contains('open')) {
        closeDrawer();
      }
    }, { passive: true });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
