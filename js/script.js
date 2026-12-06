
document.addEventListener("DOMContentLoaded", () => {

  const data = portfolioData;

  // =====================================
  // TRANSLATIONS
  // =====================================

  const translations = {
    en: {
      "nav-about": "ABOUT",
      "nav-experience": "EXPERIENCE",
      "nav-projects": "PROJECTS",
      "nav-expertise": "EXPERTISE",
      "nav-contact": "LET'S TALK",

      "hero-kicker": "<span>FULLSTACK</span><br>WEB DEVELOPER",
      "scroll-cue": "SCROLL TO EXPLORE <span>↓</span>",

      "about-index": "01 / WHO AM I?",
      "about-label": "ABOUT",
      "about-title": 'ABOUT<span class="heading-period">.</span>',
      "about-link": "LET'S KEEP IN TOUCH",

      "stats-index": "02 / THE NUMBERS",
      "stats-label": "AT A GLANCE",
      "stat-experience-label": "YEARS OF<br>EXPERIENCE",
      "stat-projects-label": "PROJECTS &<br>CONTRIBUTIONS",
      "stat-technologies-label": "TECHNOLOGIES",

      "experience-index": "03 / THE JOURNEY",
      "experience-label": "EXPERIENCE",
      "experience-title": 'WORK<br>HISTORY<span class="heading-period">.</span>',

      "projects-index": "04 / SELECTED WORK",
      "projects-label": "PROJECTS",
      "projects-title": 'SELECTED<br>WORK<span class="heading-period">.</span>',

      "personal-index": "05 / SIDE PROJECTS",
      "personal-label": "PERSONAL PROJECTS",
      "personal-kicker": "BUILT WITH CURIOSITY",
      "personal-title": 'THINGS<br>I BUILT<span class="heading-period">.</span>',

      "expertise-index": "06 / WHAT I USE",
      "expertise-label": "EXPERTISE",
      "expertise-title": 'MY<br>TOOLKIT<span class="heading-period">.</span>',

      "cert-index": "07 / CREDENTIALS",
      "cert-label": "CERTIFICATIONS",
      "cert-kicker": "CONTINUOUS LEARNING",
      "cert-title": 'MY<br>CERTIFI<span class="heading-period">.</span>',
      "cert-view": "VIEW CREDENTIAL ↗",
      "cert-certified": "CERTIFIED",

      "contact-index": "08 / GET IN TOUCH",
      "contact-label": "CONTACT",
      "contact-kicker": "HAVE A PROJECT IN MIND?",
      "contact-title": 'LET\'S<br>MAKE IT<br>HAPPEN<span class="heading-period">.</span>',
      "contact-button": "LET'S TALK",

      "footer-description": "DESIGNED & BUILT WITH PURPOSE.",
      "footer-back-top": "BACK TO TOP ↑",

      "project-fallback": "PROJECT",
      "personal-fallback": "PERSONAL PROJECT",

      "social-instagram": "INSTAGRAM",
      "social-linkedin": "LINKEDIN",
      "social-upwork": "UPWORK",
      "social-whatsapp": "WHATSAPP",

      "project-explore": "EXPLORE PROJECT ↗",
      "project-private": "PERSONAL PROJECT"
    },

    id: {
      "nav-about": "TENTANG",
      "nav-experience": "PENGALAMAN",
      "nav-projects": "PROYEK",
      "nav-expertise": "KEAHLIAN",
      "nav-contact": "HUBUNGI SAYA",

      "hero-kicker": "<span>FULLSTACK</span><br>PENGEMBANG WEB",
      "scroll-cue": "GULIR UNTUK MENJELAJAHI <span>↓</span>",

      "about-index": "01 / SIAPA SAYA?",
      "about-label": "TENTANG",
      "about-title": 'TENTANG<span class="heading-period">.</span>',
      "about-link": "MARI TERHUBUNG",

      "stats-index": "02 / ANGKA-ANGKA",
      "stats-label": "SEKILAS",
      "stat-experience-label": "TAHUN<br>PENGALAMAN",
      "stat-projects-label": "PROYEK &<br>KONTRIBUSI",
      "stat-technologies-label": "TEKNOLOGI",

      "experience-index": "03 / PERJALANAN",
      "experience-label": "PENGALAMAN",
      "experience-title": 'RIWAYAT<br>KERJA<span class="heading-period">.</span>',

      "projects-index": "04 / KARYA PILIHAN",
      "projects-label": "PROYEK",
      "projects-title": 'KARYA<br>PILIHAN<span class="heading-period">.</span>',

      "personal-index": "05 / PROYEK SAMPINGAN",
      "personal-label": "PROYEK PERSONAL",
      "personal-kicker": "DIBANGUN DENGAN RASA INGIN TAHU",
      "personal-title": 'HAL YANG<br>SAYA BANGUN<span class="heading-period">.</span>',

      "expertise-index": "06 / YANG SAYA GUNAKAN",
      "expertise-label": "KEAHLIAN",
      "expertise-title": 'PERANGKAT<br>KERJA SAYA<span class="heading-period">.</span>',

      "cert-index": "07 / KREDENSIAL",
      "cert-label": "SERTIFIKASI",
      "cert-kicker": "TERUS BELAJAR",
      "cert-title": 'SERTIFI<br>KASI<span class="heading-period">.</span>',
      "cert-view": "LIHAT SERTIFIKAT ↗",
      "cert-certified": "TERSERTIFIKASI",

      "contact-index": "08 / HUBUNGI SAYA",
      "contact-label": "KONTAK",
      "contact-kicker": "PUNYA IDE PROYEK?",
      "contact-title": 'MARI<br>WUJUDKAN<br>BERSAMA<span class="heading-period">.</span>',
      "contact-button": "HUBUNGI SAYA",

      "footer-description": "DIRANCANG & DIBANGUN DENGAN TUJUAN.",
      "footer-back-top": "KEMBALI KE ATAS ↑",

      "project-fallback": "PROYEK",
      "personal-fallback": "PROYEK PERSONAL",

      "social-instagram": "INSTAGRAM",
      "social-linkedin": "LINKEDIN",
      "social-upwork": "UPWORK",
      "social-whatsapp": "WHATSAPP",

      "project-explore": "LIHAT PROYEK ↗",
      "project-private": "PROYEK PERSONAL"
    }
  };


  // =====================================
  // LANGUAGE STATE
  // =====================================

  let currentLanguage =
    localStorage.getItem("portfolio-language") || "en";

  if (!translations[currentLanguage]) {
    currentLanguage = "en";
  }

  function t(key) {
    return translations[currentLanguage][key] || key;
  }

  function localize(value) {
    if (value && typeof value === "object") {
      return value[currentLanguage] || value.en || "";
    }

    return value || "";
  }


  // =====================================
  // APPLY STATIC TRANSLATIONS
  // =====================================

  function applyTranslations() {
    const languageButton = document.getElementById("language-toggle");

    languageButton.innerHTML = currentLanguage === "en"
      ? '<span class="language-flag">🇮🇩</span><span class="language-code">ID</span>'
      : '<span class="language-flag">🇬🇧</span><span class="language-code">EN</span>';

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {

      const key = element.dataset.i18n;

      if (t(key)) {
        element.textContent = t(key);
      }

    });

    document.querySelectorAll("[data-i18n-html]").forEach(element => {

      const key = element.dataset.i18nHtml;

      if (t(key)) {
        element.innerHTML = t(key);
      }

    });

    document.getElementById("language-toggle").textContent =
      currentLanguage === "en" ? "ID" : "EN";

  }


  // =====================================
  // PROFILE & STATISTICS
  // =====================================

  function renderProfile() {

    document.getElementById("about-intro").textContent =
      localize(data.profile.aboutIntro);

    document.getElementById("about-description").textContent =
      localize(data.profile.aboutDescription);

    document.getElementById("contact-email").href =
      `mailto:${data.profile.email}`;

    document.getElementById("contact-email").textContent =
      `${data.profile.email} ↗`;

    document.getElementById("stat-experience").textContent =
      data.statistics.experience;

    document.getElementById("stat-projects").textContent =
      data.statistics.projects;

    document.getElementById("stat-technologies").textContent =
      data.statistics.technologies;

    document.getElementById("current-year").textContent =
      new Date().getFullYear();

  }


  // =====================================
  // EXPERIENCE
  // =====================================

  function renderExperience() {

    document.getElementById("experience-list").innerHTML =
      data.experiences.map((item, index) => `

        <article class="experience-row">

          <span class="row-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <div class="experience-main">

            <h3>${item.company}</h3>

            <p>
              ${localize(item.role)} · ${localize(item.description)}
            </p>

            <div class="tag-list">
              ${item.projects.map(project =>
        `<span>${project.name}</span>`
      ).join("")}
            </div>

          </div>

          <span class="row-period">${item.period}</span>

        </article>

      `).join("");

  }


  // =====================================
  // SELECTED WORK
  // =====================================

  function renderProjects() {

    document.getElementById("project-grid").innerHTML =
      data.projects.map((item, index) => `

        <a
          href="${item.url || '#'}"
          class="project-card ${item.url ? 'project-card-link' : ''}"
          ${item.url ? 'target="_blank" rel="noopener noreferrer"' : ''}
          ${!item.url ? 'aria-disabled="true"' : ''}
          aria-label="${item.name}"
        >

          <div class="project-image">

            <img
              src="${item.image}"
              alt="Preview ${item.name}"
              loading="lazy"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='grid'"
            >

            <div class="project-image-fallback">
              <span>
                ${t("project-fallback")} ${String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <span class="project-image-number">
              ${String(index + 1).padStart(2, "0")}
            </span>

          </div>

          <div class="project-card-info">

            <h3>${item.name}</h3>

            <span class="project-arrow">↗</span>

          </div>

        </a>

      `).join("");

  }


  // =====================================
  // PERSONAL PROJECTS
  // =====================================

  function renderPersonalProjects() {

    document.getElementById("personal-project-grid").innerHTML =
      data.personalProjects.map((item, index) => `

        <article class="personal-project-card">

          <span class="personal-project-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <div class="personal-project-info">

            <div>

              <span class="personal-project-category">
                ${localize(item.category)}
              </span>

              <h3>${item.name}</h3>

              <p>${localize(item.description)}</p>

            </div>

            ${item.url
          ? `<a
                    href="${item.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="personal-project-arrow"
                  >${t("project-explore")}</a>`
          : `<span class="personal-project-arrow">${t("project-private")}</span>`
        }

          </div>

          <div class="personal-project-image">

            <img
              src="${item.image}"
              alt="Preview ${item.name}"
              loading="lazy"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='grid'"
            >

            <div class="personal-project-fallback">
              <span>
                ${t("personal-fallback")} ${String(index + 1).padStart(2, "0")}
              </span>
            </div>

          </div>

          <div class="personal-project-tags">

            ${item.technologies.map(tech =>
          `<span>${tech}</span>`
        ).join("")}

          </div>

        </article>

      `).join("");

  }


  // =====================================
  // TECHNOLOGIES
  // =====================================

  function renderTechnologies() {

    document.getElementById("tech-list").innerHTML =
      data.technologies.map((tech, index) => `

        <div class="tech-row">

          <span>${String(index + 1).padStart(2, "0")}</span>

          <strong>${tech}</strong>

          <span>↗</span>

        </div>

      `).join("");

  }


  // =====================================
  // CERTIFICATIONS
  // =====================================

  function renderCertifications() {

    document.getElementById("certification-list").innerHTML =
      data.certifications.map((item, index) => `

        <article class="certification-item">

          <span class="certification-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <div class="certification-info">

            <h3>${item.name}</h3>

            <p>${item.issuer}</p>

          </div>

          <span class="certification-year">
            ${item.year}
          </span>

          ${item.url
          ? `<a
                  href="${item.url}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="certification-link"
                >${t("cert-view")}</a>`
          : `<span class="certification-link">${t("cert-certified")}</span>`
        }

        </article>

      `).join("");

  }


  // =====================================
  // SOCIAL LINKS
  // =====================================

  function renderSocials() {

    const socials = data.profile.socials;

    const socialLabels = {
      instagram: "social-instagram",
      linkedin: "social-linkedin",
      upwork: "social-upwork",
      whatsapp: "social-whatsapp"
    };

    document.getElementById("contact-socials").innerHTML =
      Object.entries(socialLabels)

        .filter(([key]) => socials[key])

        .map(([key, label]) => `

          <a
            href="${socials[key]}"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link"
          >

            ${t(label)} <span>↗</span>

          </a>

        `).join("");

  }


  // =====================================
  // RENDER EVERYTHING
  // =====================================

  function renderPortfolio() {

    applyTranslations();

    renderProfile();
    renderExperience();
    renderProjects();
    renderPersonalProjects();
    renderTechnologies();
    renderCertifications();
    renderSocials();

  }


  // =====================================
  // LANGUAGE TOGGLE
  // =====================================

  document.getElementById("language-toggle").addEventListener("click", () => {

    currentLanguage = currentLanguage === "en" ? "id" : "en";

    localStorage.setItem("portfolio-language", currentLanguage);

    renderPortfolio();

  });


  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");

  toggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("is-open");

    toggle.setAttribute("aria-expanded", String(isOpen));

  });

  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("is-open");

      toggle.setAttribute("aria-expanded", "false");

    });

  });


  // =====================================
  // INITIAL RENDER
  // =====================================

  renderPortfolio();

});
