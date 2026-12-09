export const translations = {
  es: {
    nav: {
      about: "Perfil",
      experience: "Experiencia",
      projects: "Proyectos",
      ctf: "CTFs",
      contact: "Contacto",
    },
    hero: {
      badge: "Disponible para roles TI, Desarrollo & Seguridad",
      greeting: "Hola, soy",
      role: "Desarrollador Full-Stack | DevSecOps & Soporte TI",
      academic:
        "Titulado de Analista Programador y estudiante de 3er año de Ingeniería en Ciberseguridad en INACAP Valparaíso (próximamente en 4to y último año). Apasionado por explorar nuevas tecnologías, automatizar procesos y aprender constantemente entre el desarrollo, la seguridad y el soporte TI.",
      ctaProjects: "Ver Proyectos",
      ctaContact: "Contactar",
    },
    experience: {
      title: "Experiencia & Trayectoria",
      subtitle: "Combinando desarrollo de software, seguridad aplicada y resolución técnica.",
      items: [
        {
          role: "Práctica Profesional — Desarrollo Web, Métricas & Soporte TI",
          company: "Virtualizar",
          period: "360 Horas • Completada",
          description:
            "Desarrollo y mantenimiento a equipos y configuración de seguimiento analítico con Google Analytics.",
          tags: ["Desarrollo Web", "Metricas", "Google Analytics"],
        },
        {
          role: "Soporte TI (Software) & Desarrollador Freelance",
          company: "Independiente • Viña del Mar / Remoto",
          period: "Actualidad",
          description:
            "Diagnóstico y resolución de incidencias a nivel de software y sistemas operativos, optimización de entornos, gestión documental y desarrollo de soluciones web a medida.",
          tags: ["Soporte TI", "Linux / Windows", "Desarrollo Web", "Troubleshooting"],
        },
      ],
    },
    projects: {
      title: "Proyectos Técnicos",
      subtitle: "Arquitecturas web, automatización de seguridad en la nube y telemetría IoT.",
      clientNote: "Nota: Proyecto pausado/no finalizado por desligue comercial con el cliente.",
      viewProject: "Ver despliegue",
      items: [
        {
          title: "Plataforma Coworking (TMM)",
          status: "Desligue de cliente",
          description:
            "Aplicación web full-stack para gestión de reservas de talleres. Desarrollada con arquitectura moderna y desplegada en la nube.",
          note: "El proyecto no llegó a su etapa final debido a un desligue por parte del cliente, manteniendo su base principal funcional.",
          tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
          link: "https://tmmbycrefresh.vercel.app/",
          isClientStopped: true,
        },
        {
          title: "Pipeline CI/CD DevSecOps en AWS",
          status: "Proyecto Universitario",
          description:
            "Aplicación contenerizada con integración continua y análisis automatizado de seguridad (SAST con Semgrep, escaneo de contenedores con Trivy y pruebas DAST) desplegada en AWS EC2.",
          tech: ["Node.js", "Docker", "GitHub Actions", "Semgrep", "Trivy", "AWS EC2"],
          link: "",
          isClientStopped: false,
        },
        {
          title: "Telemetría IoT & Hardware ",
          status: "Proyecto Universitario",
          description:
            "Sistema de captura de datos ambientales mediante Arduino UNO y M5StickC PLUS2 con comunicación UART y alertas automatizadas vía Telegram Bot, además de escáneres Wi-Fi/BLE en C++.",
          tech: ["C++", "Arduino", "M5StickC PLUS2", "UART", "Telegram API"],
          link: "",
          isClientStopped: false,
        },
      ],
    },
    ctf: {
      title: "Ciberseguridad & CTFs",
      subtitle: "Evolución competitiva y aprendizaje ofensivo/defensivo a lo largo de mi carrera.",
      trajectoryTitle: "Trayectoria en Campo de Marte (2024 – 2026)",
      trajectoryDesc:
        "Competidor constante en distintas ediciones del CTF Campo de Marte desde mi primer año universitario (sedes INACAP Valparaíso y UTFSM), resolviendo retos de explotación web, hardware/firmware, criptografía y escalada de privilegios.",
      pressQuote:
        "“Participar en Campo de Marte te conecta con lo que realmente se vive en el mundo de la ciberseguridad.”",
      pressBtn: "Entrevista en edición Campo de Marte 2025 (INACAP)",
      highlightBadge: "Edición 2026 • UTFSM",
      highlightTitle: "Top 6 Individual (de 63) & Múltiples First Bloods",
      highlightDesc:
        "4.540 puntos y 8 flags capturadas en Campo de Marte 2026, destacando en desafíos de Hardware e IoT.",
      linkedinBtn: "Ver publicación en LinkedIn",
      interUnivBadge: "Ataque & Defensa • Competencia Interuniversitaria",
      interUnivTitle: "GlitchRange Attack & Defense y Torneo Interuniversitario INACAP",
      interUnivDesc:
        "Participación en simulación de ciberseguridad Attack & Defense en GlitchRange y en el encuentro interuniversitario realizado en INACAP Valparaíso junto a compañeros de carrera, enfrentando a equipos de Duoc UC y UTFSM en defensa de servicios en tiempo real y explotación.",
      seminarsTitle: "Seminarios & Certificaciones de Participación",
      viewCertBtn: "Ver certificado (PDF)",
      seminars: [
        {
          issuer: "Policía de Investigaciones de Chile (PDI)",
          title: "9° Seminario Internacional de Ciberseguridad",
          date: "Octubre 2026 • Escuela de Investigaciones Policiales",
          description:
            "Enfocado en protección de infraestructura crítica y ciberseguridad (asistente continuo desde la 7ª y 8ª edición).",
          pdf: "/certificados/seminario-pdi-2026.pdf",
        },
        {
          issuer: "ESET Latinoamérica • INACAP",
          title: "ESET Security Days 2025",
          date: "Junio 2025 • Ciclo de Eventos de Seguridad Digital",
          description:
            "Jornada presencial sobre amenazas emergentes, defensa corporativa y tendencias en seguridad digital.",
          pdf: "/certificados/eset-security-days-2025.pdf",
        },
      ],
    },
    footer: {
      title: "¿Conversamos?",
      subtitle:
        "Abierto a oportunidades en Desarrollo Full-Stack, DevSecOps Jr., Soporte TI o Ciberseguridad.",
      copyEmail: "Copiar correo",
      copied: "¡Correo copiado!",
    },
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      ctf: "CTFs",
      contact: "Contact",
    },
    hero: {
      badge: "Open to IT Support, Dev & Security roles",
      greeting: "Hi, I'm",
      role: "Full-Stack Developer | DevSecOps & IT Support",
      academic:
        "Graduated Programmer Analyst and 3rd-year Cybersecurity Engineering student at INACAP Valparaíso (soon entering my 4th and final year). Passionate about exploring new technologies, automating workflows, and continuously learning across development, security, and IT support.",
      ctaProjects: "View Projects",
      ctaContact: "Get in Touch",
    },
    experience: {
      title: "Experience & Background",
      subtitle: "Bridging software development, applied security, and technical troubleshooting.",
      items: [
        {
          role: "Professional Internship — Web Development, Metrics & IT Support",
          company: "Virtualizar",
          period: "360 Hours • Completed",
          description:
            "Equipment development and maintenance, and analytics tracking setup with Google Analytics.",
          tags: ["Web Development", "Metrics", "Google Analytics"],
        },
        {
          role: "IT Support (Software) & Freelance Developer",
          company: "Independent • Viña del Mar / Remote",
          period: "Present",
          description:
            "Software and OS troubleshooting, system optimization, document workflows, and custom web application development.",
          tags: ["IT Support", "Linux / Windows", "Web Dev", "Troubleshooting"],
        },
      ],
    },
    projects: {
      title: "Technical Projects",
      subtitle: "Web architectures, cloud security automation, and IoT telemetry.",
      clientNote: "Note: Project discontinued before final release due to client disengagement.",
      viewProject: "View deployment",
      items: [
        {
          title: "Coworking Platform (TMM)",
          status: "Client Disengaged",
          description:
            "Full-stack web application for workshop booking management. Built with a modern architecture and cloud backend.",
          note: "The project did not reach its final stage due to client disengagement, leaving its core foundation functional.",
          tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
          link: "https://tmmbycrefresh.vercel.app/",
          isClientStopped: true,
        },
        {
          title: "AWS DevSecOps CI/CD Pipeline",
          status: "University Project",
          description:
            "Containerized application featuring automated security gates (SAST with Semgrep, container scanning with Trivy, and DAST testing) deployed on AWS EC2.",
          tech: ["Node.js", "Docker", "GitHub Actions", "Semgrep", "Trivy", "AWS EC2"],
          link: "",
          isClientStopped: false,
        },
        {
          title: "IoT Telemetry & Hardware",
          status: "University Project",
          description:
            "Environmental telemetry prototype using Arduino UNO and M5StickC PLUS2 over UART with automated Telegram Bot alerts, plus custom C++ Wi-Fi/BLE scanners.",
          tech: ["C++", "Arduino", "M5StickC PLUS2", "UART", "Telegram API"],
          link: "",
          isClientStopped: false,
        },
      ],
    },
    ctf: {
      title: "Cybersecurity & CTFs",
      subtitle: "Competitive progression and offensive/defensive practice throughout my degree.",
      trajectoryTitle: "Campo de Marte Track Record (2024 – 2026)",
      trajectoryDesc:
        "Consistent competitor across multiple editions of the Campo de Marte CTF since my freshman year (INACAP Valparaíso and UTFSM venues), solving web exploitation, hardware/firmware, cryptography, and privilege escalation challenges.",
      pressQuote:
        "“Participating in Campo de Marte connects you with what is truly experienced in the cybersecurity world.”",
      pressBtn: "Interview in Campo de Marte 2025 edition (INACAP)",
      highlightBadge: "2026 Edition • UTFSM",
      highlightTitle: "6th Place Individual (out of 63) & Multiple First Bloods",
      highlightDesc:
        "4,540 points and 8 captured flags in Campo de Marte 2026, excelling in Hardware and IoT challenges.",
      linkedinBtn: "View post on LinkedIn",
      interUnivBadge: "Attack & Defense • Inter-University Competition",
      interUnivTitle: "GlitchRange Attack & Defense & INACAP Inter-University CTF",
      interUnivDesc:
        "Participated in a GlitchRange Attack & Defense simulation and the inter-university CTF hosted at INACAP Valparaíso alongside classmates, competing against teams from Duoc UC and UTFSM in real-time service defense and exploitation.",
      seminarsTitle: "Seminars & Participation Certificates",
      viewCertBtn: "View certificate (PDF)",
      seminars: [
        {
          issuer: "Investigations Police of Chile (PDI)",
          title: "9th International Cybersecurity Seminar",
          date: "October 2026 • Police Investigations Academy",
          description:
            "Focused on critical infrastructure protection and cybersecurity (consistent attendee since the 7th and 8th editions).",
          pdf: "/certificados/seminario-pdi-2026.pdf",
        },
        {
          issuer: "ESET Latin America • INACAP",
          title: "ESET Security Days 2025",
          date: "June 2025 • Digital Security Event Series",
          description:
            "In-person seminar covering emerging threats, corporate defense, and digital security trends.",
          pdf: "/certificados/eset-security-days-2025.pdf",
        },
      ],
    },
    footer: {
      title: "Let's Connect",
      subtitle:
        "Open to opportunities in Full-Stack Development, Jr. DevSecOps, IT Support, or Cybersecurity.",
      copyEmail: "Copy email",
      copied: "Email copied!",
    },
  },
};