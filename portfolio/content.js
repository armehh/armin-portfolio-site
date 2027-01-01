

const CONTENT = {
  hero: {
    eyebrow: "Software Engineering (Multimedia) · UKM",
    nameLine1: "Armin Rafiqin Bin",
    nameLine2: "Mohamed Norazman",
    typingPhrases: [
      "full-stack web apps",
      "mobile learning platforms",
      "Unity games",
      "clean UI/UX",
    ],
    location: "Sepang, Selangor, Malaysia",
    phoneDisplay: "011-6313 0800",
    phoneHref: "tel:+601163130800",
    email: "arminrafiqin@gmail.com",
    linkedinUrl: "https://linkedin.com/in/armin-rafiqin",
    githubUrl: "https://github.com/armehh",
    cvFile: "Armin_Rafiqin_CV.pdf",
    photo: "images/profile.webp",
    stats: [
      { target: 3, decimals: 0, label: "Awards & Certificates" },
      { target: 6, decimals: 0, label: "Projects Built" },
      { target: 2, decimals: 0, label: "Leadership Roles" },
      { target: 9, decimals: 0, label: "Programming Languages" },
    ],

    floatCards: [
      { value: "75.25", label: "SUS score · Dam Haji 3D" },
      { value: "Best Executive", label: "Award · PERTAMA" },
      { value: "Open to work", label: "Front-End · Web · App Dev" },
    ],
  },

  statsIntro: {
    title: "Turning Ideas Into Working Projects",
    text: "From traditional games rebuilt in 3D to live airspace dashboards, here is a quick look at what I have built and led so far.",
  },

  services: [
    {
      icon: "web",
      title: "Full-Stack Web",
      text: "Web apps and dashboards built with JavaScript, React, Node.js and PHP, backed by well-structured databases.",
    },
    {
      icon: "game",
      title: "Games & 3D",
      text: "Unity 6 and C# games with AI opponents, plus 3D environments modelled in 3ds Max and Blender.",
    },
    {
      icon: "design",
      title: "UI/UX & Multimedia",
      text: "Posters, banners and interfaces designed in Figma, Illustrator and Photoshop.",
    },
  ],

  panel: {
    label: "Open to work",
    title: "Seeking a fresh graduate role",
    text: "Front-End Developer, Web Developer or Mobile App Developer. Recently completed a System Analyst internship at HeiTech Padu Berhad.",
    cta: "Get In Touch",
  },

  summary:
    "Creative and technically driven Software Engineering (Multimedia System Development) undergraduate at Universiti Kebangsaan Malaysia (UKM), with a completed System Analyst internship at HeiTech Padu Berhad, where I gained hands-on experience in analysing requirements and working with real-world systems. Skilled in JavaScript, HTML, CSS, PHP, Java, C#, Python, and MySQL, with project experience in front-end and full-stack web development, mobile and game development, database management, and UI/UX design. As an upcoming fresh graduate, I am seeking a Front-End Developer, Web Developer, or Mobile App Developer role where I can turn clean designs into responsive, user-friendly products and grow within a collaborative engineering team.",

  experience: [
    {
      title: "System Analyst Intern",
      org: "HeiTech Padu Berhad",
      dates: "Aug 2026 – Dec 2026",
      bullets: [
        "Gained hands-on experience in analysing requirements and working with real-world systems.",
      ],
    },
    {
      title: "Head of Executive, Multimedia & Publicity",
      org: "Selangor Students' Association (PERMAS), UKM",
      dates: "Jun 2025 – Jun 2026",
      bullets: [
        "Led the multimedia and publicity team in producing promotional materials for society events and campaigns.",
        "Managed visual communication strategies and increased community engagement among Selangor students at UKM.",
        "Participated in leadership, discipline, and teamwork-based activities, contributing to university programs and community engagement initiatives.",
      ],
      expand: {
        body: [
          "Coming from my time at PERTAMA, I wanted to bring that experience into a different kind of organization — one working across the entire Selangor student community at UKM rather than a single faculty.",
        ],
   images: ["images/permas-1.webp", "images/permas-2.webp"],
      },
    },
    {
      title: "Multimedia & Publicity Executive",
      org: "Faculty of Information Science and Technology Students' Association (PERTAMA), UKM",
      dates: "Aug 2024 – Jun 2025",
      bullets: [
        "Designed and produced digital promotional materials (posters, banners, social media graphics) for faculty events using Canva, Adobe Illustrator, Photoshop, and Figma.",
        "Managed visual communication strategies that increased student engagement across faculty programs.",
        "Collaborated cross-functionally with team members to deliver multimedia content on deadline.",
      ],
      expand: {
        body: [
          "This was my first time joining a student organization, so there was a real learning curve — but it paid off when I received the Best Executive award, which meant a lot considering I was starting from zero.",
        ],
        images: ["images/pertama-1.webp", "images/pertama-2.webp"],
      },
    },
  ],

  projects: [
    {
      tag: "Full-Stack · Web",
      title: "KenalLangit 2.0",
      media: { image: "images/kenal-langit-1.webp", layout: "wide" },
      stack: ["JavaScript", "Node.js", "Express", "Leaflet", "Firebase"],
      subtitle: "Malaysian Flight Tracker & Aviation Learning App",
      repoUrl: "https://github.com/armehh/kenal-langit-2.0",
      liveUrl: "https://kenal-langit-2-0.onrender.com",
      bullets: [
        "Built a live map of Malaysian airspace covering 18 airports, with aircraft positions refreshed every 30 seconds.",
        "Kept live data reliable by trying three public ADS-B feeds in turn, with OpenSky as the final fallback.",
        "Designed seven quiz modes, six aviation lessons and a guided tour, fully bilingual in Bahasa Malaysia and English.",
      ],
      expand: {
        body: [
          "KenalLangit helps people who fly often finally remember airport codes, and learn a little about how flying works along the way.",
          "The front-end is vanilla JavaScript with Leaflet and no build step. An Express server proxies the live flight feeds and handles the leaderboard. Users can also log their own trips and earn badges.",
        ],
        images: ["images/kenal-langit-1.webp", "images/kenal-langit-2.webp", "images/kenal-langit-3.webp"],
      },
    },
    {
      tag: "Data · Full-Stack",
      title: "Malaysian Airspace Analytics",
      media: { image: "images/airspace-1.webp", layout: "wide" },
      stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Vitest"],
      subtitle: "Historical Air Traffic Dashboard",
      repoUrl: "https://github.com/armehh/malaysian-airspace-analytics",
      liveUrl: "https://airspace-dashboard.onrender.com",
      bullets: [
        "Built a collector that records aircraft activity over Malaysia into PostgreSQL every 15 minutes, with fallback between public ADS-B feeds.",
        "Developed a React and TypeScript dashboard with 24-hour trends, airport and airline rankings, weekly patterns and a density map.",
        "Added CSV, Excel and PDF exports, with automated tests in Vitest and Supertest.",
      ],
      expand: {
        body: [
          "An Express API collects snapshots from Peninsular Malaysia, Sabah and Sarawak. Hourly summaries are kept permanently, while raw observations are removed after 30 days to keep the database small.",
          "Figures show aircraft observed by public ADS-B feeds, not official flight counts.",
        ],
        images: ["images/airspace-1.webp", "images/airspace-2.webp", "images/airspace-3.webp", "images/airspace-4.webp"],
      },
    },
    {
      tag: "Unity · Final Year Project",
      title: "Dam Haji 3D",
      media: { video: "images/dam-haji.mp4", poster: "images/dam-haji-poster.webp", layout: "phone" },
      stack: ["Unity 6", "C#", "SQLite", "Android"],
      subtitle: "3D Digital Adaptation of a Traditional Malay Board Game",
      repoUrl: "https://github.com/armehh/Dam-Haji-3D",
      bullets: [
        "Reimagined Dam Haji, a checkers-like Malay board game, in 3D — preserving the traditional game while making it accessible through a modern, interactive digital format.",
        "Built an AI opponent with full rule enforcement, including piece capturing and Haji piece promotion, plus a leaderboard system to track player performance.",
        "Conducted usability testing with 20 respondents using the System Usability Scale, achieving an average score of 75.25, evaluated against Nielsen's Usability Heuristics.",
      ],
      expand: {
        body: [
          "My Final Year Project for the Bachelor of Software Engineering (Multimedia System Development) programme at UKM, supervised by Dr. Zurina binti Muda, Faculty of Information Science and Technology.",
          "Built in Unity 6.3 LTS with C# and SQLite for persistent local data storage, targeting Android (with adaptive icons and a splash screen) alongside PC/editor support. Core systems included GameManager.cs for AI capture logic and win detection, Menu.cs for the leaderboard panel, and CameraController.cs for camera switching.",
        ],
        images: [],
      },
    },
    {
      tag: "Mobile · Requirement Engineering",
      title: "UKM SkillShare",
      media: { video: "images/ukm-skillshare.mp4", poster: "images/ukm-skillshare-poster.webp", layout: "phone" },
      stack: ["Kotlin", "Android Studio", "Firebase", "ERD / DFD / UML"],
      subtitle: "Peer-to-Peer Learning Platform",
      repoUrl: "https://github.com/armehh/UKM-SkillShare",
      bullets: [
        "Led a team of 4 as Project Leader on this Software Requirement Engineering (TE2104) project, coordinating stakeholder research with UKM's Student Affairs Department (HEP) and a 22-respondent student survey.",
        "Modelled the system through Entity Relationship Diagrams, Context and Data Flow Diagrams, Use Case Diagrams and Specifications, Sequence Diagrams, and a Class Diagram.",
        "Designed for integration with UKM's existing Siswa platform, covering skill matching, session booking, payments, ratings, and a points-based reward system.",
      ],
      expand: {
        body: [
          "UKM SkillShare addresses a real gap identified through stakeholder research: students often have skills worth sharing (Excel, Canva, programming, languages) but no centralized platform to connect with peers for skill-sharing, mentoring, and collaborative learning.",
          "As Project Leader, I coordinated requirement elicitation, led system design discussions, and managed scheduling, risk assessment, and task delegation across a 4-person team — myself as Project Leader, plus a Designer, Tester, and Requirements Analyst.",
        ],
        images: [],
      },
    },
    {
      tag: "Unity · C#",
      title: "HP Ancient Trials",
      media: { video: "images/hp-ancient-trials.mp4", poster: "images/hp-ancient-trials-poster.webp", layout: "wide" },
      stack: ["Unity 6", "C#", "3ds Max"],
      subtitle: "3D Puzzle-Adventure Game",
      repoUrl: "https://github.com/armehh/HP_Ancient_Trials",
      bullets: [
        "Built a 3D third-person puzzle-adventure game in Unity 6 set in a Harry Potter-inspired ancient ruins environment, featuring physics-based puzzles and environmental traps.",
        "Implemented enemy AI with interactive behavior and a responsive third-person player controller and camera system.",
        "Modeled custom 3D environment assets in Autodesk 3ds Max and integrated Unity Asset Store packs for art, VFX, and props.",
      ],
      expand: {
        body: [
          "An individual assignment for the Multimedia Game course, built to apply and demonstrate new knowledge in Unity 6, C#, the Unity Asset Store, and Autodesk 3ds Max.",
        ],
        images: [],
      },
    },
    {
      tag: "Full-Stack · Web",
      title: "PHP-Based Web Ordering System",
      media: { flow: ["Products", "Orders", "Customers"] },
      stack: ["PHP", "MySQL", "CRUD"],
      subtitle: "Full-Stack Web Application",
      repoUrl: "",
      bullets: [
        "Developed a full-stack web ordering system with complete CRUD functionality for products, customers, and orders using PHP and MySQL.",
        "Implemented dynamic product selection and real-time order management, optimising the database schema for efficient data retrieval.",
      ],
      expand: {
        body: [
          "An individual assignment covering the complete order lifecycle, from product catalog through checkout to order tracking.",
          "Built to apply classroom knowledge of SQL and relational database design in a practical full-stack context, working through how product, customer, and order data connect and stay consistent as orders move through the system.",
        ],
        images: [],
      },
    },
  ],

  skillCategories: [
    {
      title: "Programming Languages",
      items: [
        "Python",
        "JavaScript",
        "Java",
        "C#",
        "PHP",
        "HTML",
        "CSS",
        "MySQL",
        "Kotlin",
      ],
      expand: {
        body: [
          "Java is my strongest language from coursework and academic projects, with JavaScript, C#, PHP, HTML/CSS, and MySQL close behind from web and game development work.",
          "Python — Beginner",
          "JavaScript — Intermediate",
          "Java — Advanced",
          "C# — Intermediate",
          "PHP — Intermediate",
          "HTML — Intermediate",
          "CSS — Intermediate",
          "MySQL — Intermediate",
          "Kotlin — Beginner",
        ],
        images: [],
      },
    },
    {
      title: "Tools & Technologies",
      items: [
        "Git",
        "GitHub",
        "Visual Studio Code",
        "Visual Studio",
        "Android Studio",
        "Unity",
      ],
      expand: {
        body: [
          "Comfortable with Git/GitHub for version control across solo and team projects, and switch between VS Code, Visual Studio, and Android Studio depending on the stack — Unity for game builds, Android Studio for mobile.",
        ],
        images: [],
      },
    },
    {
      title: "Design & Multimedia",
      items: [
        "Figma",
        "Adobe Illustrator",
        "Adobe Photoshop",
        "Blender",
        "Autodesk 3ds Max",
      ],
      expand: {
        body: [
          "Design tools I picked up through two years of running publicity and multimedia work for PERTAMA and PERMAS — daily use of Illustrator, Photoshop, and Figma, with Blender and 3ds Max used for 3D environment modeling on game projects.",
          "Figma — Intermediate",
          "Adobe Illustrator — Intermediate",
          "Adobe Photoshop — Intermediate",
          "Blender — Beginner",
          "Autodesk 3ds Max — Intermediate",
        ],
        images: [],
      },
    },
    {
      title: "Project Management & Methodologies",
      items: [
        "ClickUp",
        "Microsoft Office 365",
        "OOP",
        "Agile",
        "ERD / DFD / UML",
      ],
      expand: {
        body: [
          "Applies Object-Oriented Programming and Agile principles on academic projects, using ERD, DFD, UML, and Use Case diagrams to plan system architecture — put into practice as Project Leader on the UKM SkillShare requirement engineering project.",
        ],
        images: [],
      },
    },
  ],

  education: [
    {
      title: "Bachelor of Software Engineering (Multimedia System Development)",
      sub: "Universiti Kebangsaan Malaysia (UKM) | Aug 2023 – Present",
      extra: "",
      expand: {
        body: [
          "A Software Engineering degree with a Multimedia System Development focus, combining core software engineering coursework with multimedia design and development modules.",
          "Every semester includes hands-on projects — mobile apps, 3D games, webpages — either individually or in teams, each requiring critical thinking and a solid understanding of the Software Development Life Cycle (SDLC).",
        ],
        images: [],
      },
    },
    {
      title: "Foundation / Pre-University",
      sub: "Kolej Matrikulasi Melaka | Jun 2021 – Jun 2023",
      extra: "",
      expand: {
        body: [
          "Foundation studies before entering UKM's Software Engineering program, building the science and math groundwork that led into the degree.",
        ],
        images: [],
      },
    },
  ],

  achievements: [
    "2nd Place – IMEC T-Shirt Design Competition (2023–2024)",
    "4th Place – KMM Programming Race (2022)",
    "Top Coders Malaysia 2025 Pre-Competition Workshop – Python Fundamentals (Completed, 2025)",
  ],

  languages: [
    "Bahasa Malaysia (Native)",
    "English (Advanced – Speaking, Reading, Writing)",
  ],

  reference: {
    name: "Dr. Zurina Binti Muda",
    role: "Senior Lecturer, Faculty of Information Science and Technology, Universiti Kebangsaan Malaysia",
    email: "zurinam@ukm.edu.my",
  },
};
