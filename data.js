
const portfolioData = {
  profile: {
    name: "Daffa Khairy Almayrizq",
    title: "Fullstack Web Developer",
    experienceStartYear: 2023,

    aboutIntro: {
      en: "I build digital experiences through thoughtful design, practical engineering, and a focus on solving real problems.",
      id: "Saya membangun pengalaman digital melalui desain yang matang, rekayasa praktis, dan fokus pada penyelesaian masalah nyata."
    },

    aboutDescription: {
      en: "A fullstack web developer working across frontend and backend development. I enjoy turning complex requirements into useful, accessible, and maintainable web applications.",
      id: "Seorang fullstack web developer yang bekerja di bidang frontend dan backend. Saya senang mengubah kebutuhan kompleks menjadi aplikasi web yang bermanfaat, mudah diakses, dan mudah dipelihara."
    },

    email: "almayrizqd@gmail.com",

    socials: {
      instagram: "https://instagram.com/daffakhairyal",
      linkedin: "https://linkedin.com/in/daffakhairyalmayrizq",
      upwork: "https://www.upwork.com/freelancers/~01d1a12b37d7d5fec6?mp_source=share",
      whatsapp: "https://wa.me/6285841400449"
    }
  },

  certifications: [
    {
      name: "Full Stack Developer",
      issuer: "BNSP",
      year: "2026",
      credential: "",
      url: "assets/certificate/BA-Sertifikasi_Full_Stack_Developer_-_Jobhun_261026-12647.pdf"
    },
    {
      name: "DQ Lab : Data Analytics Course",
      issuer: "DQ Lab",
      year: "2023",
      credential: "",
      url: "https://drive.google.com/file/d/1yfDYPnB6gq4L-urGdpV0zA2AKr2ClJyc/view?usp=sharing"
    },
    {
      name: "RevoU Data Analytics Mini Course",
      issuer: "RevoU",
      year: "2023",
      credential: "",
      url: "https://certificates.revou.co/daffa-almayrizq-certificate-completion-damc22.pdf"
    }
  ],

  personalProjects: [
    {
      name: "AbsensiKu",

      category: {
        en: "Web Application",
        id: "Aplikasi Web"
      },

      description: {
        en: "Attendance management application with geofencing, selfie verification, and attendance history.",
        id: "Aplikasi manajemen absensi dengan geofencing, verifikasi selfie, dan riwayat kehadiran."
      },

      technologies: ["Next.js", "Laravel", "PostgreSQL", "Docker"],
      image: "assets/images/projects/absensiku.png",
      url: ""
    },
    {
      name: "Portfolio Website",

      category: {
        en: "Personal Website",
        id: "Website Personal"
      },

      description: {
        en: "A personal portfolio website built to showcase my experience, skills, and projects.",
        id: "Website portfolio pribadi untuk menampilkan pengalaman, keahlian, dan proyek yang pernah saya kerjakan."
      },

      technologies: ["HTML", "CSS", "JavaScript"],
      image: "assets/images/projects/portfolio.png",
      url: "https://almayrizqd.github.io"
    },
    {
      name: "NEXUS Career Builder",

      category: {
        en: "Career Builder Platform",
        id: "Platform Builder Karier"
      },

      description: {
        en: "Desktop & Android application platform for building and managing career content.",
        id: "Platform aplikasi desktop & Android untuk membangun dan mengelola konten karier."
      },

      technologies: ["HTML", "CSS", "JavaScript"],
      image: "assets/images/projects/nexus.png",
      url: "https://drive.google.com/drive/folders/1Fn-_rLRAHFNpMAxlLlcNHUtdOEK6edfG?usp=sharing"
    }
  ],

  experiences: [
    {
      company: "Dapur Goba",
      period: "2023 — 2024",

      role: {
        en: "Web Developer",
        id: "Pengembang Web"
      },

      description: {
        en: "Company profile website development.",
        id: "Pengembangan website company profile."
      },

      projects: [
        {
          name: "Company Profile",
          image: "assets/images/projects/dapur-goba.png",
          url: "https://dapurgoba.github.io"
        }
      ]
    },

    {
      company: "KPK",
      period: "2024 — 2026",

      role: {
        en: "Web Developer",
        id: "Pengembang Web"
      },

      description: {
        en: "Website development and maintenance across public information and institutional platforms.",
        id: "Pengembangan dan pemeliharaan website informasi publik dan platform kelembagaan."
      },

      projects: [
        {
          name: "PPID KPK",
          image: "assets/images/projects/ppid.png",
          url: "https://ppid.kpk.go.id"
        },
        {
          name: "JDIH KPK",
          image: "assets/images/projects/jdih.png",
          url: "https://jdih.kpk.go.id"
        },
        {
          name: "KPK.GO.ID",
          image: "assets/images/projects/kpk.png",
          url: "https://www.kpk.go.id"
        },
        {
          name: "E-KORSUP.ID",
          image: "assets/images/projects/e-korsup.png",
          url: "https://e-korsup.id"
        },
        {
          name: "HAKORDIA 2026",
          image: "assets/images/projects/hakordia.png",
          url: "https://hakordia.kpk.go.id/"
        }
      ]
    },

    {
      company: "PT. Centra Energi Optima",
      period: "2025 — 2026",

      role: {
        en: "Fullstack Web Developer",
        id: "Pengembang Web Fullstack"
      },

      description: {
        en: "Fullstack website development.",
        id: "Pengembangan website dari sisi frontend dan backend."
      },

      projects: [
        {
          name: "centraenergioptima.com",
          image: "assets/images/projects/ceo-new.png",
          url: "https://centraenergioptima.com"
        }
      ]
    },

    {
      company: "PPSDMAP Departemen Perhubungan",
      period: "2025",

      role: {
        en: "Fullstack Web Developer",
        id: "Pengembang Web Fullstack"
      },

      description: {
        en: "Fullstack website development.",
        id: "Pengembangan website dari sisi frontend dan backend."
      },

      projects: [
        {
          name: "ppsdmap.bpsdm.kemenhub.go.id",
          image: "assets/images/projects/ppsdmap.png",
          url: "https://ppsdmap.bpsdm.kemenhub.go.id/"
        }
      ]
    }
  ],

  technologies: [
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "Laravel",
    "Node.js",
    "React.js",
    "Next.js",
    "Vue.js",
    "Nuxt.js",
    "MySQL",
    "NoSQL",
    "Sleekdb",
    "PostgreSQL",
    "SQLite",
    "Docker",
    "Nginx"
  ]
};


// =====================================
// DERIVED PROJECTS
// =====================================

portfolioData.projects = portfolioData.experiences.flatMap(experience =>
  experience.projects.map(project => ({
    name: project.name,
    image: project.image,
    url: project.url || null,
    company: experience.company,
    period: experience.period
  }))
);


// =====================================
// STATISTICS
// =====================================

const currentYear = new Date().getFullYear();

portfolioData.statistics = {
  experience: `${Math.max(
    0,
    currentYear - portfolioData.profile.experienceStartYear
  )}+`,

  projects: `${portfolioData.projects.length}+`,

  technologies: `${portfolioData.technologies.length}+`
};
