/**
 * Portfolio Interactive JavaScript
 * Prashanth Kumar Kavuri — Software Developer Portfolio
 * Centered Top Navigation · Active Scrollspy · Grok-Ready Realistic Chatbot
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. THEME MANAGEMENT WITH LOCALSTORAGE ───────────────────── */
  const themeToggle = document.getElementById('themeToggle');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

  const applyTheme = (isDark) => {
    if (isDark) {
      document.documentElement.classList.add('dark-mode');
      document.documentElement.classList.remove('light-mode');
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.documentElement.classList.add('light-mode');
      document.documentElement.classList.remove('dark-mode');
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  };

  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    applyTheme(savedTheme === 'dark');
  } else {
    applyTheme(prefersDarkScheme.matches);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isCurrentlyDark = document.documentElement.classList.contains('dark-mode');
      const nextIsDark = !isCurrentlyDark;
      applyTheme(nextIsDark);
      localStorage.setItem('portfolio-theme', nextIsDark ? 'dark' : 'light');
    });
  }

  /* ── 2. MOBILE TOP NAVIGATION & DROPDOWN ─────────────────────── */
  const mobileHamburger = document.getElementById('mobileHamburger');
  const navMenu = document.getElementById('navMenu');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMobileNav = () => {
    if (navMenu) navMenu.classList.remove('open');
    if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('active');
    if (mobileHamburger) mobileHamburger.setAttribute('aria-expanded', 'false');
  };

  const openMobileNav = () => {
    if (navMenu) navMenu.classList.add('open');
    if (mobileNavBackdrop) mobileNavBackdrop.classList.add('active');
    if (mobileHamburger) mobileHamburger.setAttribute('aria-expanded', 'true');
  };

  if (mobileHamburger) {
    mobileHamburger.addEventListener('click', () => {
      const isOpen = navMenu && navMenu.classList.contains('open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileNavBackdrop) {
    mobileNavBackdrop.addEventListener('click', closeMobileNav);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav();
      if (chatWindow && chatWindow.classList.contains('open')) {
        closeChatWindow();
      }
    }
  });

  /* ── 3. SCROLLSPY / ACTIVE NAV LINK HIGHLIGHTER ─────────────── */
  const sections = document.querySelectorAll('.page-section[id]');
  const updateActiveSection = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    let currentId = 'home';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 130;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const linkSection = link.getAttribute('data-section');
      if (linkSection === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveSection, { passive: true });
  updateActiveSection();

  /* ── 4. RESUME DOWNLOAD TRIGGER LOGGING ─────────────────────── */
  const downloadResumeBtn = document.getElementById('downloadResumeHeroBtn');
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', () => {
      console.log('Downloading Prashanth Kumar Kavuri resume...');
    });
  }

  /* ── 5. SUBTLE AMBIENT CANVAS PARTICLES ─────────────────────── */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('particles-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let W, H;
    const particles = [];
    const particleCount = 20;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const rand = (min, max) => Math.random() * (max - min) + min;
    const isDarkMode = () => document.documentElement.classList.contains('dark-mode');

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(1.0, 2.0),
        vx: rand(-0.04, 0.04),
        vy: rand(-0.08, -0.02),
        alpha: rand(0.1, 0.25),
        dA: rand(0.002, 0.004) * (Math.random() < 0.5 ? 1 : -1)
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, W, H);
      const isDark = isDarkMode();
      const rgb = isDark ? '148, 163, 184' : '37, 99, 235';

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.dA;

        if (p.alpha <= 0.05 || p.alpha >= 0.3) p.dA *= -1;
        if (p.y < -10) { p.y = H + 5; p.x = rand(0, W); }
        if (p.x < -10) p.x = W + 5;
        if (p.x > W + 10) p.x = -5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha * (isDark ? 0.8 : 0.4)})`;
        ctx.fill();
      });

      requestAnimationFrame(drawParticles);
    };

    drawParticles();
  }

  /* ── 6. REALISTIC CHATBOT (GROK API READY + LOCAL ENGINE) ───── */
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatCloseBtn = document.getElementById('chatCloseBtn');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const quickChips = document.querySelectorAll('.quick-chip');
  const apiConfigToggle = document.getElementById('apiConfigToggle');
  const grokApiDrawer = document.getElementById('grokApiDrawer');
  const grokApiKeyInput = document.getElementById('grokApiKeyInput');
  const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
  const chatEngineStatus = document.getElementById('chatEngineStatus');

  // Load existing Grok API Key from localStorage
  let grokApiKey = localStorage.getItem('grok_api_key') || '';
  if (grokApiKeyInput && grokApiKey) {
    grokApiKeyInput.value = grokApiKey;
    if (chatEngineStatus) chatEngineStatus.textContent = 'Grok AI Enabled';
  }

  // Toggle API settings drawer
  if (apiConfigToggle && grokApiDrawer) {
    apiConfigToggle.addEventListener('click', () => {
      grokApiDrawer.classList.toggle('open');
    });
  }

  if (saveApiKeyBtn && grokApiKeyInput) {
    saveApiKeyBtn.addEventListener('click', () => {
      const key = grokApiKeyInput.value.trim();
      grokApiKey = key;
      if (key) {
        localStorage.setItem('grok_api_key', key);
        if (chatEngineStatus) chatEngineStatus.textContent = 'Grok AI Enabled';
        appendChatMessage("Grok API Key saved! Live AI generation is now active.", 'bot');
      } else {
        localStorage.removeItem('grok_api_key');
        if (chatEngineStatus) chatEngineStatus.textContent = 'Verified Resume Assistant';
        appendChatMessage("API Key removed. Reverted to verified local resume engine.", 'bot');
      }
      if (grokApiDrawer) grokApiDrawer.classList.remove('open');
    });
  }

  // Toggle chat window
  const openChatWindow = () => {
    if (chatWindow) chatWindow.classList.add('open');
    if (chatbotToggle) chatbotToggle.classList.add('active');
    setTimeout(() => { if (chatInput) chatInput.focus(); }, 150);
  };

  const closeChatWindow = () => {
    if (chatWindow) chatWindow.classList.remove('open');
    if (chatbotToggle) chatbotToggle.classList.remove('active');
  };

  if (chatbotToggle) {
    chatbotToggle.addEventListener('click', () => {
      const isOpen = chatWindow && chatWindow.classList.contains('open');
      if (isOpen) {
        closeChatWindow();
      } else {
        openChatWindow();
      }
    });
  }

  if (chatCloseBtn) {
    chatCloseBtn.addEventListener('click', closeChatWindow);
  }

  // Resume Knowledge Base exclusively focused on Prashanth Kumar Kavuri
  const RESUME_SYSTEM_PROMPT = `You are the interactive portfolio assistant for Prashanth Kumar Kavuri. Answer accurately and do not invent experience, tools, metrics, or project features.
