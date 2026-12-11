export type Language = "es" | "en";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  repoUrl: string;
  demoUrl?: string;
  screenshotPlaceholder: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  type: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface PortfolioContent {
  nav: {
    about: string;
    experience: string;
    projects: string;
    education: string;
    skills: string;
    contact: string;
  };
  hero: {
    name: string;
    title: string;
    specialties: string;
    description: string;
    location: string;
    viewProjectsBtn: string;
    downloadCvBtn: string;
  };
  about: {
    heading: string;
    subheading: string;
    paragraphs: string[];
    highlights: {
      label: string;
      value: string;
    }[];
  };
  experience: {
    heading: string;
    subheading: string;
    items: ExperienceItem[];
  };
  projects: {
    heading: string;
    subheading: string;
    labels: {
      problem: string;
      solution: string;
      technologies: string;
      viewDetails: string;
      repository: string;
      liveDemo: string;
    };
    items: ProjectItem[];
  };
  education: {
    heading: string;
    subheading: string;
    items: EducationItem[];
  };
  skills: {
    heading: string;
    subheading: string;
    categories: SkillCategory[];
  };
  contact: {
    heading: string;
    message: string;
    emailLabel: string;
    locationLabel: string;
    copyAction: string;
    copiedFeedback: string;
  };
}

