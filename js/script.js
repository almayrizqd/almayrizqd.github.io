document.addEventListener("DOMContentLoaded", () => {
  const data = portfolioData;

  // =====================================
  // TRANSLATIONS (EN / ID)
  // =====================================

  const translations = {
    en: {
      "nav-ide": "IDE & SHELL",
      "nav-experience": "EXPERIENCE",
      "nav-projects": "PROJECTS",
      "nav-expertise": "TOOLKIT",
      "nav-certs": "CERTS",
      "nav-contact": "LET'S TALK",

      "hero-status": "AVAILABLE FOR PROJECTS · 2026",
      "hero-cert-badge": "🏅 BNSP CERTIFIED FULLSTACK",
      "hero-hello": "HI, I'M",
      "hero-role": "WEB DEV.",
      "cta-terminal": "OPEN DEV TERMINAL",
      "cta-projects": "EXPLORE PROJECTS",
      "portrait-sub": "Fullstack · Gov & Product",

      "stat-experience-label": "YEARS OF EXPERIENCE",
      "stat-projects-label": "PROJECTS & CONTRIBUTIONS",
      "stat-technologies-label": "TECHNOLOGIES",

      "ide-index": "01 // INTERACTIVE WORKSPACE",
      "ide-title": "CODE IDE & LIVE TERMINAL",
      "ide-mode-split": "IDE + Terminal",
      "ide-mode-term": "Terminal Only",
      "ide-run": "Run file",
      "term-quick": "Quick run:",

      "experience-index": "02 // THE JOURNEY",
      "experience-title": "WORK HISTORY",

      "projects-index": "03 // SELECTED & SIDE WORK",
      "projects-title": "PROJECTS I BUILT",
      "filter-all": "ALL",
      "filter-personal": "PERSONAL",
      "filter-work": "CLIENT & GOV",
      "project-visit": "VISIT ↗",
      "project-private": "PRIVATE BUILD",
      "project-work-desc": "Production web platform delivered during role at",

      "expertise-index": "04 // WHAT I USE",
      "expertise-title": "MY TOOLKIT",
      "tools-unit": "TOOLS",
      "group-frontend": "FRONTEND",
      "group-backend": "BACKEND",
      "group-infra": "DATABASE & DEVOPS",
      "group-other": "OTHER TOOLS",

      "cert-index": "05 // CREDENTIALS",
      "cert-title": "CERTIFICATIONS",
      "cert-view": "VERIFY ↗",
      "cert-certified": "CERTIFIED",

      "contact-kicker": "06 // HAVE A PROJECT IN MIND?",
      "contact-title": "LET'S MAKE IT HAPPEN.",
      "contact-desc": "Open for fullstack roles, freelance web applications, and institutional systems.",
      "copy-btn": "COPY",
      "copied-toast": "Email copied to clipboard!",

      "footer-description": "DESIGNED & BUILT WITH PURPOSE.",
      "footer-back-top": "BACK TO TOP ↑",

      "social-instagram": "INSTAGRAM",
      "social-linkedin": "LINKEDIN",
      "social-upwork": "UPWORK",
      "social-whatsapp": "WHATSAPP"
    },

    id: {
      "nav-ide": "IDE & TERMINAL",
      "nav-experience": "PENGALAMAN",
      "nav-projects": "PROYEK",
      "nav-expertise": "KEAHLIAN",
      "nav-certs": "SERTIFIKASI",
      "nav-contact": "HUBUNGI SAYA",

      "hero-status": "TERSEDIA UNTUK PROYEK · 2026",
      "hero-cert-badge": "🏅 SERTIFIKASI BNSP FULLSTACK",
      "hero-hello": "HALO, SAYA",
      "hero-role": "WEB DEV.",
      "cta-terminal": "BUKA TERMINAL DEV",
      "cta-projects": "LIHAT PROYEK",
      "portrait-sub": "Fullstack · Gov & Produk",

      "stat-experience-label": "TAHUN PENGALAMAN",
      "stat-projects-label": "PROYEK & KONTRIBUSI",
      "stat-technologies-label": "TEKNOLOGI",

      "ide-index": "01 // RUANG KERJA INTERAKTIF",
      "ide-title": "IDE KODE & TERMINAL",
      "ide-mode-split": "IDE + Terminal",
      "ide-mode-term": "Terminal Saja",
      "ide-run": "Jalankan",
      "term-quick": "Perintah cepat:",

      "experience-index": "02 // PERJALANAN",
      "experience-title": "RIWAYAT KERJA",

      "projects-index": "03 // KARYA & PROYEK",
      "projects-title": "PROYEK PILIHAN",
      "filter-all": "SEMUA",
      "filter-personal": "PERSONAL",
      "filter-work": "KLIEN & INSTANSI",
      "project-visit": "BUKA ↗",
      "project-private": "PROYEK PERSONAL",
      "project-work-desc": "Platform web produksi yang dikembangkan bersama",

      "expertise-index": "04 // YANG SAYA GUNAKAN",
      "expertise-title": "PERANGKAT KERJA",
      "tools-unit": "TEKNOLOGI",
      "group-frontend": "FRONTEND",
      "group-backend": "BACKEND",
      "group-infra": "DATABASE & DEVOPS",
      "group-other": "ALAT LAINNYA",

      "cert-index": "05 // KREDENSIAL",
      "cert-title": "SERTIFIKASI",
      "cert-view": "LIHAT ↗",
      "cert-certified": "TERSERTIFIKASI",

      "contact-kicker": "06 // PUNYA IDE PROYEK?",
      "contact-title": "MARI WUJUDKAN BERSAMA.",
      "contact-desc": "Terbuka untuk posisi fullstack, pengembangan aplikasi web freelance, dan sistem kelembagaan.",
      "copy-btn": "SALIN",
      "copied-toast": "Email berhasil disalin!",

      "footer-description": "DIRANCANG & DIBANGUN DENGAN TUJUAN.",
      "footer-back-top": "KEMBALI KE ATAS ↑",

      "social-instagram": "INSTAGRAM",
      "social-linkedin": "LINKEDIN",
      "social-upwork": "UPWORK",
      "social-whatsapp": "WHATSAPP"
    }
  };

  // =====================================
  // STATE & HELPERS
  // =====================================

  let currentLanguage = localStorage.getItem("portfolio-language") || "en";
  if (!translations[currentLanguage]) currentLanguage = "en";

  const BACKDROPS = ["#2563EB", "#2DD4BF", "#FF6B6B", "#A3E635", "#1E293B"];
  let activeBackdrop = localStorage.getItem("portfolio-portrait-bg") || BACKDROPS[0];
  if (!BACKDROPS.includes(activeBackdrop)) activeBackdrop = BACKDROPS[0];

  let activeFile = "about.ts";
  let activeProjectFilter = "all";
  let statsAnimated = false;
  const commandHistory = [];
  let historyPointer = -1;

  function t(key) {
    return translations[currentLanguage][key] || key;
  }

  function localize(value) {
    if (value && typeof value === "object") {
      return value[currentLanguage] || value.en || "";
    }
    return value || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const toast = document.getElementById("zine-toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  // =====================================
  // TRANSLATIONS & PROFILE
  // =====================================

  function applyTranslations() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (t(key)) el.textContent = t(key);
    });

    const langBtn = document.getElementById("language-toggle");
    langBtn.textContent = currentLanguage === "en" ? "🇮🇩 ID" : "🇬🇧 EN";
  }

  function renderProfile() {
    const year = new Date().getFullYear();
    document.getElementById("hero-year").textContent = year;
    document.getElementById("current-year").textContent = year;

    document.getElementById("about-intro").textContent = localize(data.profile.aboutIntro);
    document.getElementById("about-description").textContent = localize(data.profile.aboutDescription);

    const emailEl = document.getElementById("contact-email");
    emailEl.href = `mailto:${data.profile.email}`;
    emailEl.textContent = `${data.profile.email} ↗`;

    const totalProjects = data.projects.length + data.personalProjects.length;

    setStatTarget("stat-experience", parseInt(data.statistics.experience, 10) || 3);
    setStatTarget("stat-projects", totalProjects);
    setStatTarget("stat-technologies", data.technologies.length);
  }

  function setStatTarget(id, num) {
    const el = document.getElementById(id);
    el.dataset.countTarget = String(num);
    if (statsAnimated) {
      el.textContent = `${num}+`;
    }
  }

  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ["stat-experience", "stat-projects", "stat-technologies"].forEach(id => {
      const el = document.getElementById(id);
      const target = parseInt(el.dataset.countTarget, 10) || 0;
      if (prefersReduced || target <= 1) {
        el.textContent = `${target}+`;
        return;
      }

      const duration = 700;
      const start = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.max(1, Math.round(eased * target));
        el.textContent = `${value}+`;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = `${target}+`;
      }
      requestAnimationFrame(step);
    });
  }

  // =====================================
  // PORTRAIT BACKDROP & SUBTLE 3D TILT
  // =====================================

  function setPortraitBackdrop(hex, persist = true) {
    const card = document.getElementById("portrait-card");
    activeBackdrop = hex;
    card.style.backgroundColor = hex;
    card.dataset.bg = hex;

    if (persist) {
      localStorage.setItem("portfolio-portrait-bg", hex);
    }

    document.querySelectorAll(".bg-swatch").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.bg === hex);
    });
  }

  function setupPortraitTilt() {
    const card = document.getElementById("portrait-card");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    card.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  }

  // =====================================
  // MARQUEE TICKER
  // =====================================

  function renderTicker() {
    const items = [...data.technologies, "FULLSTACK DEVELOPER", "BNSP CERTIFIED"];
    const chunk = items
      .map(item => `<span class="ticker-item"><span class="ticker-star">★</span>${escapeHtml(item)}</span>`)
      .join("");
    document.getElementById("ticker-track").innerHTML = chunk + chunk;
  }

  // =====================================
  // INTERACTIVE IDE (GENERATED FROM data.js)
  // =====================================

  function buildIdeFiles() {
    const expLines = [
      `[`,
      ...data.experiences.map((exp, i) => {
        const comma = i < data.experiences.length - 1 ? "," : "";
        return `  { <span class="tok-key">"company"</span>: <span class="tok-str">"${escapeHtml(exp.company)}"</span>, <span class="tok-key">"period"</span>: <span class="tok-num">"${escapeHtml(exp.period)}"</span>, <span class="tok-key">"projects"</span>: <span class="tok-num">${exp.projects.length}</span> }${comma}`;
      }),
      `]`
    ];

    const personalLines = data.personalProjects.map((proj, i) => {
      const comma = i < data.personalProjects.length - 1 ? "," : "";
      const stack = proj.technologies.map(tech => `<span class="tok-str">"${escapeHtml(tech)}"</span>`).join(", ");
      return `  { <span class="tok-key">name</span>: <span class="tok-str">"${escapeHtml(proj.name)}"</span>, <span class="tok-key">stack</span>: [${stack}] }${comma}`;
    });

    const certLines = [
      `<span class="tok-com"># Verified Credentials</span>`,
      ...data.certifications.map(
        c => `- <span class="tok-num">[${escapeHtml(c.year)}]</span> <span class="tok-str">${escapeHtml(c.name)}</span> — <span class="tok-key">${escapeHtml(c.issuer)}</span>`
      )
    ];

    const grouped = groupTechnologies(data.technologies);

    return {
      "about.ts": {
        lang: "TypeScript",
        icon: "TS",
        runCmd: "whoami",
        lines: [
          `<span class="tok-kw">export const</span> <span class="tok-var">developer</span> = {`,
          `  <span class="tok-key">name</span>: <span class="tok-str">"${escapeHtml(data.profile.name)}"</span>,`,
          `  <span class="tok-key">role</span>: <span class="tok-str">"${escapeHtml(data.profile.title)}"</span>,`,
          `  <span class="tok-key">since</span>: <span class="tok-num">${data.profile.experienceStartYear}</span>,`,
          `  <span class="tok-key">email</span>: <span class="tok-str">"${escapeHtml(data.profile.email)}"</span>,`,
          `  <span class="tok-key">mission</span>: <span class="tok-str">"${escapeHtml(localize(data.profile.aboutIntro))}"</span>`,
          `};`
        ]
      },
      "experience.json": {
        lang: "JSON",
        icon: "{}",
        runCmd: "experience",
        lines: expLines
      },
      "projects.js": {
        lang: "JavaScript",
        icon: "JS",
        runCmd: "projects",
        lines: [
          `<span class="tok-com">// Personal builds (${data.personalProjects.length}) + Work platforms (${data.projects.length})</span>`,
          `<span class="tok-kw">const</span> <span class="tok-var">personalProjects</span> = [`,
          ...personalLines,
          `];`
        ]
      },
      "stack.yml": {
        lang: "YAML",
        icon: "⚙",
        runCmd: "stack",
        lines: [
          `<span class="tok-key">frontend</span>: [<span class="tok-str">${grouped.frontend.map(escapeHtml).join(", ")}</span>]`,
          `<span class="tok-key">backend</span>: [<span class="tok-str">${grouped.backend.map(escapeHtml).join(", ")}</span>]`,
          `<span class="tok-key">database_devops</span>: [<span class="tok-str">${grouped.infra.map(escapeHtml).join(", ")}</span>]`
        ]
      },
      "credentials.md": {
        lang: "Markdown",
        icon: "MD",
        runCmd: "certs",
        lines: certLines
      }
    };
  }

  function renderIDE() {
    const files = buildIdeFiles();
    const fileListEl = document.getElementById("ide-file-list");

    fileListEl.innerHTML = Object.entries(files)
      .map(([name, meta]) => {
        const isActive = name === activeFile;
        return `
          <button type="button" class="ide-file-btn ${isActive ? "is-active" : ""}" data-file="${name}">
            <span>${meta.icon}</span>
            <span>${name}</span>
          </button>
        `;
      })
      .join("");

    const current = files[activeFile] || files["about.ts"];
    document.getElementById("active-filename").textContent = activeFile;
    document.getElementById("active-filelang").textContent = current.lang;

    document.getElementById("code-display").innerHTML = current.lines
      .map(
        (line, idx) => `
          <div class="code-line" style="--line-idx: ${idx};">
            <span class="line-num">${idx + 1}</span>
            <code>${line}</code>
          </div>
        `
      )
      .join("");

    fileListEl.querySelectorAll(".ide-file-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFile = btn.dataset.file;
        renderIDE();
      });
    });
  }

  // =====================================
  // INTERACTIVE TERMINAL
  // =====================================

  const TERMINAL_COMMANDS = [
    "help",
    "whoami",
    "experience",
    "projects",
    "stack",
    "certs",
    "contact",
    "socials",
    "lang",
    "bg",
    "clear"
  ];

  function initTerminalWelcome() {
    const log = document.getElementById("terminal-log");
    log.innerHTML = `
      <div class="terminal-welcome">
        Welcome to <span class="prompt-user">daffa@zine-dev</span>! Type <span class="tok-num">help</span>, click any command chip above, or run <span class="tok-var">bg</span> to cycle the portrait backdrop.
      </div>
    `;
  }

  function runTerminalCommand(rawInput) {
    const cmd = rawInput.trim().toLowerCase();
    if (!cmd) return;

    commandHistory.push(cmd);
    historyPointer = commandHistory.length;

    const log = document.getElementById("terminal-log");
    if (cmd === "clear") {
      initTerminalWelcome();
      return;
    }

    let reply = "";

    if (cmd === "help") {
      reply = "Available commands:\n  whoami | experience | projects | stack | certs | contact | lang | bg | clear\nTip: Use Up/Down arrows for history & Tab to autocomplete.";
    } else if (cmd === "whoami") {
      reply = `${data.profile.name} — ${data.profile.title} (since ${data.profile.experienceStartYear})\n${localize(data.profile.aboutIntro)}`;
    } else if (cmd === "experience") {
      reply = data.experiences
        .map(e => `[${e.period.padEnd(11)}] ${e.company} — ${localize(e.role)} (${e.projects.length} project${e.projects.length > 1 ? "s" : ""})`)
        .join("\n");
    } else if (cmd === "projects") {
      const personal = data.personalProjects.map(p => `★ ${p.name} [${p.technologies.join(", ")}]`).join("\n");
      const work = data.projects.map(p => `• ${p.name} (${p.company})`).join("\n");
      reply = `Personal:\n${personal}\n\nClient & Institutional:\n${work}`;
    } else if (cmd === "stack") {
      const g = groupTechnologies(data.technologies);
      reply = `Frontend : ${g.frontend.join(", ")}\nBackend  : ${g.backend.join(", ")}\nDB/Ops   : ${g.infra.join(", ")}`;
    } else if (cmd === "certs") {
      reply = data.certifications
        .map((c, idx) => `${idx + 1}. ${c.name} — ${c.issuer} (${c.year})`)
        .join("\n");
    } else if (cmd === "contact" || cmd === "socials") {
      const links = Object.entries(data.profile.socials)
        .filter(([, url]) => Boolean(url))
        .map(([key, url]) => `${key.padEnd(10)}: ${url}`)
        .join("\n");
      reply = `email     : ${data.profile.email}\n${links}`;
    } else if (cmd === "lang") {
      toggleLanguage();
      reply = `Switched language to ${currentLanguage.toUpperCase()}.`;
    } else if (cmd === "bg") {
      const nextIdx = (BACKDROPS.indexOf(activeBackdrop) + 1) % BACKDROPS.length;
      setPortraitBackdrop(BACKDROPS[nextIdx]);
      reply = `Updated portrait card backdrop to ${BACKDROPS[nextIdx]}!`;
    } else {
      reply = `zsh: command not found: ${cmd}\nType 'help' to list available commands.`;
    }

    const entry = document.createElement("div");
    entry.className = "terminal-entry";
    entry.innerHTML = `
      <div class="terminal-cmd-line">
        <span class="prompt-user">daffa@dev:~$</span>
        <span>${escapeHtml(cmd)}</span>
      </div>
      <pre class="terminal-out">${escapeHtml(reply)}</pre>
    `;
    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
  }

  // =====================================
  // EXPERIENCE
  // =====================================

  function renderExperience() {
    const colors = ["#A3E635", "#FBBF24", "#60A5FA", "#FF6B6B", "#2DD4BF"];
    const ordered = [...data.experiences].reverse();

    document.getElementById("experience-list").innerHTML = ordered
      .map((item, idx) => {
        const badgeColor = colors[idx % colors.length];
        return `
          <article class="experience-card">
            <div>
              <div class="exp-card-top">
                <span class="exp-num" style="background:${badgeColor};">#${String(idx + 1).padStart(2, "0")}</span>
                <span class="exp-period">${escapeHtml(item.period)}</span>
              </div>
              <h3>${escapeHtml(item.company)}</h3>
              <div class="exp-role">${escapeHtml(localize(item.role))}</div>
              <p class="exp-desc">${escapeHtml(localize(item.description))}</p>
            </div>
            <div class="exp-tags">
              ${item.projects
                .map(proj =>
                  proj.url
                    ? `<a href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer" class="exp-tag">${escapeHtml(proj.name)} ↗</a>`
                    : `<span class="exp-tag">${escapeHtml(proj.name)}</span>`
                )
                .join("")}
            </div>
          </article>
        `;
      })
      .join("");
  }

  // =====================================
  // FILTERABLE PROJECTS (PERSONAL + WORK)
  // =====================================

  function getCombinedProjects() {
    const personal = data.personalProjects.map((item, i) => ({
      name: item.name,
      type: "personal",
      badge: localize(item.category),
      color: ["#A3E635", "#FBBF24", "#C084FC"][i % 3],
      description: localize(item.description),
      image: item.image,
      url: item.url || "",
      tags: item.technologies || []
    }));

    const work = data.projects.map((item, i) => ({
      name: item.name,
      type: "work",
      badge: `${item.company} · ${item.period}`,
      color: ["#FF6B6B", "#60A5FA", "#2DD4BF", "#FBBF24"][i % 4],
      description: `${t("project-work-desc")} ${item.company}.`,
      image: item.image,
      url: item.url || "",
      tags: [item.company]
    }));

    return [...personal, ...work];
  }

  function updateProjectFilterLabels() {
    const personalCount = data.personalProjects.length;
    const workCount = data.projects.length;
    const allCount = personalCount + workCount;

    document.getElementById("filter-all").textContent = `${t("filter-all")} (${allCount})`;
    document.getElementById("filter-personal").textContent = `${t("filter-personal")} (${personalCount})`;
    document.getElementById("filter-work").textContent = `${t("filter-work")} (${workCount})`;
  }

  function renderProjects() {
    updateProjectFilterLabels();

    const combined = getCombinedProjects();
    const visible =
      activeProjectFilter === "all"
        ? combined
        : combined.filter(p => p.type === activeProjectFilter);

    document.getElementById("projects-grid").innerHTML = visible
      .map((item, idx) => {
        const isLink = Boolean(item.url);
        const actionMarkup = isLink
          ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="project-link-pill">${escapeHtml(t("project-visit"))}</a>`
          : `<span class="project-tag">${escapeHtml(t("project-private"))}</span>`;

        return `
          <article class="project-card" style="--card-idx: ${idx};">
            <div>
              <div class="project-media" style="background:${item.color};">
                <img
                  src="${escapeHtml(item.image)}"
                  alt="Preview ${escapeHtml(item.name)}"
                  loading="lazy"
                  onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
                >
                <div class="project-fallback halftone-bg" style="background-color:${item.color};">
                  <span>${escapeHtml(item.name)}</span>
                </div>
                <span class="project-badge" style="background:${item.color};">${escapeHtml(item.badge)}</span>
              </div>

              <div class="project-body">
                <div class="project-title-row">
                  <h3>${escapeHtml(item.name)}</h3>
                  ${
                    isLink
                      ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="project-arrow" aria-label="Open ${escapeHtml(item.name)}">↗</a>`
                      : `<span class="project-arrow" aria-hidden="true">✦</span>`
                  }
                </div>
                <p class="project-desc">${escapeHtml(item.description)}</p>
              </div>
            </div>

            <div class="project-footer">
              <div class="project-tags">
                ${item.tags.map(tag => `<span class="project-tag">${escapeHtml(tag)}</span>`).join("")}
              </div>
              ${actionMarkup}
            </div>
          </article>
        `;
      })
      .join("");
  }

  // =====================================
  // TOOLKIT STICKER WALL
  // =====================================

  function groupTechnologies(techList) {
    const frontendSet = new Set(["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Vue.js", "Nuxt.js", "Tailwind CSS"]);
    const backendSet = new Set(["PHP", "Laravel", "Node.js", "Express.js", "Go", "Python"]);
    const infraSet = new Set(["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Redis", "Docker", "Nginx", "Linux", "Git"]);

    const groups = { frontend: [], backend: [], infra: [], other: [] };

    techList.forEach(tech => {
      if (frontendSet.has(tech)) groups.frontend.push(tech);
      else if (backendSet.has(tech)) groups.backend.push(tech);
      else if (infraSet.has(tech)) groups.infra.push(tech);
      else groups.other.push(tech);
    });

    return groups;
  }

  function renderTechnologies() {
    document.getElementById("toolkit-count").textContent = `${data.technologies.length} ${t("tools-unit")}`;
    const groups = groupTechnologies(data.technologies);

    const sections = [
      { key: "frontend", label: t("group-frontend"), colors: ["#FBBF24", "#A3E635", "#FEF7DC"] },
      { key: "backend", label: t("group-backend"), colors: ["#FF6B6B", "#2DD4BF"] },
      { key: "infra", label: t("group-infra"), colors: ["#60A5FA", "#C084FC", "#E2E8F0"] },
      { key: "other", label: t("group-other"), colors: ["#FEF7DC", "#A3E635"] }
    ].filter(sec => groups[sec.key].length > 0);

    document.getElementById("tech-list").innerHTML = sections
      .map(sec => `
        <div>
          <div class="toolkit-group-label">${escapeHtml(sec.label)}</div>
          <div class="sticker-wall">
            ${groups[sec.key]
              .map((tech, i) => {
                const bg = sec.colors[i % sec.colors.length];
                return `<span class="tech-sticker" style="background:${bg};">${escapeHtml(tech)}</span>`;
              })
              .join("")}
          </div>
        </div>
      `)
      .join("");
  }

  // =====================================
  // CERTIFICATIONS & SOCIALS
  // =====================================

  function renderCertifications() {
    const accents = ["#A3E635", "#FBBF24", "#60A5FA", "#2DD4BF"];

    document.getElementById("certification-list").innerHTML = data.certifications
      .map((item, idx) => {
        const accent = accents[idx % accents.length];
        return `
          <article class="cert-item">
            <div>
              <div class="cert-meta" style="color:${accent};">${escapeHtml(item.year)} · ${escapeHtml(item.issuer)}</div>
              <h3>${escapeHtml(item.name)}</h3>
            </div>
            ${
              item.url
                ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="cert-link" style="background:${accent};">${escapeHtml(t("cert-view"))}</a>`
                : `<span class="cert-link" style="background:${accent};">${escapeHtml(t("cert-certified"))}</span>`
            }
          </article>
        `;
      })
      .join("");
  }

  function renderSocials() {
    const socialLabels = {
      linkedin: "social-linkedin",
      upwork: "social-upwork",
      instagram: "social-instagram",
      whatsapp: "social-whatsapp"
    };

    document.getElementById("contact-socials").innerHTML = Object.entries(socialLabels)
      .filter(([key]) => data.profile.socials[key])
      .map(
        ([key, labelKey]) => `
          <a href="${escapeHtml(data.profile.socials[key])}" target="_blank" rel="noopener noreferrer" class="social-pill">
            ${escapeHtml(t(labelKey))} ↗
          </a>
        `
      )
      .join("");
  }

  // =====================================
  // SCROLL REVEAL, PROGRESS & ACTIVE NAV
  // =====================================

  function setupScrollEffects() {
    const progressEl = document.getElementById("scroll-progress");
    const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
    const observedSections = navLinks
      .map(link => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    function updateScrollUI() {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      progressEl.style.width = `${pct}%`;

      let currentId = "";
      observedSections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top <= 160) currentId = `#${sec.id}`;
      });
      navLinks.forEach(link => {
        link.classList.toggle("is-current", link.getAttribute("href") === currentId);
      });
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

    const statsEl = document.getElementById("statistics");
    const statsObserver = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          animateStats();
          statsObserver.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    statsObserver.observe(statsEl);
  }

  // =====================================
  // RENDER ALL & EVENT BINDINGS
  // =====================================

  function renderPortfolio() {
    applyTranslations();
    renderProfile();
    renderTicker();
    renderIDE();
    renderExperience();
    renderProjects();
    renderTechnologies();
    renderCertifications();
    renderSocials();
  }

  function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "id" : "en";
    localStorage.setItem("portfolio-language", currentLanguage);
    renderPortfolio();
  }

  document.getElementById("language-toggle").addEventListener("click", toggleLanguage);

  // Portrait BG swatches
  document.querySelectorAll(".bg-swatch").forEach(btn => {
    btn.addEventListener("click", () => setPortraitBackdrop(btn.dataset.bg));
  });

  // Jump to terminal CTA
  document.getElementById("jump-terminal-btn").addEventListener("click", () => {
    document.getElementById("ide").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("terminal-input").focus(), 420);
  });

  // IDE view modes
  const ideEditorPane = document.getElementById("ide-editor-pane");
  const modeSplitBtn = document.getElementById("mode-split");
  const modeTermBtn = document.getElementById("mode-term");

  modeSplitBtn.addEventListener("click", () => {
    ideEditorPane.classList.remove("is-hidden");
    modeSplitBtn.classList.add("is-active");
    modeTermBtn.classList.remove("is-active");
  });

  modeTermBtn.addEventListener("click", () => {
    ideEditorPane.classList.add("is-hidden");
    modeTermBtn.classList.add("is-active");
    modeSplitBtn.classList.remove("is-active");
    document.getElementById("terminal-input").focus();
  });

  // Run active file in terminal
  document.getElementById("run-active-file").addEventListener("click", () => {
    const files = buildIdeFiles();
    const cmd = files[activeFile]?.runCmd || "whoami";
    runTerminalCommand(cmd);
  });

  // Terminal form + history + tab autocomplete
  const termInput = document.getElementById("terminal-input");
  document.getElementById("terminal-form").addEventListener("submit", e => {
    e.preventDefault();
    runTerminalCommand(termInput.value);
    termInput.value = "";
  });

  termInput.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") {
      if (commandHistory.length && historyPointer > 0) {
        e.preventDefault();
        historyPointer -= 1;
        termInput.value = commandHistory[historyPointer];
      }
    } else if (e.key === "ArrowDown") {
      if (commandHistory.length && historyPointer < commandHistory.length - 1) {
        e.preventDefault();
        historyPointer += 1;
        termInput.value = commandHistory[historyPointer];
      } else {
        historyPointer = commandHistory.length;
        termInput.value = "";
      }
    } else if (e.key === "Tab") {
      const partial = termInput.value.trim().toLowerCase();
      if (!partial) return;
      const match = TERMINAL_COMMANDS.find(c => c.startsWith(partial));
      if (match) {
        e.preventDefault();
        termInput.value = match;
      }
    }
  });

  document.querySelectorAll(".term-chip").forEach(btn => {
    btn.addEventListener("click", () => runTerminalCommand(btn.dataset.cmd));
  });

  // Project filter buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeProjectFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach(b => {
        b.classList.toggle("is-active", b.dataset.filter === activeProjectFilter);
      });
      renderProjects();
    });
  });

  // Copy email button
  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(data.profile.email);
      showToast(t("copied-toast"));
    } catch {
      showToast(data.profile.email);
    }
  });

  // Mobile drawer navigation
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function closeDrawer() {
    mobileDrawer.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileDrawer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeDrawer();
  });

  // =====================================
  // BOOTSTRAP
  // =====================================

  setPortraitBackdrop(activeBackdrop, false);
  setupPortraitTilt();
  initTerminalWelcome();
  renderPortfolio();
  setupScrollEffects();
});