- Location: Hyderabad, India.
- Education: B.Tech in Computer Science and Engineering (AI & ML), Marri Laxman Reddy Institute of Technology and Management, Hyderabad; Sep 2023–May 2027; CGPA 8.2/10.
- Career focus: entry-level Software Developer / Java Developer roles.
- Internship: Java Full Stack Developer Intern, Infosys Springboard Virtual Internship 7.0 (Jun–Aug 2026). Resume-listed work: RBAC and JWT access control for 1,000+ users; testing and validating 20+ REST APIs; developing 15+ backend features/services with PostgreSQL; reported 20% improvement in data retrieval time; Git-based development and debugging.
- Skills: Java, SQL, Python, JavaScript, Spring Boot, Spring Security, React.js, FastAPI, HTML5, CSS3, REST APIs, MySQL, PostgreSQL, Git, GitHub, VS Code, Docker; concepts include OOP, DSA, RBAC, and JWT.
- Projects:
  1. Traffic Route Optimization (Sep–Oct 2026): React/Vite frontend and FastAPI backend; Leaflet, OpenStreetMap, Stadia Maps, Valhalla with OSRM fallback; evaluates Dijkstra, A*, classical genetic algorithm, QIGA, and QUBO on the Sioux Falls benchmark. Congestion estimates use deterministic BPR/heuristics, not a trained XGBoost model or live traffic feed. PostgreSQL/PostGIS persistence is planned, not an active runtime feature.
  2. Cloud Security Monitoring System / SentinelCore SecureOps (Jun–Aug 2026): Java 17, Spring Boot, React, PostgreSQL; session-based authentication, BCrypt password hashing, RBAC with 9 roles and 20 permissions, and centralized audit logging. Do not describe this project as JWT-based or Redis-backed.