export const portfolioData: Record<Language, PortfolioContent> = {
  es: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      education: "Formación",
      skills: "Habilidades",
      contact: "Contacto",
    },
    hero: {
      name: "Sergio García Puente",
      title: "Ingeniero en Informática",
      specialties: "Desarrollo Web | QA Testing | Soporte TI | Ciberseguridad",
      description:
        "Profesional de informática enfocado en calidad de software, desarrollo web, soporte operacional y seguridad de aplicaciones. Orientado a la mejora continua, automatización de procesos y entrega de soluciones tecnológicas confiables.",
      location: "Quilpué, Chile",
      viewProjectsBtn: "Ver proyectos",
      downloadCvBtn: "Descargar CV (PDF)",
    },
    about: {
      heading: "Sobre mí",
      subheading: "Perfil profesional y áreas de enfoque técnico",
      paragraphs: [
        "Soy Ingeniero en Informática titulado de DUOC UC, con formación complementaria en ciberseguridad industrial, ciberdefensa, desarrollo full-stack y gestión de proyectos. Mi trayectoria combina el aseguramiento de calidad de software (QA funcional y automatizado), la administración y normalización de infraestructura TI, y el desarrollo de aplicaciones.",
        "Me enfoco en construir y validar software confiable, aplicando buenas prácticas de control de versiones, automatización de pruebas y criterios de seguridad desde el diseño de cada solución.",
      ],
      highlights: [
        {
          label: "Título Profesional",
          value: "Ingeniero en Informática – DUOC UC",
        },
        {
          label: "Enfoque Técnico",
          value: "QA Testing, Desarrollo Web, Soporte TI y Ciberseguridad",
        },
        {
          label: "Metodologías",
          value: "Scrum, BDD (Gherkin) y Mejora Continua",
        },
        { label: "Ubicación", value: "Quilpué, Región de Valparaíso, Chile" },
      ],
    },
    experience: {
      heading: "Experiencia Profesional",
      subheading:
        "Trayectoria en aseguramiento de calidad, automatización e infraestructura TI",
      items: [
        {
          role: "QA Tester Funcional y Automatizador",
          company: "Accenture – Proyecto Banco BCI",
          period: "Octubre 2025 – Febrero 2026",
          responsibilities: [
            "Diseño de casos de prueba utilizando Gherkin.",
            "Automatización de pruebas con Selenium.",
            "Validación de aplicaciones web y móviles.",
            "Gestión de incidencias mediante Jira.",
            "Trabajo con metodologías ágiles Scrum.",
            "Uso de repositorios Git.",
          ],
        },
        {
          role: "Practicante de Infraestructura y Seguridad TI",
          company: "Empresas SB",
          period: "Septiembre 2023 – Diciembre 2023",
          responsibilities: [
            "Validación de controles DNS y anexos.",
            "Normalización de equipos mediante políticas.",
            "Gestión de requerimientos e incidencias mediante Jira.",
            "Elaboración de reportes técnicos.",
          ],
        },
      ],
    },
    projects: {
      heading: "Proyectos Destacados",
      subheading:
        "Desarrollos orientados a ingeniería de software, automatización y seguridad",
      labels: {
        problem: "Problema que resuelve",
        solution: "Solución implementada",
        technologies: "Tecnologías utilizadas",
        viewDetails: "Ver detalle técnico",
        repository: "Repositorio GitHub",
        liveDemo: "Demostración",
      },
      items: [
        {
          id: "nexus-ops-agent",
          title: "NexusOps AI Agent",
          category: "Desarrollo de Software & Automatización",
          description:
            "Sistema de asistencia operativa B2B con consulta estructurada en base de datos, recuperación documental y flujo de aprobación supervisada.",
          problem:
            "La atención operativa requiere consultar estados de órdenes y políticas internas sin comprometer la integridad de los datos ni ejecutar acciones críticas de forma desatendida.",
          solution:
            "Aplicación full-stack con interfaz web en Next.js y API REST en Python (FastAPI) que integra consultas SQL, búsqueda documental en PostgreSQL (pgvector) y una bandeja de revisión humana para solicitudes sensibles.",
          technologies: [
            "Python",
            "FastAPI",
            "LangGraph",
            "PostgreSQL",
            "pgvector",
            "Next.js",
            "Git",
          ],
          repoUrl: "https://github.com/sergarciap-dev/nexus-ops-agent",
          screenshotPlaceholder: "Consola operativa y flujo HITL",
        },
        {
          id: "qa-selenium-bdd-suite",
          title: "SecureBank Test Framework – Suite BDD",
          category: "QA y Automatización",
          description:
            "Estructura de pruebas automatizadas orientada a escenarios bancarios y flujos web críticos bajo enfoque Behavior-Driven Development.",
          problem:
            "La ejecución repetitiva de pruebas funcionales manuales incrementa los tiempos de validación antes de cada pase a producción.",
          solution:
            "Implementación de escenarios legibles en Gherkin vinculados a scripts automatizados en Selenium con reportes de ejecución e integración CI/CD en GitHub.",
          technologies: [
            "Java",
            "Python",
            "Selenium",
            "Gherkin",
            "Cucumber",
            "CI/CD",
            "GitHub",
          ],
          repoUrl:
            "https://github.com/sergarciap-dev/securebank-test-framework",
          screenshotPlaceholder: "Suite BDD y reportes de ejecución",
        },
        {
          id: "api-security-validation",
          title: "Validación de Seguridad en APIs y Entornos Linux",
          category: "Ciberseguridad",
          description:
            "Conjunto de pruebas y listas de verificación técnica para evaluar controles de acceso, manejo de sesiones y exposición de endpoints REST.",
          problem:
            "Las APIs web suelen exponer fallos de configuración, validación insuficiente de entradas o controles de autenticación débiles si no se auditan sistemáticamente.",
          solution:
            "Estandarización de colecciones de prueba en Postman y scripts de verificación sobre servicios en Linux para validar cabeceras, códigos de respuesta y políticas de acceso.",
          technologies: [
            "Linux",
            "Postman",
            "Python",
            "SQL",
            "Seguridad de APIs",
          ],
          repoUrl: "https://github.com/sergarciap-dev/py-security-scanner",
          screenshotPlaceholder: "Checklist y validación de endpoints",
        },
      ],
    },
    education: {
      heading: "Formación Académica",
      subheading:
        "Estudios superiores, diplomados de especialización y certificaciones",
      items: [
        {
          degree: "Desarrollo de Aplicaciones Full Stack Java Trainee",
          institution: "Talento Digital para Chile / SENCE",
          type: "Certificación",
        },
        {
          degree:
            "Certificación en Fundamentos de Hacking con Inteligencia Artificial",
          institution: "8.8 Academy",
          type: "Certificación",
        },
        {
          degree: "Certificación en Gestión de Proyectos Mineros",
          institution: "Mineclass",
          type: "Certificación",
        },
        {
          degree: "Diplomado en Fundamentos de Ciberseguridad Industrial",
          institution: "Universidad de Santiago de Chile",
          type: "Diplomado",
        },
        {
          degree: "Diplomado en Ciberseguridad y Ciberdefensa",
          institution: "Universidad Autónoma de Chile",
          type: "Diplomado",
        },
        {
          degree: "Ingeniería en Informática",
          institution: "DUOC UC",
          type: "Título Profesional",
        },
      ],
    },
    skills: {
      heading: "Habilidades Técnicas",
      subheading:
        "Conocimientos y herramientas organizados por área de especialidad",
      categories: [
        {
          title: "Desarrollo de software",
          skills: [
            "Java",
            "JavaScript",
            "React",
            "Python",
            "SQL",
            "HTML y CSS",
          ],
        },
        {
          title: "QA y automatización",
          skills: [
            "Selenium",
            "Postman",
            "Gherkin",
            "Cucumber",
            "Jira",
            "Jenkins",
          ],
        },
        {
          title: "Ciberseguridad",
          skills: [
            "Linux",
            "Seguridad de aplicaciones",
            "Seguridad de APIs",
            "Análisis de vulnerabilidades",
          ],
        },
        {
          title: "Herramientas",
          skills: ["Git", "GitHub", "Power BI", "Excel", "Bizagi"],
        },
      ],
    },
    contact: {
      heading: "Contacto",
      message:
        "¿Tienes un proyecto o una oportunidad interesante? Estoy abierto a nuevas oportunidades profesionales en desarrollo de software, QA, automatización y áreas relacionadas con tecnología.",
      emailLabel: "sergiogpuente88@gmail.com",
      locationLabel: "Quilpué, Chile",
      copyAction: "Copiar correo",
      copiedFeedback: "Correo copiado",
    },
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      name: "Sergio García Puente",
      title: "Computer Engineer",
      specialties: "Web Development | QA Testing | IT Support | Cybersecurity",
      description:
        "IT professional focused on software quality, web development, operational support, and application security. Committed to continuous improvement, process automation, and delivering reliable technological solutions.",
      location: "Quilpué, Chile",
      viewProjectsBtn: "View projects",
      downloadCvBtn: "Download CV (PDF)",
    },
    about: {
      heading: "About Me",
      subheading: "Professional profile and technical focus areas",
      paragraphs: [
        "I am a Computer Engineer graduated from DUOC UC, with postgraduate diplomas in industrial cybersecurity, cyberdefense, full-stack development, and project management. My background combines functional and automated software quality assurance (QA), IT infrastructure standardization, and application development.",
        "I focus on building and validating reliable software by applying version control best practices, test automation, and security criteria from the design stage.",
      ],
      highlights: [
        { label: "Degree", value: "Computer Engineer – DUOC UC" },
        {
          label: "Technical Focus",
          value: "QA Testing, Web Development, IT Support & Cybersecurity",
        },
        {
          label: "Methodologies",
          value: "Scrum, BDD (Gherkin) & Continuous Improvement",
        },
        { label: "Location", value: "Quilpué, Valparaíso Region, Chile" },
      ],
    },
    experience: {
      heading: "Professional Experience",
      subheading:
        "Background in quality assurance, test automation, and IT infrastructure",
      items: [
        {
          role: "Functional & Automation QA Tester",
          company: "Accenture – Banco BCI Project",
          period: "October 2025 – February 2026",
          responsibilities: [
            "Test case design using Gherkin.",
            "Test automation with Selenium.",
            "Validation of web and mobile applications.",
            "Issue tracking and management using Jira.",
            "Collaboration under Scrum agile methodologies.",
            "Version control management with Git repositories.",
          ],
        },
        {
          role: "IT Infrastructure & Security Intern",
          company: "Empresas SB",
          period: "September 2023 – December 2023",
          responsibilities: [
            "Validation of DNS controls and extensions.",
            "Workstation standardization through security policies.",
            "Request and incident management via Jira.",
            "Preparation of technical reports.",
          ],
        },
      ],
    },
    projects: {
      heading: "Featured Projects",
      subheading:
        "Solutions focused on software engineering, automation, and security",
      labels: {
        problem: "Problem solved",
        solution: "Implemented solution",
        technologies: "Technologies used",
        viewDetails: "Technical details",
        repository: "GitHub Repository",
        liveDemo: "Live Demo",
      },
      items: [
        {
          id: "nexus-ops-agent",
          title: "NexusOps AI Agent",
          category: "Software Development & Automation",
          description:
            "B2B operational support system featuring structured database queries, document retrieval, and supervised approval workflows.",
          problem:
            "Operational support requires querying order statuses and internal policies without compromising data integrity or executing critical actions unattended.",
          solution:
            "Full-stack application with a Next.js web interface and a Python (FastAPI) REST API integrating SQL queries, PostgreSQL (pgvector) document search, and a human review queue.",
          technologies: [
            "Python",
            "FastAPI",
            "LangGraph",
            "PostgreSQL",
            "pgvector",
            "Next.js",
            "Git",
          ],
          repoUrl: "https://github.com/sergarciap-dev/nexus-ops-agent",
          screenshotPlaceholder: "Operational console and HITL workflow",
        },
        {
          id: "qa-selenium-bdd-suite",
          title: "SecureBank Test Framework – BDD Suite",
          category: "QA & Automation",
          description:
            "Automated testing structure tailored for banking scenarios and critical web workflows under a Behavior-Driven Development approach.",
          problem:
            "Repetitive manual functional testing increases validation lead times prior to production releases.",
          solution:
            "Implementation of readable Gherkin scenarios linked to automated Selenium scripts with execution reporting and CI/CD integration on GitHub.",
          technologies: [
            "Java",
            "Python",
            "Selenium",
            "Gherkin",
            "Cucumber",
            "CI/CD",
            "GitHub",
          ],
          repoUrl:
            "https://github.com/sergarciap-dev/securebank-test-framework",
          screenshotPlaceholder: "BDD suite and execution reports",
        },
        {
          id: "api-security-validation",
          title: "API & Linux Environment Security Validation",
          category: "Cybersecurity",
          description:
            "Technical test suite and checklist for evaluating access controls, session handling, and REST endpoint exposure.",
          problem:
            "Web APIs often expose configuration flaws, insufficient input validation, or weak authentication controls if not systematically audited.",
          solution:
            "Standardization of Postman test collections and verification scripts on Linux services to validate headers, status codes, and access policies.",
          technologies: ["Linux", "Postman", "Python", "SQL", "API Security"],
          repoUrl: "https://github.com/sergarciap-dev/py-security-scanner",
          screenshotPlaceholder: "Endpoint verification checklist",
        },
      ],
    },
    education: {
      heading: "Academic Background",
      subheading: "Higher education, postgraduate diplomas, and certifications",
      items: [
        {
          degree: "Full Stack Java Application Development Trainee",
          institution: "Talento Digital para Chile / SENCE",
          type: "Certification",
        },
        {
          degree: "Certification in Fundamentals of Hacking with AI",
          institution: "8.8 Academy",
          type: "Certification",
        },
        {
          degree: "Certification in Mining Project Management",
          institution: "Mineclass",
          type: "Certification",
        },
        {
          degree: "Diploma in Fundamentals of Industrial Cybersecurity",
          institution: "Universidad de Santiago de Chile",
          type: "Postgraduate Diploma",
        },
        {
          degree: "Diploma in Cybersecurity and Cyberdefense",
          institution: "Universidad Autónoma de Chile",
          type: "Postgraduate Diploma",
        },
        {
          degree: "Computer Engineering (Ingeniería en Informática)",
          institution: "DUOC UC",
          type: "Professional Degree",
        },
      ],
    },
    skills: {
      heading: "Technical Skills",
      subheading: "Knowledge and tools organized by specialty area",
      categories: [
        {
          title: "Software Development",
          skills: [
            "Java",
            "JavaScript",
            "React",
            "Python",
            "SQL",
            "HTML & CSS",
          ],
        },
        {
          title: "QA & Automation",
          skills: [
            "Selenium",
            "Postman",
            "Gherkin",
            "Cucumber",
            "Jira",
            "Jenkins",
          ],
        },
        {
          title: "Cybersecurity",
          skills: [
            "Linux",
            "Application Security",
            "API Security",
            "Vulnerability Analysis",
          ],
        },
        {
          title: "Tools",
          skills: ["Git", "GitHub", "Power BI", "Excel", "Bizagi"],
        },
      ],
    },
    contact: {
      heading: "Contact",
      message:
        "Do you have an interesting project or opportunity? I am open to new professional opportunities in software development, QA, automation, and technology-related areas.",
      emailLabel: "sergiogpuente88@gmail.com",
      locationLabel: "Quilpué, Chile",
      copyAction: "Copy email",
      copiedFeedback: "Email copied",
    },
  },
};
