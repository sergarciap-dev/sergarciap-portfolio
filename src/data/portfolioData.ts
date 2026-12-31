export type Language = "es" | "en";

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  screenshotPlaceholder: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  repoUrl: string;
  demoUrl?: string;
}

export interface PortfolioContent {
  nav: {
    experience: string;
    projects: string;
    about: string;
    skills: string;
    education: string;
    contact: string;
  };
  hero: {
    title: string;
    name: string;
    specialties: string;
    description: string;
    viewProjectsBtn: string;
    location: string;
  };
  experience: {
    heading: string;
    subheading: string;
    items: {
      role: string;
      company: string;
      period: string;
      responsibilities: string[];
    }[];
  };
  projects: {
    heading: string;
    subheading: string;
    labels: {
      viewDetails: string;
      problem: string;
      solution: string;
      technologies: string;
      repository: string;
      liveDemo: string;
    };
    items: ProjectItem[];
  };
  about: {
    heading: string;
    subheading: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
  };
  skills: {
    heading: string;
    subheading: string;
    categories: {
      title: string;
      skills: string[];
    }[];
  };
  education: {
    heading: string;
    subheading: string;
    items: {
      degree: string;
      institution: string;
      type: string;
    }[];
  };
  contact: {
    heading: string;
    message: string;
    emailLabel: string;
    copyAction: string;
    copiedFeedback: string;
    locationLabel: string;
  };
}