- Awards: Google Student Ambassador; represented Google initiatives on campus and helped build student engagement and partnerships with three campus organizations.
- Certifications: Pearson MePro Level 10 (2 October 2026); NPTEL Programming in Java (2025); AWS Academy Cloud Foundations (2025).
- GitHub: github.com/kavuriprashanth. LinkedIn: linkedin.com/in/kavuriprashanth. Email: prashanthkavuri786@gmail.com.
Keep answers clear, recruiter-friendly, and transparent about the difference between internship work and personal projects.`;

  // Local knowledge base for instantaneous realistic fallback
  const LOCAL_KB = [
    { k: ['hi', 'hello', 'hey', 'who are you', 'what can you do', 'help'], a: "Hello! I'm Prashanth's portfolio assistant. Ask me about his education, Infosys internship, skills, or featured projects." },
    { k: ['skill', 'skills', 'tech stack', 'technologies', 'programming', 'languages'], a: "Skills: Java, SQL, Python, JavaScript; Spring Boot, Spring Security, React.js, FastAPI, HTML5, CSS3, REST APIs; MySQL and PostgreSQL; Git, GitHub, VS Code, and Docker." },
    { k: ['java', 'spring', 'spring boot', 'backend'], a: "Prashanth's backend skills include Java, Spring Boot, Spring Security, REST APIs, SQL, and PostgreSQL. He has also worked with React.js and FastAPI." },
    { k: ['experience', 'work experience', 'internship', 'infosys', 'springboard'], a: "Prashanth was a Java Full Stack Developer Intern at Infosys Springboard Virtual Internship 7.0 (Jun–Aug 2026). His resume lists RBAC/JWT work for 1,000+ users, testing 20+ REST APIs, 15+ backend features/services, PostgreSQL integration, and a reported 20% data-retrieval improvement." },
    { k: ['project', 'projects', 'featured projects'], a: "The featured projects are Traffic Route Optimization and Cloud Security Monitoring System (SentinelCore SecureOps). Their GitHub repositories are linked on this page." },
    { k: ['sentinel', 'security project', 'secureops', 'cloud security', 'incident'], a: "SentinelCore SecureOps is a Java 17, Spring Boot, React, and PostgreSQL security monitoring application. It uses session-based authentication, BCrypt password hashing, RBAC with 9 roles and 20 permissions, and centralized audit logging." },
    { k: ['traffic', 'route', 'quantum', 'optimization', 'dijkstra', 'qiga'], a: "Traffic Route Optimization uses a React/Vite frontend and FastAPI backend. It compares Dijkstra, A*, classical genetic algorithm, QIGA, and QUBO on the Sioux Falls benchmark. Congestion estimates are deterministic BPR/heuristic estimates, not live traffic or trained XGBoost predictions." },
    { k: ['achievement', 'achievements', 'awards', 'ambassador'], a: "Prashanth is a Google Student Ambassador. He represented Google initiatives on campus, encouraged student engagement, and helped establish partnerships with three campus organizations." },
    { k: ['education', 'college', 'degree', 'cgpa', 'university', 'btech', 'mlritm'], a: "Prashanth is pursuing a B.Tech in Computer Science and Engineering (AI & ML) at Marri Laxman Reddy Institute of Technology and Management, Hyderabad (Sep 2023–May 2027), with a CGPA of 8.2/10." },
    { k: ['certification', 'certifications', 'nptel', 'aws', 'pearson'], a: "Certifications: Pearson MePro Level 10 (2 October 2026), NPTEL Programming in Java (2025), and AWS Academy Cloud Foundations (2025)." },
    { k: ['contact', 'email', 'reach', 'linkedin', 'github', 'hire', 'location'], a: "Email: prashanthkavuri786@gmail.com | Location: Hyderabad, India | LinkedIn: linkedin.com/in/kavuriprashanth | GitHub: github.com/kavuriprashanth." },
    { k: ['resume', 'cv', 'download resume'], a: "Use the Download Resume button in the Home or Contact section to access Prashanth's resume." }
  ];

  const defaultBotReply = "I can answer questions regarding Prashanth's Java backend skills, Infosys Springboard internship, cloud security & routing projects, or education at MLRITM!";

  const normalizeText = (text) => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

  const getLocalBotResponse = (question) => {
    const qNorm = normalizeText(question);
    if (!qNorm) return defaultBotReply;

    let bestMatch = null;
    let highestScore = 0;

    for (const item of LOCAL_KB) {
      for (const keyword of item.k) {
        const kNorm = normalizeText(keyword);
        let score = 0;

        if (qNorm === kNorm) {
          score = 1000 + kNorm.length;
        } else if (qNorm.includes(kNorm)) {
          score = 100 + kNorm.length;
        } else {
          const qWords = qNorm.split(' ');
          const kWords = kNorm.split(' ');
          const matches = kWords.filter(w => qWords.includes(w)).length;
          if (matches === kWords.length && matches > 0) {
            score = 50 + matches * 10;
          }
        }

        if (score > highestScore) {
          highestScore = score;
          bestMatch = item.a;
        }
      }
    }

    return highestScore >= 50 ? bestMatch : defaultBotReply;
  };

  const appendChatMessage = (text, sender) => {
    if (!chatMessages) return;
    const msgEl = document.createElement('div');
    msgEl.className = `chat-msg ${sender === 'user' ? 'user-msg' : 'bot-msg'}`;
    msgEl.innerText = text;
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return msgEl;
  };

  // Call xAI Grok API if key is present
  const callGrokApi = async (userPrompt) => {
    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${grokApiKey}`
      },
      body: JSON.stringify({
        model: 'grok-beta',
        messages: [
          { role: 'system', content: RESUME_SYSTEM_PROMPT },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.3
      })
    });

    if (!response.ok) {
      throw new Error(`Grok API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || getLocalBotResponse(userPrompt);
  };

  const handleUserMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    appendChatMessage(trimmed, 'user');
    if (chatInput) chatInput.value = '';

    // Show typing status
    const typingIndicator = appendChatMessage("Typing...", 'bot');

    try {
      if (grokApiKey) {
        const grokReply = await callGrokApi(trimmed);
        if (typingIndicator) typingIndicator.remove();
        appendChatMessage(grokReply, 'bot');
      } else {
        // Fallback to local verified engine
        setTimeout(() => {
          if (typingIndicator) typingIndicator.remove();
          const localReply = getLocalBotResponse(trimmed);
          appendChatMessage(localReply, 'bot');
        }, 220);
      }
    } catch (err) {
      console.warn('Grok API invocation failed, falling back to local engine:', err);
      if (typingIndicator) typingIndicator.remove();
      const localReply = getLocalBotResponse(trimmed);
      appendChatMessage(localReply, 'bot');
    }
  };

  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (chatInput) handleUserMessage(chatInput.value);
    });
  }

  quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-question');
      if (q) handleUserMessage(q);
    });
  });

});
