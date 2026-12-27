/**
 * ============================================================
 *  SITE CONTENT / DATA
 * ------------------------------------------------------------
 *  This is the ONLY file you should need to edit to keep the
 *  portfolio up to date. Add, remove, or edit entries below —
 *  the page rebuilds itself from this data automatically.
 *
 *  Nothing here is fabricated. Fields with a "PLACEHOLDER —"
 *  value are meant to be filled in by Hafis before publishing.
 * ============================================================
 */

const SITE_DATA = {

  // ------------------------------------------------------------
  // IDENTITY
  // ------------------------------------------------------------
  profile: {
    name: "Hafis Sabeer",
    title: "IT & Technology Professional",
    headline: "Exploring technology through troubleshooting, networking, automation, and quality engineering.",
    intro: "Computer Science graduate with around 2 years of enterprise technology experience at Cognizant. Experienced in software quality engineering, application troubleshooting, test automation, API validation, and database testing, with a growing focus on IT infrastructure, networking, and system administration.",
    email: "hafis.sabeer3@gmail.com",
    github: "https://github.com/haafiiz",
    linkedin: "https://www.linkedin.com/in/hafis-sabeer/",
    resumePath: "resume/Hafis_Sabeer_SDET.pdf",
    location: "Kochi, India"
  },

  // ------------------------------------------------------------
  // RESUMES
  // ------------------------------------------------------------
  resumes: [
    {
      title: "IT Infrastructure & Support",
      description: "Focused on IT support, technical troubleshooting, networking fundamentals, operating systems, and system administration.",
      icon: "network",
      tags: [
        "IT Support",
        "Networking",
        "IT Operations"
      ],
      path: "resume/Hafis_Sabeer_Resume_IT.pdf"
    },
    {
      title: "Software Quality & Engineering",
      description: "Focused on enterprise software testing, test automation, API validation, database testing, and quality engineering.",
      icon: "automation",
      tags: [
        "SDET",
        "QA Engineering",
        "Test Automation"
      ],
      path: "resume/Hafis_Sabeer_SDET.pdf"
    }
  ],

  // ------------------------------------------------------------
  // ABOUT — summary card
  // ------------------------------------------------------------
  aboutSummary: [
    { label: "Professional Role", value: "SDET at Cognizant" },
    { label: "Experience", value: "2+ Years" },
    { label: "Primary Interest", value: "IT Infrastructure & Support" },
    { label: "Networking", value: "TCP/IP, DNS, DHCP, NAT, VLAN" },
    { label: "Operating Systems", value: "Windows & Linux Fundamentals" },
    { label: "Automation", value: "Playwright, Selenium" },
    { label: "Programming", value: "Java, JavaScript, Python" },
    { label: "API & Database", value: "REST Assured, Postman, SQL" }
  ],

  aboutParagraphs: [
    "I'm an IT and Technology Professional with a Computer Science background and around 2 years of experience at Cognizant, working in enterprise software quality engineering.",

    "My professional experience includes application troubleshooting, understanding enterprise workflows, investigating defects, validating APIs, working with databases, and collaborating with cross-functional technical teams.",

    "Alongside my software engineering experience, I'm expanding my knowledge of IT infrastructure, networking, operating systems, and system administration. My areas of interest include TCP/IP networking, IP addressing, DNS, DHCP, NAT, VLAN fundamentals, Windows troubleshooting, and Linux administration.",

    "I enjoy solving technical problems, understanding how systems communicate, and continuously developing practical skills across different areas of IT. I'm currently exploring opportunities in IT Support, Desktop Support, Network Support, IT Operations, and Software Quality Engineering."
  ],

  // ------------------------------------------------------------
  // SKILLS
  // ------------------------------------------------------------

  skillCategories: [
    {
      category: "IT Infrastructure & Networking",
      icon: "network",
      experience: "Foundational Knowledge",
      skills: [
        "TCP/IP",
        "IPv4 Addressing",
        "Subnetting & CIDR",
        "Public & Private IP",
        "DNS",
        "DHCP",
        "NAT",
        "VLAN Fundamentals",
        "LAN/WAN",
        "Router & Switch Fundamentals",
        "Cisco Packet Tracer"
      ]
    },
    {
      category: "Operating Systems & IT Support",
      icon: "computer",
      experience: "Foundational Knowledge",
      skills: [
        "Windows Troubleshooting",
        "Linux Fundamentals",
        "Command Line",
        "Hardware & Software Troubleshooting",
        "User Accounts & Permissions",
        "System Administration Fundamentals"
      ]
    },
    {
      category: "Software Quality & Automation",
      icon: "automation",
      experience: "Professional Experience",
      skills: [
        "Playwright",
        "Selenium",
        "TypeScript",
        "JavaScript",
        "Java",
        "Python",
        "TestNG",
        "Cucumber BDD",
        "Page Object Model"
      ]
    },
    {
      category: "API & Database",
      icon: "database",
      experience: "Professional Experience",
      skills: [
        "REST Assured",
        "Postman",
        "ReadyAPI",
        "Playwright API Testing",
        "SQL",
        "MySQL",
        "PostgreSQL"
      ]
    },
    {
      category: "Development & DevOps Tools",
      icon: "code",
      experience: "Professional & Project Experience",
      skills: [
        "Git",
        "GitHub",
        "Jenkins",
        "Maven",
        "Docker",
        "FastAPI",
        "HTML",
        "CSS"
      ]
    }
  ],


  // ------------------------------------------------------------
  // PROJECTS — add new projects by pushing another object here
  // ------------------------------------------------------------

  projects: [
    {
      title: "QualityForge – Insurance QA Platform",
      status: "In Progress",
      description: "A full-stack insurance policy management platform being developed to demonstrate backend engineering, database integration, and end-to-end API test automation.",
      technologies: ["Python", "FastAPI", "PostgreSQL", "Docker", "TypeScript", "Playwright"],
      features: [
        "REST API development using FastAPI",
        "PostgreSQL database integration",
        "Customer CRUD operations",
        "Reusable Playwright API client and fixtures",
        "Automated API tests with setup and teardown"
      ],
      github: null,
      demo: null,
      category: "Software Engineering & QA"
    },
    {
      title: "Enterprise Network Simulation",
      status: "In Progress",
      description: "A practical networking lab being developed in Cisco Packet Tracer to explore enterprise network architecture, IP addressing, routing, switching, and connectivity troubleshooting.",
      technologies: ["Cisco Packet Tracer", "TCP/IP", "IPv4", "Subnetting", "VLAN", "DHCP", "DNS"],
      features: [
        "Network topology design",
        "Router and switch configuration",
        "VLAN and inter-VLAN routing",
        "DHCP and DNS configuration",
        "Network connectivity testing"
      ],
      github: null,
      demo: null,
      category: "Networking"
    },
    {
      title: "Windows Server & Active Directory Lab",
      status: "Planned",
      description: "A planned hands-on lab to explore Windows Server administration and centralized identity management in a domain environment.",
      technologies: ["Windows Server", "Active Directory", "DNS", "Group Policy"],
      features: [
        "Domain controller setup",
        "User and group management",
        "Domain-joined Windows client",
        "Group Policy configuration",
        "Permissions management"
      ],
      github: null,
      demo: null,
      category: "IT Infrastructure"
    },
    {
      title: "IT Helpdesk & Troubleshooting Lab",
      status: "Planned",
      description: "A practical troubleshooting portfolio covering common end-user IT incidents, diagnostic approaches, resolutions, and documentation.",
      technologies: ["Windows", "Linux", "Networking", "DNS", "DHCP"],
      features: [
        "Network connectivity troubleshooting",
        "DNS and DHCP issue investigation",
        "Windows performance troubleshooting",
        "Software installation issues",
        "Incident documentation"
      ],
      github: null,
      demo: null,
      category: "IT Support"
    },
    {
      title: "JobWise – Job Application Tracker",
      status: "Completed",
      description: "A full-stack, installable web application for managing job applications, tracking recruitment progress, and organizing follow-up reminders, with an interactive public demo deployed on Render.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Node.js",
        "SQLite",
        "REST API",
        "PWA",
        "Render"
      ],
      features: [
        "Interactive dashboard and recruitment analytics",
        "Complete application CRUD, search, filtering and sorting",
        "Isolated visitor sessions with temporary SQLite databases",
        "REST API security hardening and input validation",
        "Atomic database transactions and rollback protection",
        "Installable PWA with responsive design",
        "70/70 selected regression checks passed",
        "Cloud deployment with automatic Git-based deployments"
      ],
      github: "https://github.com/haafiiz/Job-Application-Tracker",
      demo: "https://jobwise-demo.onrender.com",
      category: "Full-Stack Development & QA"
    },
    {
      title: "Fuel at Doorstep",
      status: "Completed",
      description: "An e-commerce web application developed for fuel delivery management.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
      features: [
        "Customer authentication",
        "Fuel selection and dynamic pricing",
        "Location and PIN-code validation",
        "Scheduled delivery",
        "Order tracking",
        "Admin dashboard"
      ],
      github: "https://github.com/haafiiz/mini-project",
      demo: null,
      category: "Web Development"
    }
  ],


  // ------------------------------------------------------------
  // AUTOMATION SHOWCASE — "How I Automate"
  // ------------------------------------------------------------
  automationPipeline: [
    "Requirements",
    "Test Design",
    "Automation",
    "Execution",
    "Validation",
    "Reporting",
    "Continuous Feedback"
  ],
  automationCards: [
    {
      title: "UI Test Automation",
      icon: "computer",
      detail: "Developing and maintaining end-to-end browser automation using Playwright, Selenium, and reusable framework components."
    },
    {
      title: "API Testing & Automation",
      icon: "api",
      detail: "Validating REST APIs, business responses, application integrations, and API-based test data setup."
    },
    {
      title: "Functional & Regression Testing",
      icon: "checklist",
      detail: "Validating business requirements and critical application workflows through manual and automated testing."
    },
    {
      title: "Database Validation",
      icon: "database",
      detail: "Using SQL queries to verify data integrity, backend transactions, and consistency across applications."
    },
    {
      title: "Defect Investigation",
      icon: "bug",
      detail: "Investigating application failures, reproducing defects, analyzing test results, and tracking issues through JIRA."
    },
    {
      title: "CI/CD Integration",
      icon: "pipeline",
      detail: "Executing automated smoke and regression suites through Jenkins for continuous quality feedback."
    },
    {
      title: "Test Reporting",
      icon: "report",
      detail: "Analyzing execution results, documenting defects, and communicating application quality to stakeholders."
    },
    {
      title: "AI-Assisted Testing",
      icon: "ai",
      detail: "Using Claude and Microsoft Copilot to support test scenario analysis, test case generation, and automation development."
    }
  ],

  // ------------------------------------------------------------
  // ------------------------------------------------------------
  // CAREER JOURNEY — professional experience and independent projects
  // ------------------------------------------------------------
  // ------------------------------------------------------------

  careerJourney: [
    {
      organization: "Cognizant",
      role: "Software Development Engineer in Test (SDET)",
      duration: "Oct 2024 - Present",
      location: "Kochi, India",
      achievements: [
        {
          value: "75+",
          label: "Tests Migrated"
        },
        {
          value: "150+",
          label: "Defects Managed"
        },
        {
          value: "35–40%",
          label: "Regression Effort Reduction"
        }
      ],
      responsibilities: [
        "Worked on enterprise insurance applications, covering policy creation workflows and integrations across multiple applications.",
        "Performed functional, integration, regression, and exploratory testing throughout the software development lifecycle.",
        "Developed and maintained UI automation using Selenium and Playwright, including migration of 75+ test cases from Selenium to Playwright.",
        "Validated REST APIs using REST Assured, Postman, and ReadyAPI, including business data validation and API-based test data setup.",
        "Performed backend data validation using SQL across MySQL and PostgreSQL databases.",
        "Managed defect identification, reporting, tracking, and verification in JIRA, contributing to 150+ defects.",
        "Collaborated with developers, business stakeholders, and QA team members in Agile/Scrum delivery.",
        "Used Claude and Microsoft Copilot to assist with test scenario analysis and test case generation."
      ],
      technologies: [
        "Playwright",
        "Selenium",
        "TypeScript",
        "JavaScript",
        "Java",
        "REST Assured",
        "Postman",
        "ReadyAPI",
        "SQL",
        "MySQL",
        "PostgreSQL",
        "TestNG",
        "Cucumber",
        "Jenkins",
        "JIRA",
        "Git"
      ]
    },

  ],


  // ------------------------------------------------------------
  // EDUCATION
  // ------------------------------------------------------------
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "APJ Abdul Kalam Technological University (KTU)",
    graduationYear: "2024",
    coursework: [
      "Computer Networks",
      "Operating Systems",
      "Cyber Security",
      "Database Management Systems",
      "Software Engineering",
      "Object-Oriented Programming",
      "Data Structures & Algorithms"
    ]
  },

  // ------------------------------------------------------------
  // CERTIFICATIONS — add more by pushing another object
  // ------------------------------------------------------------
  certifications: [
    {
      name: "Claude Certified Associate - Foundations",
      issuer: "Anthropic",
      year: "2026",
      featured: true,
      type: "Professional Certification",
      link: "https://www.credly.com/badges/5f6660e7-bd39-4a03-bdd5-31a0e4f91cde"
    },
    {
      name: "AI Fluency Framework & Foundations",
      issuer: "Anthropic",
      year: "2026",
      link: "https://verify.skilljar.com/c/arkvfrg86kg6"
    },
    {
      name: "Introduction to Model Context Protocol",
      issuer: "Anthropic",
      year: "2026",
      link: "https://verify.skilljar.com/c/of9qjr5trfox"
    },
    {
      name: "Context Engineering Foundation",
      issuer: "Cognizant",
      year: "2026",
      link: "https://www.credly.com/badges/01d2ee1b-0ec2-4433-bd77-c9eda8354837/linked_in_profile"
    },
    {
      name: "Building with the Claude API",
      issuer: "Anthropic",
      year: "2026",
      link: "https://verify.skilljar.com/c/dpv2ok3mg4ie"
    },
    {
      name: "Claude Code in Action",
      issuer: "Anthropic",
      year: "2026",
      link: "https://verify.skilljar.com/c/pteva4x5ofu6"
    },
    {
      name: "Programming, Data Structures and Algorithms using Python",
      issuer: "NPTEL",
      year: "2023",
      link: "https://drive.google.com/file/d/1HfKwkmtQB4iTOnRqbQpPfDQS575eZufq/view?usp=drive_link"
    }
  ],

  // ------------------------------------------------------------
  // GITHUB / OPEN SOURCE
  // No stats (stars, commits, contribution counts) are shown —
  // add repos here as they're published.
  // ------------------------------------------------------------
  github: {
    name: "Hafis Sabeer",
    username: "haafiiz",
    profileUrl: "https://github.com/haafiiz",
    repositoriesUrl: "https://github.com/haafiiz?tab=repositories",

    description: "A collection of personal projects, automation frameworks, technical experiments, and hands-on learning.",

    interests: [
      "Test Automation",
      "Software Development",
      "IT Infrastructure",
      "Networking"
    ]
  }
};