export const portfolioData: Record<Language, PortfolioContent> = {
  es: {
    nav: {
      experience: "Experiencia",
      projects: "Proyectos",
      about: "Sobre mí",
      skills: "Habilidades",
      education: "Formación",
      contact: "Contacto",
    },
    hero: {
      title: "Ingeniero en Informática",
      name: "Sergio García Puente",
      specialties: "Desarrollo Web | QA Testing | Soporte TI | Ciberseguridad",
      description:
        "Profesional de informática enfocado en calidad de software, desarrollo web, soporte operacional y seguridad de aplicaciones. Orientado a la mejora continua, automatización de procesos y entrega de soluciones tecnológicas confiables.",
      viewProjectsBtn: "Ver proyectos",
      location: "Quilpué, Chile",
    },
    experience: {
      heading: "Experiencia Profesional",
      subheading:
        "Trayectoria en aseguramiento de calidad, operación y soporte TI.",
      items: [
        {
          role: "QA Tester Funcional y Automatizador",
          company: "Accenture — Proyecto Banco BCI",
          period: "Oct 2025 – Feb 2026",
          responsibilities: [
            "Diseño de casos de prueba en Gherkin (BDD) y automatización de flujos web y móviles con Selenium.",
            "Reducción de tiempos de validación manual en entregas ágiles bajo metodología Scrum.",
            "Gestión y trazabilidad de incidencias en Jira antes de despliegues a producción.",
            "Coordinación de pruebas y control de versiones utilizando Git.",
          ],
        },
        {
          role: "Practicante de Infraestructura y Gestión Operativa",
          company: "Empresas SB",
          period: "Sep 2023 – Dic 2023",
          responsibilities: [
            "Atención a usuarios internos y mesa de ayuda TI, logrando un 98% de resolución en el primer contacto (FCR).",
            "Registro estructurado y trazabilidad de activos e incidencias en plataformas internas.",
            "Soporte a la continuidad operativa y gestión de requerimientos técnicos.",
          ],
        },
      ],
    },
    projects: {
      heading: "Proyectos Destacados",
      subheading:
        "Soluciones orientadas a operación TI, QA, IA y ciberseguridad.",
      labels: {
        viewDetails: "Ver detalle",
        problem: "Desafío",
        solution: "Solución implementada",
        technologies: "Tecnologías utilizadas",
        repository: "Ver repositorio",
        liveDemo: "Ver demo",
      },

      items: [
        {
          id: "incident-sla-triage-portal",
          category: "ITSM / SLA / Ciberseguridad",
          title: "Incident & SLA Triage Portal",
          screenshotPlaceholder:
            "Consola ITSM · SLA en tiempo real · Runbooks · Exportación CSV/JSON",
          description:
            "Portal operativo estilo ITSM para triaje de incidentes, control de tiempos de respuesta (SLA), runbooks aplicables, roles de demo (Operador/Admin) y exportación CSV/JSON.",
          problem:
            "Los equipos de soporte y ciberseguridad operativa necesitan priorizar incidentes críticos (P1–P4), evitar vencimientos de SLA y estandarizar cierres en primer contacto (FCR) sin depender de herramientas pesadas.",
          solution:
            "Se desarrolló una consola autosuficiente en Next.js y TypeScript con métricas en tiempo real (SLA, MTTR, FCR), edición con recálculo automático de vencimientos, runbooks guiados, control de rol de demostración, persistencia en localStorage y exportación en CSV/JSON.",
          technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Lucide React",
            "localStorage",
          ],
          repoUrl: "https://github.com/sergarciap-dev/incident-sla-portal",
          demoUrl: "https://incident-sla-portal.vercel.app/",
        },

        {
          id: "nexusops-ai-agent",
          category: "IA Operativa / Full-Stack",
          title: "NexusOps AI Agent",
          screenshotPlaceholder:
            "Agente operativo · Consultas SQL · Búsqueda vectorial pgvector",
          description:
            "Aplicación full-stack de asistencia operativa con consultas SQL y búsqueda documental vectorial, incorporando aprobación humana supervisada.",
          problem:
            "La consulta manual de bases de datos y documentación interna ralentiza la operación, pero automatizar ejecuciones críticas sin control introduce riesgos de seguridad.",
          solution:
            "Se implementó un agente basado en LangGraph y FastAPI integrado con PostgreSQL (pgvector) y Next.js, incluyendo un flujo de aprobación humana (human-in-the-loop) antes de ejecutar acciones sensibles.",
          technologies: [
            "Next.js",
            "FastAPI",
            "LangGraph",
            "PostgreSQL",
            "pgvector",
            "Git",
          ],
          repoUrl: "https://github.com/sergarciap-dev",
          demoUrl: "https://nexus-ops-agent-xi.vercel.app",
        },

        {
          id: "securebank-qa-framework",
          category: "QA Automation / CI-CD",
          title: "SecureBank Test Framework",
          screenshotPlaceholder:
            "Pruebas BDD · Selenium · Integración continua CI/CD",
          description:
            "Estructura de automatización de pruebas orientada a escenarios bancarios con integración CI/CD para agilizar la validación continua y el control de calidad.",
          problem:
            "Las regresiones manuales en flujos financieros consumían tiempo crítico antes de cada entrega en entornos ágiles.",
          solution:
            "Se estructuró un framework de pruebas automatizadas con Gherkin y Selenium conectado a flujos CI/CD en GitHub para asegurar trazabilidad y detección temprana de defectos.",
          technologies: [
            "QA Automation",
            "Selenium",
            "Gherkin",
            "CI/CD",
            "GitHub",
          ],
          repoUrl: "https://github.com/sergarciap-dev",
          demoUrl:
            "https://github.com/sergarciap-dev/securebank-test-framework/actions",
        },

        {
          id: "luthier-desk",
          category: "Dashboard / CRUD / Supabase",
          title: "LuthierDesk",
          screenshotPlaceholder: "Inventario · Órdenes de venta · Soporte",
          description:
            "Panel administrativo y sistema CRUD para talleres de luthiería. Integra Supabase (PostgreSQL y Auth) para gestionar inventario, órdenes de venta, métricas en USD y tickets de soporte, con diseño responsive desplegado en GitHub Pages.",
          problem:
            "Los talleres y tiendas de instrumentos necesitan centralizar el control de stock, ventas y soporte técnico sin depender de planillas dispersas.",
          solution:
            "Se desarrolló una aplicación web en React y Vite conectada a Supabase (PostgreSQL y Auth) con CRUD de inventario, seguimiento de órdenes, tickets por prioridad y despliegue continuo mediante GitHub Actions.",
          technologies: [
            "React",
            "Vite",
            "Bootstrap",
            "Supabase",
            "GitHub Actions",
          ],
          repoUrl: "https://github.com/sergarciap-dev/luthier-desk",
          demoUrl: "https://sergarciap-dev.github.io/luthier-desk/",
        },

        {
          id: "guitarshop",
          category: "E-commerce / Full Stack / Supabase",
          title: "GuitarSHOP (GuitarLA)",
          screenshotPlaceholder: "Catálogo · Carrito · Pago Stripe · Soporte",
          description:
            "Tienda online de guitarras construida en React y Vite conectada a Supabase. Incluye catálogo dinámico, carrito persistente en localStorage, flujo de pago integrado con Stripe y formulario de soporte enlazado directamente a LuthierDesk.",
          problem:
            "Las tiendas de instrumentos requieren una plataforma web ágil que centralice la exhibición del catálogo, el proceso de compra en línea y la recepción de solicitudes de soporte en un solo ecosistema.",
          solution:
            "Se desarrolló una SPA en React y Vite con HashRouter para GitHub Pages, consumo de datos desde Supabase, carrito con control de cantidades, checkout con Stripe, integración de tickets hacia LuthierDesk y despliegue continuo mediante GitHub Actions.",
          technologies: [
            "React",
            "Vite",
            "Bootstrap",
            "Supabase",
            "Stripe",
            "GitHub Actions",
          ],
          repoUrl: "https://github.com/sergarciap-dev/GuitarSHOP",
          demoUrl: "https://sergarciap-dev.github.io/GuitarSHOP/",
        },

        {
          id: "opspulse-bi",
          category: "Data / BI",
          title: "OpsPulse BI",
          screenshotPlaceholder:
            "Dashboard · KPIs · Gráficos Recharts · Supabase",
          description:
            "Dashboard de inteligencia de negocios y analítica de datos construido con React, Vite, Bootstrap, Recharts y Supabase. Incluye gráficos interactivos, tarjetas KPI e interfaz oscura de alto contraste.",
          problem:
            "Los equipos necesitan centralizar métricas clave e indicadores operativos en una vista clara que permita analizar datos sin depender de hojas de cálculo dispersas.",
          solution:
            "Se desarrolló un dashboard responsivo con React y Vite, visualización de datos interactiva con Recharts, iconografía con Lucide React, paleta dark-slate de alto contraste e integración con Supabase.",
          technologies: [
            "React",
            "Vite",
            "Bootstrap",
            "Recharts",
            "Lucide React",
            "Supabase",
          ],
          repoUrl: "https://github.com/sergarciap-dev/opspulse-bi",
          demoUrl: "https://sergarciap-dev.github.io/opspulse-bi/",
        },
      ],
    },
    about: {
      heading: "Sobre mí",
      subheading:
        "Precisión técnica con enfoque práctico y orientado a la calidad.",
      paragraphs: [
        "Soy Sergio García Puente, Ingeniero en Informática (DUOC UC) radicado en Quilpué, Chile. Combino aseguramiento de calidad (QA funcional y automatizado), desarrollo web, soporte de infraestructura TI y ciberseguridad para entregar soluciones confiables.",
        "Cuento con diplomados en Ciberseguridad y Ciberdefensa, certificación en fundamentos de hacking con IA y experiencia práctica en entornos bancarios y operativos usando herramientas como Git, Jira, Jenkins y Power BI.",
      ],
      highlights: [
        { label: "Formación", value: "Ingeniero en Informática — DUOC UC" },
        {
          label: "Enfoque",
          value: "TI · QA · Desarrollo Web · Ciberseguridad",
        },
        { label: "Ubicación", value: "Quilpué, Región de Valparaíso, Chile" },
        {
          label: "Disponibilidad",
          value: "Inmediata (Presencial / Híbrido / Remoto)",
        },
      ],
    },
    skills: {
      heading: "Habilidades Técnicas",
      subheading: "Herramientas y tecnologías con las que trabajo.",
      categories: [
        {
          title: "Desarrollo Web",
          skills: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "SQL",
            "APIs REST",
          ],
        },
        {
          title: "QA Testing & Automatización",
          skills: [
            "Selenium",
            "Gherkin (BDD)",
            "Pruebas Funcionales",
            "Jira",
            "Scrum",
          ],
        },
        {
          title: "Ciberseguridad & Soporte TI",
          skills: [
            "Ciberseguridad",
            "Ciberdefensa",
            "AppSec & APIs",
            "Linux",
            "Mesa de Ayuda / SLA",
            "Análisis de Vulnerabilidades",
          ],
        },
        {
          title: "Herramientas & Datos",
          skills: ["Git", "GitHub", "Jenkins", "CI/CD", "Power BI", "Vercel"],
        },
      ],
    },
    education: {
      heading: "Formación y Certificaciones",
      subheading: "Estudios formales, diplomados y especializaciones.",
      items: [
        {
          degree: "Ingeniería en Informática",
          institution: "Duoc UC · Mar 2018 – Ene 2024",
          type: "Título",
        },
        {
          degree: "Diplomados en Ciberseguridad y Ciberdefensa",
          institution: "Universidad Autónoma de Chile · Dic 2023 – May 2024",
          type: "Diplomado",
        },
        {
          degree:
            "Certificación en Fundamentos de Hacking con Inteligencia Artificial",
          institution: "8.8 Academy · Abril 2026",
          type: "Certificación",
        },
        {
          degree: "Desarrollo de Aplicaciones Full Stack Java Trainee",
          institution: "Talento Digital para Chile / SENCE · Nov 2026",
          type: "Certificación",
        },
        {
          degree: "Certificación en Gestión de Proyectos Mineros",
          institution: "Mineclass · Abril 2026",
          type: "Certificación",
        },
      ],
    },
    contact: {
      heading: "Contacto",
      message:
        "¿Conversamos sobre una oportunidad laboral o un proyecto? Estoy disponible para roles en TI, QA, Desarrollo y Ciberseguridad.",
      emailLabel: "sergiogpuente88@gmail.com",
      copyAction: "Copiar correo",
      copiedFeedback: "Correo copiado",
      locationLabel: "Quilpué, Región de Valparaíso, Chile",
    },
  },
  en: {
    nav: {
      experience: "Experience",
      projects: "Projects",
      about: "About",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      title: "Computer Engineer",
      name: "Sergio García Puente",
      specialties: "Web Development | QA Testing | IT Support | Cybersecurity",
      description:
        "IT professional focused on software quality, web development, operational support, and application security. Committed to continuous improvement, process automation, and reliable technology solutions.",
      viewProjectsBtn: "View projects",
      location: "Quilpué, Chile",
    },
    experience: {
      heading: "Work Experience",
      subheading:
        "Background in quality assurance, operations, and IT support.",
      items: [
        {
          role: "Functional & Automation QA Tester",
          company: "Accenture — Banco BCI Project",
          period: "Oct 2025 – Feb 2026",
          responsibilities: [
            "Designed test cases in Gherkin (BDD) and automated web and mobile flows with Selenium.",
            "Reduced manual validation times in agile deliveries under Scrum methodology.",
            "Managed and tracked defects in Jira prior to production releases.",
            "Coordinated testing workflows and version control using Git.",
          ],
        },
        {
          role: "Infrastructure & Operational Management Intern",
          company: "Empresas SB",
          period: "Sep 2023 – Dic 2023",
          responsibilities: [
            "Handled internal user requests and IT help desk tickets, achieving a 98% first-contact resolution rate (FCR).",
            "Maintained structured records and traceability of IT assets and incidents.",
            "Supported operational continuity and technical request management.",
          ],
        },
      ],
    },
    projects: {
      heading: "Featured Projects",
      subheading:
        "Solutions focused on IT operations, QA, AI, and cybersecurity.",
      labels: {
        viewDetails: "View details",
        problem: "Challenge",
        solution: "Solution implemented",
        technologies: "Technologies used",
        repository: "View repository",
        liveDemo: "Live demo",
      },
      items: [
        {
          id: "incident-sla-triage-portal",
          category: "ITSM / SLA / Cybersecurity",
          title: "Incident & SLA Triage Portal",
          screenshotPlaceholder:
            "ITSM Console · Real-time SLA · Runbooks · CSV/JSON Export",
          description:
            "ITSM-style operational portal for incident triage, real-time SLA tracking, actionable runbooks, demo roles (Operator/Admin), and CSV/JSON export.",
          problem:
            "Support and operational security teams need to prioritize critical incidents (P1–P4), prevent SLA breaches, and standardize first-contact resolution (FCR) without relying on heavy legacy tooling.",
          solution:
            "Built a self-contained console using Next.js and TypeScript featuring real-time metrics (SLA, MTTR, FCR), incident editing with automatic SLA recalculation, guided runbooks, demo role control, localStorage persistence, and CSV/JSON export.",
          technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Lucide React",
            "localStorage",
          ],
          repoUrl: "https://github.com/sergarciap-dev/incident-sla-portal",
          demoUrl: "https://incident-sla-portal.vercel.app/",
        },
        {
          id: "nexusops-ai-agent",
          category: "Operational AI / Full-Stack",
          title: "NexusOps AI Agent",
          screenshotPlaceholder: "Ops AI Agent · SQL Queries · pgvector Search",
          description:
            "Full-stack operational assistance app with SQL querying and vector document search, featuring human-in-the-loop approval.",
          problem:
            "Manual database and documentation queries slow down operations, while unguarded automated executions introduce security risks.",
          solution:
            "Implemented a LangGraph and FastAPI agent integrated with PostgreSQL (pgvector) and Next.js, requiring human approval before executing critical actions.",
          technologies: [
            "Next.js",
            "FastAPI",
            "LangGraph",
            "PostgreSQL",
            "pgvector",
            "Git",
          ],
          repoUrl: "https://github.com/sergarciap-dev",
        },
        {
          id: "securebank-qa-framework",
          category: "QA Automation / CI-CD",
          title: "SecureBank Test Framework",
          screenshotPlaceholder: "BDD Tests · Selenium · CI/CD Integration",
          description:
            "Test automation framework tailored to banking scenarios with CI/CD integration to streamline continuous validation and quality control.",
          problem:
            "Manual regression testing across financial flows consumed critical time before every agile release.",
          solution:
            "Structured an automated test framework with Gherkin and Selenium connected to GitHub CI/CD pipelines for traceability and early defect detection.",
          technologies: [
            "QA Automation",
            "Selenium",
            "Gherkin",
            "CI/CD",
            "GitHub",
          ],
          repoUrl: "https://github.com/sergarciap-dev",
        },
        {
          id: "luthier-desk",
          category: "Dashboard / CRUD / Supabase",
          title: "LuthierDesk",
          screenshotPlaceholder: "Inventory · Sales orders · Support",
          description:
            "Administrative dashboard and CRUD web application for a guitar store. Integrates Supabase (PostgreSQL and Auth) for inventory, sales orders, USD metrics, and support tickets, with a responsive UI deployed to GitHub Pages.",
          problem:
            "Guitar shops and workshops need to centralize stock, sales, and customer support instead of relying on scattered spreadsheets.",
          solution:
            "Built a React and Vite web app connected to Supabase (PostgreSQL and Auth) featuring inventory CRUD, order tracking, priority-based support tickets, and CI/CD deployment via GitHub Actions.",
          technologies: [
            "React",
            "Vite",
            "Bootstrap",
            "Supabase",
            "GitHub Actions",
          ],
          repoUrl: "https://github.com/sergarciap-dev/luthier-desk",
          demoUrl: "https://sergarciap-dev.github.io/luthier-desk/",
        },
        {
          id: "guitarshop",
          category: "E-commerce / Full Stack / Supabase",
          title: "GuitarSHOP (GuitarLA)",
          screenshotPlaceholder: "Catalog · Cart · Stripe Checkout · Support",
          description:
            "Online guitar store built with React and Vite connected to Supabase. Features a dynamic catalog, persistent shopping cart via localStorage, integrated Stripe checkout flow, and a support form directly linked to LuthierDesk.",
          problem:
            "Instrument stores need a responsive web platform that centralizes product showcasing, online checkout, and customer support intake within a single ecosystem.",
          solution:
            "Built a React and Vite SPA using HashRouter for GitHub Pages, live data fetching from Supabase, quantity-controlled cart management, Stripe checkout integration, support ticket forwarding to LuthierDesk, and continuous deployment via GitHub Actions.",
          technologies: [
            "React",
            "Vite",
            "Bootstrap",
            "Supabase",
            "Stripe",
            "GitHub Actions",
          ],
          repoUrl: "https://github.com/sergarciap-dev/GuitarSHOP",
          demoUrl: "https://sergarciap-dev.github.io/GuitarSHOP/",
        },
        {
          id: "opspulse-bi",
          category: "Data / BI",
          title: "OpsPulse BI",
          screenshotPlaceholder: "Dashboard · KPIs · Recharts · Supabase",
          description:
            "Business intelligence and data analytics dashboard built with React, Vite, Bootstrap, Recharts, and Supabase. Features interactive charts, KPI cards, and a high-contrast dark interface.",
          problem:
            "Teams need a centralized, easy-to-read view to track key metrics and operational indicators without relying on scattered spreadsheets.",
          solution:
            "Built a responsive analytics dashboard using React and Vite, interactive data visualizations with Recharts, Lucide React icons, a high-contrast dark-slate palette, and Supabase integration.",
          technologies: [
            "React",
            "Vite",
            "Bootstrap",
            "Recharts",
            "Lucide React",
            "Supabase",
          ],
          repoUrl: "https://github.com/sergarciap-dev/opspulse-bi",
          demoUrl: "https://sergarciap-dev.github.io/opspulse-bi/",
        },
      ],
    },
    about: {
      heading: "About Me",
      subheading:
        "Technical precision with a practical, quality-driven mindset.",
      paragraphs: [
        "I am Sergio García Puente, a Computer Engineer (DUOC UC) based in Quilpué, Chile. I combine quality assurance (functional and automated QA), web development, IT infrastructure support, and cybersecurity to deliver reliable solutions.",
        "Backed by diplomas in Cybersecurity and Cyberdefense, a certification in AI-assisted hacking fundamentals, and hands-on experience in banking and operational environments using Git, Jira, Jenkins, and Power BI.",
      ],
      highlights: [
        { label: "Degree", value: "Computer Engineering — DUOC UC" },
        {
          label: "Focus",
          value: "IT · QA · Web Development · Cybersecurity",
        },
        { label: "Location", value: "Quilpué, Valparaíso Region, Chile" },
        {
          label: "Availability",
          value: "Immediate (On-site / Hybrid / Remote)",
        },
      ],
    },
    skills: {
      heading: "Technical Skills",
      subheading: "Tools and technologies I work with.",
      categories: [
        {
          title: "Web Development",
          skills: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "SQL",
            "REST APIs",
          ],
        },
        {
          title: "QA Testing & Automation",
          skills: [
            "Selenium",
            "Gherkin (BDD)",
            "Functional Testing",
            "Jira",
            "Scrum",
          ],
        },
        {
          title: "Cybersecurity & IT Support",
          skills: [
            "Cybersecurity",
            "Cyberdefense",
            "AppSec & APIs",
            "Linux",
            "Help Desk / SLA",
            "Vulnerability Analysis",
          ],
        },
        {
          title: "Tools & Data",
          skills: ["Git", "GitHub", "Jenkins", "CI/CD", "Power BI", "Vercel"],
        },
      ],
    },
    education: {
      heading: "Education & Certifications",
      subheading: "Academic degrees, diplomas, and specializations.",
      items: [
        {
          degree: "Computer Engineering",
          institution: "Duoc UC · Mar 2018 – Jan 2024",
          type: "Degree",
        },
        {
          degree: "Diplomas in Cybersecurity and Cyberdefense",
          institution: "Universidad Autónoma de Chile · Dec 2023 – May 2024",
          type: "Diploma",
        },
        {
          degree: "Certification in AI-Assisted Hacking Fundamentals",
          institution: "8.8 Academy · April 2026",
          type: "Certification",
        },
        {
          degree: "Full Stack Java Application Development Trainee",
          institution: "Talento Digital para Chile / SENCE · Nov 2026",
          type: "Certification",
        },
        {
          degree: "Certification in Mining Project Management",
          institution: "Mineclass · April 2026",
          type: "Certification",
        },
      ],
    },
    contact: {
      heading: "Contact",
      message:
        "Let's talk about a role or project. I am open to opportunities in IT, QA, Development, and Cybersecurity.",
      emailLabel: "sergiogpuente88@gmail.com",
      copyAction: "Copy email",
      copiedFeedback: "Email copied",
      locationLabel: "Quilpué, Valparaíso Region, Chile",
    },
  },
};
