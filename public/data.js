/* ============================================================
   DATA — Steven Vallejo Ortiz CV (técnico)
   Fuente única: datos-maestros-completos.md
   Objetivo: CERO pérdida de información. Bilingüe ES/EN.
   ============================================================ */
window.CV_DATA = {

  /* ---------- UI strings ---------- */
  ui: {
    es: {
      skipLink: "Saltar al contenido",
      role: "Software Engineer",
      navAbout: "Perfil", navSkills: "Skills", navExperience: "Experiencia",
      navProjects: "Proyectos", navPortfolio: "Portafolio", navContact: "Contacto",
      heroKicker: "Software Engineer · Backend · Cloud/DevOps · automatización con IA · programando desde 2013",
      heroHeadline: "Construyo sistemas backend, plataformas SaaS, flujos de automatización e infraestructura cloud, y los llevo a producción de forma confiable.",
      heroSub: "Esto lo hago porque me apasiona: empecé de muy joven y sigo en lo mismo trece años después. Trabajo principalmente con Node.js/NestJS, PostgreSQL, Docker, Linux y GCP. He trabajado como CTO / Jefe de Sistemas, ingeniero backend senior y SysAdmin, y construí un ecosistema SaaS empresarial multi-tenant.",
      heroChipLoc: "Medellín, Colombia · GMT-5",
      heroChipExp: "Programando desde 2013 · 13 años",
      heroChipRemote: "Remoto desde Colombia · Presencial/híbrido en Medellín y Valle de Aburrá",
      ctaCv: "Descargar CV (PDF)",
      ctaAts: "CV ATS",
      ctaAi: "CV completo (para bots)",
      aiNote: "CV completo: trayectoria entera, tecnologías por empresa e inventario íntegro, para formularios y filtros automáticos.",
      ctaEmail: "Escríbeme",
      atsNote: "Mismo perfil en dos formatos: visual y de una columna para selección. Ambos incluyen enlaces a proyectos y trayectoria completa.",
      aboutProfile: "Ingeniero de software backend con 13 años programando —desde el videojuego que publiqué en Google Play en 2013— y más de una década de sistemas en producción. Node.js/NestJS, TypeScript, PostgreSQL, Docker, Linux y GCP: construí y opero un SaaS multi-tenant con e-commerce, POS con facturación electrónica DIAN y créditos, en producción con clientes reales, más automatización con IA (LLM, RAG, MCP, OCR) que reemplaza trabajo manual. He ejercido como CTO / Jefe de Sistemas, backend senior y SysAdmin. La filosofía que estudio en la Universidad de Antioquia la convierto en ingeniería: lógica formal ejecutable con SAT solver CDCL propio y más de 6.000 pruebas, hoy en sistemas de agentes en producción (Cauce V3, Ágora).",
      skillsTitle: "Skills & Tecnologías",
      skillsLead: "Tecnologías que uso en producción, agrupadas por nivel cualitativo: Avanzado · Intermedio · Familiar.",
      skillsAllOpen: "Ver todas mis tecnologías",
      skillsAllNote: "Inventario completo, sin recortes: todo lo que he usado en producción o en proyectos propios, en orden alfabético.",
      expLead: "Experiencia profesional y proyectos propios en backend e IA. Critertec finalizó en junio de 2026; Humanizar Systems es un emprendimiento propio y Finca Directa un vínculo por prestación de servicios. Trayectoria completa debajo.",
      expArchive: "Ver trayectoria completa",
      eduTitle: "Formación",
      langTitle: "Idiomas",
      projTitle: "Proyectos propios principales",
      projLead: "Trabajo propio en producción y pruebas técnicas de extremo a extremo.",
      achTitle: "Logros",
      portLead: "Catálogo completo de proyectos: programación, ciencia, simulación y juegos.",
      svcTitle: "Servicios",
      navContact: "Contacto",
      footerNote: "Medellín, Colombia · Software Engineer",
      lvlAdvanced: "Avanzado", lvlInter: "Intermedio", lvlFamiliar: "Familiar",
      liveBadge: "En vivo", repoBadge: "Repo", npmBadge: "npm",
      svcIntro: "Modelo PYME: precio cerrado + propiedad total del cliente + pago 40/30/30 + 10 iteraciones / 1 mes + infraestructura a nombre del cliente. Freelance: USD 35–50/h. Tarifa mínima COP 80.000/h.",
      backedBy: "Respaldo:"
    },
    en: {
      skipLink: "Skip to content",
      role: "Software Engineer",
      navAbout: "Profile", navSkills: "Skills", navExperience: "Experience",
      navProjects: "Projects", navPortfolio: "Portfolio", navContact: "Contact",
      heroKicker: "Software Engineer · Backend · Cloud/DevOps · AI-powered automation · coding since 2013",
      heroHeadline: "I build backend systems, SaaS platforms, automation workflows and cloud infrastructure, and ship them to production reliably.",
      heroSub: "I do this because I love it: I started very young and I am still at it thirteen years later. I work mainly with Node.js/NestJS, PostgreSQL, Docker, Linux and GCP. I've worked as CTO / Head of Systems, senior backend engineer and SysAdmin, and built a multi-tenant enterprise SaaS ecosystem.",
      heroChipLoc: "Medellín, Colombia · GMT-5",
      heroChipExp: "Coding since 2013 · 13 years",
      heroChipRemote: "Remote from Colombia · On-site/hybrid in Medellín and Valle de Aburrá",
      ctaCv: "Download CV (PDF)",
      ctaAts: "ATS CV",
      ctaAi: "Full CV (for bots)",
      aiNote: "Full CV: entire career history, technologies per company and the complete inventory, for automated forms and filters.",
      ctaEmail: "Email me",
      atsNote: "One profile, two formats: visual and single-column for recruiting. Both link to projects and the full career history.",
      aboutProfile: "Backend software engineer with 13 years of coding —since the game I published on Google Play in 2013— and over a decade of systems in production. Node.js/NestJS, TypeScript, PostgreSQL, Docker, Linux and GCP: I built and run a multi-tenant SaaS with e-commerce, POS with Colombian DIAN e-invoicing and credit management, live with real clients, plus AI automation (LLM, RAG, MCP, OCR) that replaces manual work. I have worked as CTO / Head of Systems, senior backend engineer and SysAdmin. I turn the philosophy I study at Universidad de Antioquia into engineering: executable formal logic with a custom CDCL SAT solver and 6,000+ tests, now running in production agent systems (Cauce V3, Agora).",
      skillsTitle: "Skills & Technologies",
      skillsLead: "Technologies I use in production, grouped by qualitative level: Advanced · Intermediate · Familiar.",
      skillsAllOpen: "See every technology",
      skillsAllNote: "Full inventory, nothing trimmed: everything I have used in production or in my own projects, alphabetically.",
      expLead: "Professional experience and own projects in backend and AI. The Critertec contract ended in June 2026; Humanizar Systems is my own venture, and Finca Directa is a service-contract engagement. Full history below.",
      expArchive: "View full career history",
      eduTitle: "Education",
      langTitle: "Languages",
      projTitle: "Main own projects",
      projLead: "Own production work and end-to-end technical proofs.",
      achTitle: "Achievements",
      portLead: "Full project catalog: programming, science, simulation, and games.",
      svcTitle: "Services",
      navContact: "Contact",
      footerNote: "Medellín, Colombia · Software Engineer",
      lvlAdvanced: "Advanced", lvlInter: "Intermediate", lvlFamiliar: "Familiar",
      liveBadge: "Live", repoBadge: "Repo", npmBadge: "npm",
      svcIntro: "SMB model: fixed price + full client ownership + 40/30/30 payment + 10 iterations / 1 month + infrastructure under the client's name. Freelance: USD 35–50/h. Minimum rate COP 80,000/h.",
      backedBy: "Backed by:"
    }
  },

  /* ---------- Epigraphs ---------- */
  epigraphs: {
    es: [
      "Multiplica fuerza. No fabrica criterio.",
      "No empiezo por el código. Empiezo preguntando qué problema humano se esconde detrás del problema técnico.",
      "La abstracción no es alejarse del problema. Es verlo desde la altura exacta.",
      "Pensar antes de construir."
    ],
    en: [
      "It multiplies force. It doesn't manufacture judgment.",
      "I don't start with code. I start by asking what human problem hides behind the technical one.",
      "Abstraction is not stepping away from the problem. It's seeing it from exactly the right height.",
      "Think before you build."
    ]
  },

  /* ---------- Capabilities ---------- */
  capabilities: {
    es: [
      { h: "IA agéntica, LLMs y RAG", p: "Agentes que ejecutan acciones, no solo chat." },
      { h: "Backend y APIs", p: "NestJS / Node · microservicios · Postgres." },
      { h: "Arquitectura distribuida", p: "Sistemas multi-tenant en producción." },
      { h: "Cloud · DevOps · Linux", p: "Docker · Cloud Run · infraestructura propia." },
      { h: "Frontend", p: "Next.js / React · PWA · SEO." },
      { h: "Automatización de procesos", p: "OCR · integraciones · harnesses con IA." }
    ],
    en: [
      { h: "Agentic AI, LLMs & RAG", p: "Agents that execute actions, not just chat." },
      { h: "Backend & APIs", p: "NestJS / Node · microservices · Postgres." },
      { h: "Distributed architecture", p: "Multi-tenant systems in production." },
      { h: "Cloud · DevOps · Linux", p: "Docker · Cloud Run · own infrastructure." },
      { h: "Frontend", p: "Next.js / React · PWA · SEO." },
      { h: "Process automation", p: "OCR · integrations · AI harnesses." }
    ]
  },

  /* ---------- Stack summary ---------- */
  stack: {
    es: [
      { k: "Backend", v: "Node.js · NestJS · Express · TypeScript · Python · PHP/Laravel · REST · GraphQL · WebSockets" },
      { k: "Frontend", v: "Next.js 15 · React (Redux, sagas, ReactContext) · React Native · Tailwind · SCSS · PWA · Angular · Vue.js" },
      { k: "Datos", v: "PostgreSQL · MariaDB · MySQL · MongoDB · Redis · SQLite · Firebase · Neo4j · DynamoDB" },
      { k: "Infra/DevOps", v: "Docker · Linux · GCP/Cloud Run · Vercel · Git · CI/CD · GitHub Actions · RabbitMQ · Firebase · Render · AWS · Azure · Neon" },
      { k: "IA/Agentes", v: "LLMs (OpenAI, Anthropic, Gemini, DeepSeek, xAI) · RAG · Agentes · MCP · PyTorch · TensorFlow · Hugging Face · CUDA · vLLM · Ollama · Whisper · Stable Diffusion" },
      { k: "Seguridad", v: "Firebase Auth · JWT · OAuth2 · HMAC · AES-256-GCM · bcrypt · PBKDF2" },
      { k: "Agentes/MCP", v: "Orquestación de flotas (Cauce V3) · servidores MCP propios · tool-calling · sub-agentes · BYOK · multi-LLM con fallback · observabilidad" },
      { k: "Automatización", v: "RPA · CDP/Puppeteer · APIs Google Workspace · Telegram Bot API · WhatsApp Cloud API · facturación DIAN · Wompi/Mercado Pago · webhooks firmados" },
      { k: "Métodos", v: "SAT solver CDCL · MLTT · ABM · ODE/PDE · DRL · NLP sin IA · OCR · RPA · pub/sub · CQRS" },
      { k: "Hardware propio", v: "PC 32 hilos · 2 GPUs (RTX 5070 Ti + RTX 2060) · 125 GB RAM · 5 monitores · servidores en casa" }
    ],
    en: [
      { k: "Backend", v: "Node.js · NestJS · Express · TypeScript · Python · PHP/Laravel · REST · GraphQL · WebSockets" },
      { k: "Frontend", v: "Next.js 15 · React (Redux, sagas, ReactContext) · React Native · Tailwind · SCSS · PWA · Angular · Vue.js" },
      { k: "Data", v: "PostgreSQL · MariaDB · MySQL · MongoDB · Redis · SQLite · Firebase · Neo4j · DynamoDB" },
      { k: "Infra/DevOps", v: "Docker · Linux · GCP/Cloud Run · Vercel · Git · CI/CD · GitHub Actions · RabbitMQ · Firebase · Render · AWS · Azure · Neon" },
      { k: "AI/Agents", v: "LLMs (OpenAI, Anthropic, Gemini, DeepSeek, xAI) · RAG · Agents · MCP · PyTorch · TensorFlow · Hugging Face · CUDA · vLLM · Ollama · Whisper · Stable Diffusion" },
      { k: "Security", v: "Firebase Auth · JWT · OAuth2 · HMAC · AES-256-GCM · bcrypt · PBKDF2" },
      { k: "Agents/MCP", v: "Fleet orchestration (Cauce V3) · custom MCP servers · tool-calling · sub-agents · BYOK · multi-LLM fallback · observability" },
      { k: "Automation", v: "RPA · CDP/Puppeteer · Google Workspace APIs · Telegram Bot API · WhatsApp Cloud API · DIAN e-invoicing · Wompi/Mercado Pago · signed webhooks" },
      { k: "Methods", v: "SAT solver CDCL · MLTT · ABM · ODE/PDE · DRL · NLP without AI · OCR · RPA · pub/sub · CQRS" },
      { k: "Own hardware", v: "32-thread PC · 2 GPUs (RTX 5070 Ti + RTX 2060) · 125 GB RAM · 5 monitors · home servers" }
    ]
  },

  /* ---------- Skills (with level, 13 categories) ---------- */
  skillCategories: [
    {
      es: "Desarrollo Backend", en: "Backend Development",
      skills: [
        { es: "Flask", en: "Flask", lvl: 80, since: 2017 },
        { es: "TypeScript", en: "TypeScript", lvl: 99, since: 2016 },
        { es: "Node.js", en: "Node.js", lvl: 95, since: 2016 },
        { es: "NestJS", en: "NestJS", lvl: 93, since: 2016 },
        { es: "Hapi", en: "Hapi", lvl: 92, since: 2017 },
        { es: "Python", en: "Python", lvl: 91, since: 2017 },
        { es: "Express", en: "Express", lvl: 90, since: 2018 },
        { es: "PHP", en: "PHP", lvl: 88, since: 2014 },
        { es: "Laravel", en: "Laravel", lvl: 80, since: 2018 },
        { es: "Symfony", en: "Symfony", lvl: 70, since: 2018 },
        { es: "Bash", en: "Bash", lvl: 65, since: 2019 },
        { es: "SLIM Framework", en: "SLIM Framework", lvl: 60, since: 2019 },
        { es: ".NET", en: ".NET", lvl: 45, since: 2021 },
        { es: "C#", en: "C#", lvl: 40, since: 2012 },
        { es: "Fastify", en: "Fastify", lvl: 88, since: 2026 },
        { es: "FastAPI", en: "FastAPI", lvl: 85, since: 2024 },
        { es: "Zod (contratos tipados)", en: "Zod (typed contracts)", lvl: 90, since: 2024 },
        { es: "TypeORM", en: "TypeORM", lvl: 88, since: 2021 },
        { es: "socket.io (tiempo real)", en: "socket.io (real-time)", lvl: 85, since: 2023 },
        { es: "Turborepo / monorepos", en: "Turborepo / monorepos", lvl: 80, since: 2025 },
        { es: "Vitest", en: "Vitest", lvl: 85, since: 2025 },
        { es: "Jest", en: "Jest", lvl: 90, since: 2018 },
        { es: "Testcontainers", en: "Testcontainers", lvl: 70, since: 2026 },
        { es: "esbuild / SWC", en: "esbuild / SWC", lvl: 75, since: 2024 },
        { es: "better-sqlite3", en: "better-sqlite3", lvl: 70, since: 2025 }
      ]
    },
    {
      es: "Desarrollo Frontend", en: "Frontend Development",
      skills: [
        { es: "ReactJS (Redux, sagas, ReactContext)", en: "ReactJS (Redux, sagas, ReactContext)", lvl: 95, since: 2016 },
        { es: "Next.js", en: "Next.js", lvl: 93, since: 2018 },
        { es: "JavaScript", en: "JavaScript", lvl: 90, since: 2016 },
        { es: "HTML", en: "HTML", lvl: 85, since: 2017 },
        { es: "CSS3 (Bootstrap, MaterialUI, Bulma)", en: "CSS3 (Bootstrap, MaterialUI, Bulma)", lvl: 80, since: 2017 },
        { es: "PySimpleGUI", en: "PySimpleGUI", lvl: 78, since: 2018 },
        { es: "Angular", en: "Angular", lvl: 75, since: 2018 },
        { es: "React Native", en: "React Native", lvl: 75, since: 2018 },
        { es: "Laravel Blade / Symfony Twig", en: "Laravel Blade / Symfony Twig", lvl: 70, since: 2018 },
        { es: "Vue.js (Vuex)", en: "Vue.js (Vuex)", lvl: 60, since: 2019 },
        { es: "Tailwind CSS", en: "Tailwind CSS", lvl: 88, since: 2023 },
        { es: "Vite", en: "Vite", lvl: 85, since: 2023 },
        { es: "Radix UI / shadcn", en: "Radix UI / shadcn", lvl: 80, since: 2025 },
        { es: "MDX", en: "MDX", lvl: 78, since: 2024 },
        { es: "xterm.js (terminal web)", en: "xterm.js (web terminal)", lvl: 70, since: 2024 },
        { es: "D3.js", en: "D3.js", lvl: 65, since: 2024 },
      ]
    },
    {
      es: "DevOps y Cloud", en: "DevOps & Cloud",
      skills: [
        { es: "Git, GitHub, BitBucket, GitLab", en: "Git, GitHub, BitBucket, GitLab", lvl: 95, since: 2016 },
        { es: "Firebase", en: "Firebase", lvl: 93, since: 2020 },
        { es: "Hosting con Linux", en: "Linux Hosting", lvl: 92, since: 2014 },
        { es: "Docker", en: "Docker", lvl: 91, since: 2020 },
        { es: "Vercel", en: "Vercel", lvl: 90, since: 2022 },
        { es: "Google Cloud", en: "Google Cloud", lvl: 80, since: 2020 },
        { es: "Render", en: "Render", lvl: 78, since: 2023 },
        { es: "RabbitMQ / Apache Kafka", en: "RabbitMQ / Apache Kafka", lvl: 70, since: 2018 },
        { es: "GitHub Actions", en: "GitHub Actions", lvl: 65, since: 2019 },
        { es: "Google Artifacts", en: "Google Artifacts", lvl: 65, since: 2019 },
        { es: "AWS", en: "AWS", lvl: 60, since: 2023 },
        { es: "Amazon SQS", en: "Amazon SQS", lvl: 30, since: 2024 },
        { es: "Google Pub/Sub", en: "Google Pub/Sub", lvl: 30, since: 2024 },
        { es: "ZeroMQ", en: "ZeroMQ", lvl: 30, since: 2022 },
        { es: "Neon", en: "Neon", lvl: 30, since: 2024 },
        { es: "Azure", en: "Azure", lvl: 25, since: 2024 },
        { es: "Docker Compose", en: "Docker Compose", lvl: 92, since: 2020 },
        { es: "Caddy (reverse proxy, TLS)", en: "Caddy (reverse proxy, TLS)", lvl: 88, since: 2024 },
        { es: "systemd / cron", en: "systemd / cron", lvl: 88, since: 2018 },
        { es: "Cloud Run", en: "Cloud Run", lvl: 85, since: 2023 },
        { es: "Headscale / Tailscale / NetBird (malla VPN)", en: "Headscale / Tailscale / NetBird (VPN mesh)", lvl: 82, since: 2025 },
        { es: "Nginx", en: "Nginx", lvl: 75, since: 2019 },
        { es: "ZFS / RAID / NAS", en: "ZFS / RAID / NAS", lvl: 72, since: 2023 },
        { es: "Wazuh (SIEM)", en: "Wazuh (SIEM)", lvl: 62, since: 2025 },
        { es: "fail2ban / hardening Linux", en: "fail2ban / Linux hardening", lvl: 70, since: 2024 },
        { es: "Empaquetado .deb", en: "Debian .deb packaging", lvl: 60, since: 2024 },
        { es: "Prometheus", en: "Prometheus", lvl: 55, since: 2025 }
      ]
    },
    {
      es: "Bases de Datos", en: "Databases",
      skills: [
        { es: "PostgreSQL", en: "PostgreSQL", lvl: 99, since: 2016 },
        { es: "MariaDB", en: "MariaDB", lvl: 98, since: 2016 },
        { es: "MySQL", en: "MySQL", lvl: 95, since: 2016 },
        { es: "MongoDB", en: "MongoDB", lvl: 93, since: 2018 },
        { es: "Neo4j / GraphDB (Grafos)", en: "Neo4j / GraphDB", lvl: 80, since: 2023 },
        { es: "SQLite", en: "SQLite", lvl: 60, since: 2018 },
        { es: "DynamoDB", en: "DynamoDB", lvl: 41, since: 2022 },
        { es: "CouchDB", en: "CouchDB", lvl: 30, since: 2019 },
        { es: "Cassandra", en: "Cassandra", lvl: 20, since: 2019 },
        { es: "ElasticSearch", en: "ElasticSearch", lvl: 10, since: 2023 },
        { es: "SQL (consultas, migraciones, índices, optimización)", en: "SQL (queries, migrations, indexing, tuning)", lvl: 95, since: 2016 },
        { es: "SQL Server", en: "SQL Server", lvl: 62, since: 2018 },
        { es: "ChromaDB (vectorial)", en: "ChromaDB (vector store)", lvl: 75, since: 2024 },
        { es: "Redis / Upstash (Redis serverless)", en: "Redis / Upstash (serverless Redis)", lvl: 68, since: 2026 },
        { es: "Firestore", en: "Firestore", lvl: 80, since: 2020 }
      ]
    },
    {
      es: "Inteligencia Artificial y Machine Learning", en: "AI & Machine Learning",
      skills: [
        { es: "Numpy, Wolfram Alpha, PNL", en: "Numpy, Wolfram Alpha, NLP", lvl: 90, since: 2018 },
        { es: "TensorFlow, PyTorch", en: "TensorFlow, PyTorch", lvl: 85, since: 2019 },
        { es: "Hugging Face", en: "Hugging Face", lvl: 83, since: 2019 },
        { es: "Stable Diffusion", en: "Stable Diffusion", lvl: 80, since: 2019 },
        { es: "CUDA", en: "CUDA", lvl: 75, since: 2019 },
        { es: "Paralelización", en: "Parallelization", lvl: 70, since: 2019 },
        { es: "Matplotlib", en: "Matplotlib", lvl: 65, since: 2019 },
        { es: "OpenCV", en: "OpenCV", lvl: 40, since: 2019 },
        { es: "Keras", en: "Keras", lvl: 35, since: 2019 },
        { es: "Pandas", en: "Pandas", lvl: 30, since: 2018 },
        { es: "RAG híbrido (BGE-M3 + BM25)", en: "Hybrid RAG (BGE-M3 + BM25)", lvl: 85, since: 2024 },
        { es: "vLLM", en: "vLLM", lvl: 78, since: 2025 },
        { es: "llama.cpp / GGUF (cuantización)", en: "llama.cpp / GGUF (quantization)", lvl: 75, since: 2024 },
        { es: "Whisper / faster-whisper (STT)", en: "Whisper / faster-whisper (STT)", lvl: 80, since: 2025 },
        { es: "TTS (Kokoro, ElevenLabs)", en: "TTS (Kokoro, ElevenLabs)", lvl: 78, since: 2025 },
        { es: "OCR (Surya, Tesseract)", en: "OCR (Surya, Tesseract)", lvl: 82, since: 2023 },
        { es: "Fine-tuning / cuantización en GPU", en: "Fine-tuning / GPU quantization", lvl: 65, since: 2024 }
      ]
    },
    {
      es: "Herramientas de IA", en: "AI Tools",
      skills: [
        { es: "ChatGPT", en: "ChatGPT", lvl: 95, since: 2022 },
        { es: "GitHub Copilot / TabNine", en: "GitHub Copilot / TabNine", lvl: 93, since: 2023 },
        { es: "OpenAI API", en: "OpenAI API", lvl: 90, since: 2022 },
        { es: "Google Cloud AI", en: "Google Cloud AI", lvl: 80, since: 2023 },
        { es: "Google Gemini", en: "Google Gemini", lvl: 75, since: 2024 },
        { es: "DeepSeek", en: "DeepSeek", lvl: 70, since: 2024 },
        { es: "Claude (Anthropic)", en: "Claude (Anthropic)", lvl: 65, since: 2024 },
        { es: "Llama", en: "Llama", lvl: 60, since: 2023 },
        { es: "MCP · Model Context Protocol (servidores propios)", en: "MCP · Model Context Protocol (own servers)", lvl: 92, since: 2025 },
        { es: "Claude Code", en: "Claude Code", lvl: 90, since: 2025 },
        { es: "Codex CLI", en: "Codex CLI", lvl: 85, since: 2025 },
        { es: "Gemini CLI", en: "Gemini CLI", lvl: 80, since: 2025 },
        { es: "Ollama", en: "Ollama", lvl: 78, since: 2024 },
        { es: "MiniMax", en: "MiniMax", lvl: 70, since: 2026 },
        { es: "xAI / Grok", en: "xAI / Grok", lvl: 60, since: 2025 }
      ]
    },
    {
      es: "Paradigmas y Protocolos", en: "Paradigms & Protocols",
      skills: [
        { es: "REST", en: "REST", lvl: 100, since: 2013 },
        { es: "Orientado a Objetos", en: "Object-Oriented", lvl: 95, since: 2013 },
        { es: "Funcional", en: "Functional", lvl: 90, since: 2014 },
        { es: "GraphQL", en: "GraphQL", lvl: 85, since: 2017 },
        { es: "Procedural", en: "Procedural", lvl: 85, since: 2015 },
        { es: "Reactivo", en: "Reactive", lvl: 80, since: 2015 },
        { es: "Orientado a Eventos", en: "Event-Driven", lvl: 80, since: 2016 },
        { es: "Programación lógica", en: "Logic programming", lvl: 75, since: 2019 },
        { es: "Concurrente", en: "Concurrent", lvl: 65, since: 2015 },
        { es: "WebSocket", en: "WebSocket", lvl: 60, since: 2013 },
        { es: "RPC", en: "RPC", lvl: 52, since: 2023 },
        { es: "MQTT", en: "MQTT", lvl: 51, since: 2023 },
        { es: "Declarativo", en: "Declarative", lvl: 50, since: 2015 },
        { es: "Orientado a Aspectos", en: "Aspect-Oriented", lvl: 40, since: 2018 },
        { es: "SOAP", en: "SOAP", lvl: 40, since: 2018 },
        { es: "Programación Estructurada", en: "Structured Programming", lvl: 40, since: 2018 },
        { es: "Metaprogramación", en: "Metaprogramming", lvl: 38, since: 2023 },
        { es: "gRPC", en: "gRPC", lvl: 20, since: 2023 }
      ]
    },
    {
      es: "Gestión de Proyectos", en: "Project Management",
      skills: [
        { es: "SCRUM, KANBAN, LEAN", en: "SCRUM, KANBAN, LEAN", lvl: 85, since: 2017 },
        { es: "Trello, JIRA, ClickUp", en: "Trello, JIRA, ClickUp", lvl: 70, since: 2018 },
        { es: "TDD, UML", en: "TDD, UML", lvl: 70, since: 2018 },
        { es: "Notion", en: "Notion", lvl: 50, since: 2020 },
        { es: "Excel", en: "Excel", lvl: 35, since: 2013 },
        { es: "Obsidian / documentación viva", en: "Obsidian / living documentation", lvl: 80, since: 2022 },
        { es: "Runbooks y postmortems", en: "Runbooks and postmortems", lvl: 78, since: 2024 }
      ]
    },
    {
      es: "Desarrollo de Juegos", en: "Game Development",
      skills: [
        { es: "C# Unity 3D", en: "C# Unity 3D", lvl: 80, since: 2013 },
        { es: "Realidad Virtual (Oculus, HTC VIVE)", en: "Virtual Reality (Oculus, HTC VIVE)", lvl: 70, since: 2015 },
        { es: "Realidad Aumentada (Vuforia)", en: "Augmented Reality (Vuforia)", lvl: 70, since: 2015 },
        { es: "Captura de datos en juegos", en: "In-game data capture", lvl: 70, since: 2022 },
        { es: "Roblox", en: "Roblox", lvl: 65, since: 2019 },
        { es: "Decentraland", en: "Decentraland", lvl: 60, since: 2019 },
        { es: "Phaser 3 (2D web)", en: "Phaser 3 (2D web)", lvl: 65, since: 2025 }
      ]
    },
    {
      es: "Agentes y Orquestación de IA", en: "AI Agents & Orchestration",
      skills: [
        { es: "Orquestación de flotas de agentes (Cauce V3)", en: "Agent-fleet orchestration (Cauce V3)", lvl: 92, since: 2025 },
        { es: "Tool-calling y registro de herramientas", en: "Tool-calling and tool registries", lvl: 90, since: 2024 },
        { es: "Contratos de entrega y enrutamiento multi-tenant", en: "Delivery contracts and multi-tenant routing", lvl: 88, since: 2025 },
        { es: "Sub-agentes y ejecución en paralelo", en: "Sub-agents and parallel execution", lvl: 88, since: 2025 },
        { es: "BYOK y gestión de credenciales de modelo", en: "BYOK and model credential management", lvl: 85, since: 2024 },
        { es: "Multi-LLM con cadena de reserva", en: "Multi-LLM with fallback chains", lvl: 85, since: 2025 },
        { es: "Observabilidad y trazas de agentes", en: "Agent observability and tracing", lvl: 78, since: 2025 },
        { es: "Evaluación y guardas de salida", en: "Evaluation and output guards", lvl: 75, since: 2025 }
      ]
    },
    {
      es: "Automatización e Integraciones", en: "Automation & Integrations",
      skills: [
        { es: "RPA / automatización de procesos", en: "RPA / process automation", lvl: 92, since: 2021 },
        { es: "Chrome DevTools Protocol (CDP)", en: "Chrome DevTools Protocol (CDP)", lvl: 88, since: 2024 },
        { es: "Puppeteer / Playwright", en: "Puppeteer / Playwright", lvl: 85, since: 2022 },
        { es: "APIs de Google Workspace (Gmail, Calendar, Drive, Docs, Sheets)", en: "Google Workspace APIs (Gmail, Calendar, Drive, Docs, Sheets)", lvl: 88, since: 2024 },
        { es: "Telegram Bot API", en: "Telegram Bot API", lvl: 85, since: 2025 },
        { es: "WhatsApp Business Cloud API", en: "WhatsApp Business Cloud API", lvl: 80, since: 2024 },
        { es: "Facturación electrónica DIAN", en: "DIAN e-invoicing (Colombia)", lvl: 85, since: 2023 },
        { es: "Pasarelas de pago (Wompi, Mercado Pago)", en: "Payment gateways (Wompi, Mercado Pago)", lvl: 82, since: 2022 },
        { es: "Webhooks firmados y colas idempotentes", en: "Signed webhooks and idempotent queues", lvl: 88, since: 2022 },
        { es: "Scraping y extracción estructurada", en: "Scraping and structured extraction", lvl: 82, since: 2020 }
      ]
    },
    {
      es: "Simulación y Métodos Computacionales", en: "Simulation & Computational Methods",
      skills: [
        { es: "Modelado basado en agentes (ABM)", en: "Agent-based modelling (ABM)", lvl: 88, since: 2022 },
        { es: "ODE / PDE (incl. GPU)", en: "ODE / PDE (incl. GPU)", lvl: 82, since: 2022 },
        { es: "Aprendizaje por refuerzo profundo (PyTorch)", en: "Deep reinforcement learning (PyTorch)", lvl: 75, since: 2023 },
        { es: "CuPy / cómputo en GPU", en: "CuPy / GPU computing", lvl: 88, since: 2022 },
        { es: "Tests de permutación y validación ablativa", en: "Permutation tests and ablative validation", lvl: 75, since: 2024 },
        { es: "SAT solving (CDCL)", en: "SAT solving (CDCL)", lvl: 78, since: 2022 },
        { es: "Teoría de tipos (MLTT)", en: "Type theory (MLTT)", lvl: 75, since: 2023 },
        { es: "ffmpeg / render programático", en: "ffmpeg / programmatic rendering", lvl: 78, since: 2025 }
      ]
    },
    {
      es: "Filosofía y Lógica", en: "Philosophy & Logic",
      skills: [
        { es: "Lógica formal", en: "Formal logic", lvl: 90, since: 2019 },
        { es: "Filosofía analítica", en: "Analytic philosophy", lvl: 88, since: 2019 },
        { es: "Argumentación", en: "Argumentation", lvl: 88, since: 2019 },
        { es: "Epistemología", en: "Epistemology", lvl: 85, since: 2019 },
        { es: "Filosofía de la mente", en: "Philosophy of mind", lvl: 85, since: 2019 },
        { es: "Filosofía de la IA", en: "Philosophy of AI", lvl: 85, since: 2020 },
        { es: "Lógica simbólica", en: "Symbolic logic", lvl: 82, since: 2019 },
        { es: "Ética", en: "Ethics", lvl: 80, since: 2019 },
      ]
    }
  ],

  /* ---------- Experience (15 entries: confirmed engagement types) ---------- */
  experience: [
    {
      own: false,
      role: { es: "Administrador de Sistemas (SysAdmin)", en: "Systems Administrator (SysAdmin)" },
      org: "Critertec",
      tech: { es: "SQL · PostgreSQL · MySQL · Linux · Bash · Docker · CI/CD · DevOps · TypeScript · Python", en: "SQL · PostgreSQL · MySQL · Linux · Bash · Docker · CI/CD · DevOps · TypeScript · Python" },
      period: { es: "nov. 2024 — jun. 2026 (terminado)", en: "Nov 2024 — Jun 2026 (ended)" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [
        { es: "Contrato a término fijo", en: "Fixed-term contract", t: "" },
        { es: "Terminado 2026", en: "Ended 2026", t: "muted" }
      ],
      desc: {
        es: "Operé y aseguré la infraestructura en producción (Linux, Docker, CI/CD) que sostiene las soluciones digitales de la agencia para garantizar la disponibilidad continua del servicio.",
        en: "Operated and secured the production infrastructure (Linux, Docker, CI/CD) running the agency's digital solutions to ensure continuous service availability."
      },
      note: {
        es: "Proyecto notable: Soy Digital / INDOTEL (ver abajo).",
        en: "Notable project: Soy Digital / INDOTEL (see below)."
      }
    },
    {
      own: false,
      role: { es: "Frontend Developer / Contratista de ingeniería de software", en: "Frontend Developer / Software Engineering Contractor" },
      org: "Soy Digital · INDOTEL",
      tech: { es: "SQL · PostgreSQL · TypeScript · JavaScript · React · Next.js · PWA · C++ · English · Linux", en: "SQL · PostgreSQL · TypeScript · JavaScript · React · Next.js · PWA · C++ · English · Linux" },
      period: { es: "nov. 2024 — jun. 2026 (~2 años) · vía Critertec", en: "Nov 2024 — Jun 2026 (~2 years) · via Critertec" },
      loc: "República Dominicana (remoto)",
      tags: [
        { es: "Prestación de servicios", en: "Service contract", t: "" },
        { es: "Proyecto de gobierno", en: "Government project", t: "gold" }
      ],
      desc: {
        es: "Frontend con soporte offline y sincronización automática para una plataforma nacional de habilitación digital del gobierno dominicano, usando React/Next.js y PWA, para que el registro funcionara aun sin conexión estable en campo. Escribí SQL para depurar la sincronización y me comuniqué en English con la contraparte del gobierno dominicano. Análisis de datos y dashboards de auditoría.",
        en: "Built the frontend with offline support and automatic sync for a national digital-skills platform of the Dominican government (INDOTEL), using React/Next.js PWA so registration worked without a stable connection in the field. Data analysis and audit dashboards."
      },
      note: {
        es: "Contratista de ingeniería de software en Critertec para Soy Digital, iniciativa de INDOTEL en República Dominicana.",
        en: "Software engineering contractor at Critertec for Soy Digital, an INDOTEL initiative in the Dominican Republic."
      }
    },
    {
      own: true,
      role: { es: "Fundador / Lead Developer", en: "Founder / Lead Developer" },
      org: "Humanizar Systems",
      tech: { es: "SQL · ETL · AI · NestJS · Node.js · PostgreSQL", en: "SQL · ETL · AI · NestJS · Node.js · PostgreSQL" },
      period: { es: "2022 — actualidad", en: "2022 — present" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [
        { es: "Proyecto propio (emprendimiento)", en: "Own project (venture)", t: "gold" },
        { es: "En producción", en: "In production", t: "" }
      ],
      desc: {
        es: "Construí un ecosistema SaaS empresarial multi-tenant —e-commerce (Graf), POS con facturación electrónica DIAN (Sinergia POS), fintech de créditos (FIAR) y mensajería WhatsApp (EMW)— usando microservicios NestJS con comunicación vía pub/sub y webhooks firmados con HMAC, autenticación JWT/OAuth2 y despliegue con CI/CD. Escribí SQL todos los días: modelado de esquema, consultas y optimización sobre PostgreSQL. Construí procesos ETL entre los servicios del ecosistema. Integré AI en el producto (LLM, RAG, MCP y OCR). Todo para que las PYMEs vendieran, facturaran legalmente y gestionaran créditos desde una sola plataforma. En producción con clientes reales.",
        en: "Built an enterprise multi-tenant SaaS ecosystem —e-commerce (Graf), POS with DIAN electronic invoicing (Sinergia POS), credit fintech (FIAR), and WhatsApp messaging (EMW)— using NestJS microservices with pub/sub communication and HMAC-signed webhooks, JWT/OAuth2 auth and CI/CD deployment. I wrote SQL every day: schema modelling, queries and tuning over PostgreSQL. I built ETL processes across the ecosystem services. I integrated AI into the product (LLM, RAG, MCP and OCR). All so SMBs could sell, invoice legally and manage credit from a single platform. Running in production with real clients."
      }
    },
    {
      own: false,
      role: { es: "CTO / Jefe de Sistemas", en: "CTO / Systems Manager" },
      org: "Finca Directa S.A.S",
      tech: { es: "SQL · PostgreSQL · ETL · AI · Python · TypeScript · Node.js · OCR · RPA · Linux", en: "SQL · PostgreSQL · ETL · AI · Python · TypeScript · Node.js · OCR · RPA · Linux" },
      period: { es: "nov. 2021 — actualidad", en: "Nov 2021 — present" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [
        { es: "Prestación de servicios", en: "Service contract", t: "" },
        { es: "Vigente", en: "Active", t: "gold" }
      ],
      desc: {
        es: "Lidero los sistemas en producción y construí un harness de automatización empresarial real (RPA): clasificación de correos, descarga de extractos bancarios, OCR de facturas, sincronización a CRM. Escribí SQL sobre PostgreSQL para consolidar y conciliar la información. Construí un ETL de punta a punta: extrae de facturas y extractos, transforma y carga en el CRM. Apliqué AI para clasificar los correos y los documentos. Todo con idempotencia, validación humana (HITL) y registro de decisiones. Eliminó trabajo manual repetitivo del día a día.",
        en: "Lead production systems and built a real enterprise automation harness (RPA): email classification, bank-statement downloads, invoice OCR, CRM sync. I wrote SQL over PostgreSQL to consolidate and reconcile the data. I built an end-to-end ETL: extract from invoices and statements, transform, load into the CRM. I applied AI to classify emails and documents. All with idempotency, human-in-the-loop validation and a decision log. Eliminated day-to-day manual repetitive work."
      }
    },
    {
      own: false,
      role: { es: "Desarrollador Backend", en: "Backend Developer" },
      org: "Indie Level Studio S.A.S.",
      tech: { es: "SQL · English · Unity · Unreal Engine · Roblox · C#", en: "SQL · English · Unity · Unreal Engine · Roblox · C#" },
      period: { es: "jun. 2021 — sep. 2025", en: "Jun 2021 — Sep 2025" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [
        { es: "Contrato a término fijo", en: "Fixed-term contract", t: "" },
        { es: "Finalizado", en: "Ended", t: "" }
      ],
      desc: {
        es: "Desarrollé y mantuve servicios y APIs REST backend (Node.js/TypeScript) para los productos de un estudio de videojuegos con clientes en todo el mundo. Escribí SQL para las consultas, las migraciones y los índices de la base de datos, y apliqué control de versiones con Git y pruebas para sostener releases estables. También trabajé con motores de videojuego: Unity, Unreal Engine y Roblox en C#. Trabajé en English con clientes de varios países.",
        en: "Developed and maintained backend REST APIs (Node.js/TypeScript) for a video game studio's products used by clients worldwide. I wrote SQL for queries, migrations and database indexes, and used Git version control and testing to keep releases stable. I also worked with game engines: Unity, Unreal Engine and Roblox in C#. I worked in English with clients from several countries."
      }
    },
    {
      own: false,
      role: { es: "Desarrollador Full Stack Semi-Senior", en: "Semi-Senior Full Stack Developer" },
      org: "ZENIT S.A.S",
      tech: { es: "SQL · MySQL · JavaScript · TypeScript · PHP · Node.js · Python · HTML · CSS · Git", en: "SQL · MySQL · JavaScript · TypeScript · PHP · Node.js · Python · HTML · CSS · Git" },
      period: { es: "oct. 2020 — ago. 2021", en: "Oct 2020 — Aug 2021" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [{ es: "Empleo", en: "Employment", t: "muted" }],
      desc: { es: "", en: "" }
    },
    {
      own: false,
      role: { es: "Desarrollador Full Stack Junior", en: "Junior Full Stack Developer" },
      org: "INS S.A.S",
      tech: { es: "SQL · MySQL · JavaScript · PHP · Node.js · Python · HTML · CSS · Git", en: "SQL · MySQL · JavaScript · PHP · Node.js · Python · HTML · CSS · Git" },
      period: { es: "feb. 2019 — oct. 2020", en: "Feb 2019 — Oct 2020" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [{ es: "Empleo", en: "Employment", t: "muted" }],
      desc: { es: "", en: "" }
    },
    {
      own: false,
      role: { es: "Desarrollador Full Stack Junior", en: "Junior Full Stack Developer" },
      org: "Kambban S.A.S",
      tech: { es: "SQL · MySQL · JavaScript · PHP · HTML · CSS · Git", en: "SQL · MySQL · JavaScript · PHP · HTML · CSS · Git" },
      period: { es: "feb. 2020 — may. 2020", en: "Feb 2020 — May 2020" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [{ es: "Empleo", en: "Employment", t: "muted" }],
      desc: { es: "", en: "" }
    },
    {
      own: false,
      role: { es: "Practicante en el semillero SIPAEM", en: "Intern at SIPAEM research group" },
      org: "SENA / SIPAEM",
      tech: { es: "SQL · MySQL · JavaScript · Python · HTML · CSS · Git", en: "SQL · MySQL · JavaScript · Python · HTML · CSS · Git" },
      period: { es: "mar. 2018 — oct. 2018", en: "Mar 2018 — Oct 2018" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [{ es: "Práctica", en: "Internship", t: "muted" }],
      desc: { es: "", en: "" }
    },
    {
      own: false,
      role: { es: "Gerente - Developer", en: "Manager - Developer" },
      org: "IQpixels S.A.S",
      tech: { es: "SQL · MySQL · Unity · C# · JavaScript · Git", en: "SQL · MySQL · Unity · C# · JavaScript · Git" },
      period: { es: "jul. 2016 — ene. 2017", en: "Jul 2016 — Jan 2017" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [{ es: "Empleo", en: "Employment", t: "muted" }],
      desc: { es: "", en: "" }
    },
    {
      own: true,
      role: { es: "Freelance — Infraestructura IT", en: "Freelance — IT Infrastructure" },
      tech: { es: "SQL · MySQL · Linux · Bash · Docker · redes · hosting · respaldos · virtualización · Git", en: "SQL · MySQL · Linux · Bash · Docker · networking · hosting · backups · virtualization · Git" },
      org: "Independiente",
      period: { es: "feb. 2014 — actualidad", en: "Feb 2014 — present" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [{ es: "Freelance", en: "Freelance", t: "gold" }],
      desc: {
        es: "Freelance en infraestructura de sistemas informáticos.",
        en: "Freelance in IT systems infrastructure."
      }
    },
    {
      own: true,
      role: { es: "Freelance — Desarrollo de videojuegos", en: "Freelance — Video Game Development" },
      tech: { es: "Unity · Unreal Engine · Roblox · C# · C++ · JavaScript · TypeScript · SQL · realidad virtual · realidad aumentada", en: "Unity · Unreal Engine · Roblox · C# · C++ · JavaScript · TypeScript · SQL · virtual reality · augmented reality" },
      org: "Independiente",
      period: { es: "2013 — actualidad", en: "2013 — present" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [{ es: "Freelance", en: "Freelance", t: "gold" }],
      desc: {
        es: "Desarrollo de videojuegos por cuenta propia desde 2013, cuando publiqué mi primer videojuego en Google Play. Trabajo con Unity, Unreal Engine y Roblox en C# y C++, y uso SQL para la persistencia de los juegos. Es el punto de partida de mi trayectoria programando.",
        en: "Independent video game development since 2013, when I published my first game on Google Play. It is the starting point of my career in programming."
      }
    },
    {
      own: true,
      role: { es: "Freelance — Desarrollo de aplicaciones web", en: "Freelance — Web App Development" },
      tech: { es: "SQL · MySQL · MariaDB · PostgreSQL · TypeScript · JavaScript · React · Next.js · Node.js · PHP", en: "SQL · MySQL · MariaDB · PostgreSQL · TypeScript · JavaScript · React · Next.js · Node.js · PHP" },
      org: "Independiente",
      period: { es: "2018 — actualidad", en: "2018 — present" },
      loc: "Medellín, Antioquia, Colombia",
      tags: [{ es: "Freelance", en: "Freelance", t: "gold" }],
      desc: {
        es: "Freelance en desarrollo de aplicaciones web.",
        en: "Freelance in web application development."
      }
    }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      inst: "Universidad de Antioquia",
      prog: { es: "Filosofía (carrera)", en: "Philosophy (degree)" },
      status: { es: "Estudiante activo", en: "Active student" },
      period: "2025 — est. 2029"
    },
    {
      inst: "SENA",
      prog: { es: "Técnico en Programación de Software", en: "Software Programming Technician" },
      status: { es: "Titulado — diploma del 6 de noviembre de 2019", en: "Diploma issued November 6, 2019" },
      period: "2019"
    },
    {
      inst: "SENA",
      prog: { es: "Desarrollo para HTC VR", en: "HTC VR Development" },
      status: { es: "Completado", en: "Completed" },
      period: "2017"
    },
    {
      inst: "CENSA",
      prog: { es: "Desarrollo de videojuegos", en: "Video Game Development" },
      status: { es: "Completado", en: "Completed" },
      period: "2017"
    }
  ],
  educationNote: {
    es: "Formación autodidacta: programo desde 2013 (13 años) y llevo más de una década de sistemas en producción. El CV técnico lidera con la experiencia y los proyectos reales.",
    en: "Self-taught background, coding since 2013 (13 years) with over a decade of hands-on production experience. This technical CV leads with experience and real projects."
  },

  /* ---------- Languages ---------- */
  languages: [
    {
      name: { es: "Español", en: "Spanish" },
      lvl: { es: "Nativo", en: "Native" }
    },
    {
      name: { es: "Inglés", en: "English" },
      lvl: {
        es: "Lectura y escritura técnica sólidas; conversación a nivel funcional (B1).",
        en: "Strong technical reading and writing; conversational at a working level (B1)."
      }
    }
  ],

  /* ---------- Main own projects ---------- */
  mainProjects: [
    {"name": "Cauce V3", "status": {"es": "Proyecto estrella en ingeniería · En producción", "en": "Flagship engineering project · In production"}, "desc": {"es": "Construí el orquestador de la flota agéntica del ecosistema Humanizar: despliegues, monitoreo, contratos de entrega entre agentes y CRM multi-tenant. Mi proyecto estrella de ingeniería en Mouseîon.", "en": "Built the orchestrator for the Humanizar agent fleet: deployments, monitoring, delivery contracts between agents and a multi-tenant CRM. My flagship engineering project in Mouseîon."}, "stack": "Orquestación agéntica · Contratos de entrega · Multi-tenant", "links": [{"label": {"es": "Presentación pública", "en": "Public overview"}, "url": "https://humanizar.tech"}]},
    {
      name: "Ágora — Plataforma académica y agentes IA",
      status: { es: "En producción · Pre-revenue", en: "In production · Pre-revenue" },
      desc: {
        es: "Construí una plataforma SaaS de agentes IA usando un poly-repo de servicios separados (frontend Next.js, backend en Cloud Run, hub en tiempo real con socket.io y workers en Docker) para aislar responsabilidades y desplegar cada parte de forma independiente. Decisiones de diseño: contratos tipados validados con Zod, webhooks firmados con HMAC, secretos cifrados con AES-256-GCM y un servidor MCP propio. Diseñé e implementé arquitectura, backend, frontend y DevOps.",
        en: "Built an AI-agent SaaS platform using a poly-repo of separate services (Next.js frontend, Cloud Run backend, a real-time socket.io hub and Docker workers) to isolate concerns and deploy each part independently. Design decisions: typed contracts validated with Zod, HMAC-signed webhooks, secrets encrypted with AES-256-GCM, and a custom MCP server. I designed and implemented the architecture, backend, frontend and DevOps."
      },
      stack: "Next.js 15 · React 18 · Redux · Express/TypeScript (Cloud Run) · socket.io · Docker PTY · Zod · HMAC · MCP server",
      noteLine: {
        es: "Proyecto propio y prueba técnica, no empleo ni caso de adopción comercial. Repos: EducacionCooperativa (frontend), agora-backend (Cloud Run), agora-hub (socket.io), agora-worker (Docker PTY), agora-contracts (Zod/HMAC), agora-workspace (meta-repo), agora-mcp (servidor MCP sin dependencias).",
        en: "Own project and technical proof, not employment or a commercial-adoption case. Repos: EducacionCooperativa (frontend), agora-backend (Cloud Run), agora-hub (socket.io), agora-worker (Docker PTY), agora-contracts (Zod/HMAC), agora-workspace (meta-repo), agora-mcp (zero-dependency MCP server)."
      },
      links: [
        { label: { es: "En vivo", en: "Live" }, url: "https://agora.elenxos.com" },
        { label: { es: "Frontend", en: "Frontend" }, url: "https://github.com/stevenvo780/EducacionCooperativa" },
        { label: { es: "Backend", en: "Backend" }, url: "https://github.com/stevenvo780/agora-backend" }
      ]
    },
    {
      name: "Ecosistema Humanizar",
      status: { es: "En producción con clientes reales", en: "In production with real clients" },
      desc: {
        es: "Ecosistema SaaS empresarial multi-tenant que construí: e-commerce (Graf), punto de venta con facturación electrónica DIAN (Sinergia POS), fintech de créditos (FIAR) y mensajería WhatsApp (EMW), orquestados con microservicios NestJS, pub/sub y webhooks HMAC.",
        en: "Multi-tenant enterprise SaaS ecosystem I built: e-commerce (Graf), point-of-sale with DIAN e-invoicing (Sinergia POS), credit fintech (FIAR), and WhatsApp messaging (EMW), orchestrated with NestJS microservices, pub/sub and HMAC-signed webhooks."
      },
      stack: "NestJS microservices · TypeORM · PostgreSQL · MySQL · Redis · Next.js · React 18 PWA · pub/sub · HMAC webhooks",
      sub: [
        {
          name: "Graf (e-commerce)", url: "https://totalpedidosv2-client.vercel.app",
          es: "E-commerce/gestión de pedidos multi-tienda: catálogo, inventario en tiempo real, checkout, pasarela Wompi. NestJS + TypeORM + PostgreSQL + Next.js. En producción.",
          en: "Multi-store e-commerce/order management: catalog, real-time inventory, checkout, Wompi gateway. NestJS + TypeORM + PostgreSQL + Next.js. In production."
        },
        {
          name: "Sinergia POS", url: "https://pos-frond.vercel.app",
          es: "Punto de venta con facturación electrónica DIAN, caja, impuestos y múltiples pasarelas (Mercado Pago/Wompi). NestJS + React 18 PWA con soporte offline. En producción.",
          en: "Point-of-sale with DIAN e-invoicing, cash register, taxes and multiple gateways (Mercado Pago/Wompi). NestJS + React 18 PWA with offline support. In production."
        },
        {
          name: "FIAR (fintech créditos)", url: "https://fiar-front.vercel.app",
          es: "Gestión integral de créditos financieros. Backend NestJS + TypeORM + PostgreSQL, cartera y pagos recurrentes (Mercado Pago).",
          en: "End-to-end financial-credit management. NestJS + TypeORM + PostgreSQL backend, portfolio and recurring payments (Mercado Pago)."
        },
        {
          name: "EMW (WhatsApp Marketing)", url: "https://emw.humanizar.cloud/",
          es: "Automatización de mensajería masiva por WhatsApp Business (NestJS + MySQL + Redis): campañas y envío masivo.",
          en: "WhatsApp Business mass-messaging automation (NestJS + MySQL + Redis): campaigns and bulk sending."
        }
      ],
      links: [{ label: { es: "Sitio", en: "Site" }, url: "https://www.humanizar.co/" }]
    },
    {
      name: "ST — Lenguaje de lógica formal ejecutable",
      status: { es: "Publicado en npm · 6.333 tests", en: "Published on npm · 6,333 tests" },
      desc: {
        es: "Lenguaje de lógica formal ejecutable publicado en npm. SAT solver propio (CDCL), teoría de tipos (MLTT), 30+ perfiles lógicos, 6.333 tests, bilingüe ES/EN. La pieza más ambiciosa del portafolio. Núcleo lógico de Agora. Cruce de filosofía analítica e ingeniería.",
        en: "Executable formal-logic language (npm @stevenvo780/st-lang): a DSL with 30+ logic profiles, a custom SAT solver (CDCL), type theory (MLTT), and 6,333+ tests. The most ambitious project in the portfolio; integrated into the Agora agent. A bridge between analytic philosophy and engineering."
      },
      stack: "TypeScript · SAT solver CDCL · MLTT (teoría de tipos) · 30+ perfiles lógicos · bilingüe",
      links: [
        { label: { es: "Repo", en: "Repo" }, url: "https://github.com/stevenvo780/ST" },
        { label: { es: "Probar Órganon", en: "Try Órganon" }, url: "https://organon.stevenvallejo.com" },
        { label: { es: "npm @stevenvo780/st-lang", en: "npm @stevenvo780/st-lang" }, url: "https://www.npmjs.com/package/@stevenvo780/st-lang" }
      ]
    },
    {
      name: "auto.logic",
      status: { es: "Publicado en npm · zero deps", en: "Published on npm · zero deps" },
      desc: {
        es: "Conversión de lenguaje natural a lógica formal ejecutable sin IA, solo con NLP basado en reglas: 11 perfiles lógicos, ~200 marcadores discursivos, zero deps externas, bilingüe. Complemento natural de ST.",
        en: "Natural language to executable formal logic with no AI, using rule-based NLP only: 11 logic profiles, ~200 discourse markers, zero external deps, bilingual. A natural companion to ST."
      },
      stack: "TypeScript · NLP basado en reglas · 11 perfiles lógicos · ~200 marcadores discursivos · zero deps",
      links: [
        { label: { es: "Repo", en: "Repo" }, url: "https://github.com/stevenvo780/auto.logic" },
        { label: { es: "npm @stevenvo780/autologic", en: "npm @stevenvo780/autologic" }, url: "https://www.npmjs.com/package/@stevenvo780/autologic" }
      ]
    },
    {
      name: "Estructuras Pre-Ontológicas — motor de simulación científica",
      status: { es: "Investigación · En desarrollo activo", en: "Research · Actively developed" },
      desc: {
        es: "Ingeniería computacional de una investigación doctoral en ciencias de la complejidad. Construí el motor de simulación que acopla modelos basados en agentes (ABM) y ecuaciones diferenciales (ODE), y la tubería de validación estadística por intervención ablativa: tests de permutación (999), bootstrap (500) y AUC-ROC contra línea base ARIMA. Incluye un harness de hostile-testing (0/2000 falsos positivos bajo random walk) y simulaciones sobre 30 órdenes de magnitud espaciales y temporales con sondas físicas. CLI propia, entorno aislado, CPU/GPU.",
        en: "Computational engineering for a doctoral research project in complexity science. I built the simulation engine coupling agent-based models (ABM) and differential equations (ODE), plus the statistical validation pipeline via ablative intervention: permutation tests (999), bootstrap (500) and AUC-ROC against an ARIMA baseline. It includes a hostile-testing harness (0/2000 false positives under random walk) and simulations spanning 30 orders of magnitude in space and time with physically-motivated probes. Custom CLI, isolated environment, CPU/GPU."
      },
      stack: "Python · numpy/scipy/pandas · ABM+ODE · PyTorch/CUDA · permutación/bootstrap · AUC-ROC · CLI",
      noteLine: {
        es: "Rol: colaborador de ingeniería computacional (autoría conceptual: Jacob Agudelo, U. de Antioquia).",
        en: "Role: computational-engineering collaborator (conceptual authorship: Jacob Agudelo, U. de Antioquia)."
      },
      links: [
        { label: { es: "En vivo", en: "Live" }, url: "https://estructuras-preontologicas.vercel.app" },
        { label: { es: "Repo", en: "Repo" }, url: "https://github.com/stevenvo780/EstructurasPreontologicas" }
      ]
    }
  ],

  /* ---------- Achievements (8) ---------- */
  achievements: [
    {
      name: "Critertec", url: "https://critertec.com/",
      es: "Agencia educativa y tecnológica. Como Administrador de Sistemas, operé y aseguré la infraestructura que sostiene sus soluciones digitales en producción.",
      en: "Educational tech agency. As Systems Administrator, I operated and secured the infrastructure that keeps its digital solutions running in production."
    },
    {
      name: "Soy Digital (INDOTEL)", url: "https://www.soydigital.gob.do/",
      es: "Portal del Gobierno Dominicano para el desarrollo de competencias digitales a escala nacional. Construí el frontend offline con sincronización automática para que el registro funcionara en campo aun sin conexión estable.",
      en: "Dominican Government portal (INDOTEL) for developing digital skills at national scale. I built the offline frontend with automatic sync so field registration worked even without a stable connection."
    },
    {
      name: "Indie Level Studio", url: "https://indielevelstudio.com",
      es: "Estudio de videojuegos en Medellín que desarrolla títulos para clientes de todo el mundo. Como Desarrollador Backend desarrollé y mantuve servicios y APIs de los productos del estudio (jun. 2021 — sep. 2025).",
      en: "Video game studio in Medellín building titles for clients worldwide. As Backend Developer I developed and maintained the studio's product services and APIs (Jun 2021 — Sep 2025)."
    },
    {
      name: "Humanizar Systems", url: "https://www.humanizar.co/",
      es: "Ecosistema SaaS empresarial multi-tenant que construí: e-commerce (Graf), POS con facturación electrónica DIAN (Sinergia POS), fintech de créditos (FIAR) y mensajería, en microservicios NestJS.",
      en: "Multi-tenant enterprise SaaS ecosystem I built: e-commerce (Graf), POS with DIAN e-invoicing (Sinergia POS), credit fintech (FIAR), and messaging, orchestrated with NestJS microservices."
    },
    {
      name: "Agora Workspace", url: "https://agora.elenxos.com",
      es: "Plataforma SaaS de agentes IA: poly-repo de servicios separados (frontend Next.js, backend Cloud Run, hub socket.io, workers Docker), contratos Zod, webhooks HMAC y servidor MCP propio. En producción.",
      en: "AI-agent SaaS platform: poly-repo of separate services (Next.js frontend, Cloud Run backend, socket.io hub, Docker workers), Zod contracts, HMAC webhooks and a custom MCP server. In production."
    },
    {
      name: "Cafetería del Caos",
      es: "Proyecto pasado. Comunidad intelectual virtual en Discord para el intercambio de ideas en filosofía, ciencia, literatura y arte.",
      en: "Past project. Intellectual virtual community on Discord for exchanging ideas in philosophy, science, literature, and art."
    },
    {
      name: "Mera Vuelta", url: "https://www.meravuelta.com/",
      es: "Aplicación para servicios de transporte en Antioquia.",
      en: "Transportation services application in Antioquia."
    },
    {
      name: "EMW", url: "https://emw.humanizar.cloud/",
      es: "Plataforma de marketing automation por WhatsApp Business (NestJS + MySQL + Redis): campañas y envío masivo de mensajes.",
      en: "WhatsApp Business marketing-automation platform (NestJS + MySQL + Redis): campaigns and mass messaging."
    }
  ],

  /* ---------- Portfolio (full catalog) ---------- */
  portfolio: [
    {
      cat: { es: "Programación", en: "Programming" },
      items: [
        { name: "Symploque CRM SaaS", url: "https://github.com/stevenvo780/symploque-crm", star: true, es: "SaaS CRM personalizado full-stack con autenticación, PostgreSQL (Neon) y UI premium.", en: "Full-stack custom CRM SaaS with auth, PostgreSQL (Neon) and premium UI." },
        { name: "ST — Lenguaje lógica formal", url: "https://github.com/stevenvo780/ST", star: true, es: "DSL con 30+ perfiles lógicos, SAT solver CDCL, teoría de tipos MLTT, 6.000+ tests.", en: "DSL with 30+ logic profiles, CDCL SAT solver, MLTT type theory, 6,000+ tests." },
        { name: "Agora (plataforma)", url: "https://agora.elenxos.com", star: true, es: "Plataforma SaaS de agentes IA en producción: poly-repo de servicios separados (frontend Next.js, backend Cloud Run, hub socket.io, workers Docker).", en: "AI-agent SaaS platform in production: poly-repo of separate services (Next.js frontend, Cloud Run backend, socket.io hub, Docker workers)." },
        { name: "MCP Delegate Agents", url: "https://github.com/stevenvo780/MCP-delegate-agents", star: true, es: "Servidor MCP tipo 'swarm' que delega tareas a LLMs locales con Ollama (planner → workers → reviewer).", en: "'Swarm' MCP server that delegates tasks to local LLMs with Ollama (planner → workers → reviewer)." },
        { name: "auto.logic", url: "https://github.com/stevenvo780/auto.logic", star: true, es: "NLP a lógica formal ejecutable sin IA, 11 perfiles lógicos y fine-tuning SLM local.", en: "NLP to executable formal logic without AI, 11 logic profiles and local SLM fine-tuning." },
        { name: "Agora (frontend) — EducacionCooperativa", url: "https://github.com/stevenvo780/EducacionCooperativa", star: true, es: "Next.js 15 + React 18 + Redux: editor MDX, terminal web (xterm.js), grafo de conocimiento y chat IA.", en: "Next.js 15 + React 18 + Redux: MDX editor, web terminal (xterm.js), knowledge graph and AI chat." },
        { name: "Agora (backend)", url: "https://github.com/stevenvo780/agora-backend", star: true, es: "Backend agéntico Express/TypeScript en Cloud Run: registro de herramientas, secretos cifrados AES-256-GCM, respuestas en streaming.", en: "Agentic Express/TypeScript backend on Cloud Run: tool registry, AES-256-GCM encrypted secrets, streaming responses." },
        { name: "Helenikos", url: "https://github.com/stevenvo780/helenikos", star: true, es: "Plataforma universitaria de griego antiguo (Next.js 15 + TypeScript + Tailwind): analizador morfológico, diccionario etimológico, corpus anotado.", en: "University ancient-Greek platform (Next.js 15 + TypeScript + Tailwind): morphological analyzer, etymological dictionary, annotated corpus." },
        { name: "Graf (e-commerce)", url: "https://totalpedidosv2-client.vercel.app", star: true, es: "E-commerce multi-tienda: catálogo, inventario en tiempo real, checkout y pasarela Wompi. En producción.", en: "Multi-store e-commerce: catalog, real-time inventory, checkout and Wompi gateway. In production." },
        { name: "Sinergia POS", url: "https://pos-frond.vercel.app", star: true, es: "POS con facturación electrónica DIAN, caja, impuestos y múltiples pasarelas. NestJS + React 18 PWA. En producción.", en: "POS with DIAN e-invoicing, cash register, taxes and multiple gateways. NestJS + React 18 PWA. In production." },
        { name: "FIAR (frontend)", url: "https://fiar-front.vercel.app", star: true, es: "App web para gestión integral de créditos financieros.", en: "Web app for end-to-end financial-credit management." },
        { name: "Ultimate Terminal", url: "https://github.com/stevenvo780/ultimate-terminal", star: true, es: "Sistema distribuido de control remoto de terminales (Nexus/Worker): .deb, systemd, CI/CD por tags, Docker.", en: "Distributed remote terminal control system (Nexus/Worker): .deb, systemd, tag-based CI/CD, Docker." },
        { name: "Cristina CMS", url: "https://cristina-cms.vercel.app", star: true, es: "CMS editorial en Next.js 16 (RSC + Server Actions) + Neon Postgres + auth. En producción.", en: "Editorial CMS on Next.js 16 (RSC + Server Actions) + Neon Postgres + auth. In production." },
        { name: "Cafetería del Caos (Next)", star: true, es: "Proyecto pasado. Nueva versión optimizada de la red social de debates filosóficos.", en: "Past project. New optimized version of the philosophical-debate social network." },
        { name: "Jarvis IA V2", url: "https://github.com/stevenvo780/jarvisIAV2", star: false, es: "Asistente multimodal local: LLMs GPU (vLLM/CUDA), RAG híbrido (ChromaDB + BGE-M3 + BM25), voz (Whisper/TTS), Docker.", en: "Local multimodal assistant: GPU LLMs (vLLM/CUDA), hybrid RAG (ChromaDB + BGE-M3 + BM25), voice (Whisper/TTS), Docker." },
        { name: "Chat LLM Local (GPU)", url: "https://github.com/stevenvo780/IA", star: false, es: "Chat sobre LLMs cuantizados (GGUF) con llama-cpp-python en GPU NVIDIA: FastAPI backend, multi-GPU VRAM.", en: "Chat over quantized LLMs (GGUF) with llama-cpp-python on NVIDIA GPU: FastAPI backend, multi-GPU VRAM." },
        { name: "Warehouse Management", url: "https://github.com/stevenvo780/warehouse-management", star: false, es: "Sistema full-stack de bodegas (React 19 + TypeScript + Firebase + Vite): inventario multi-bodega, roles, analítica.", en: "Full-stack warehouse system (React 19 + TypeScript + Firebase + Vite): multi-warehouse inventory, roles, analytics." },
        { name: "EMW", url: "https://emw.humanizar.cloud/", star: false, es: "Plataforma de automatización de mensajería masiva por WhatsApp Business (NestJS + MySQL + Redis).", en: "WhatsApp Business mass-messaging automation platform (NestJS + MySQL + Redis)." },
        { name: "PDF to Markdown IA", url: "https://github.com/stevenvo780/ConvertPDFToMarkdownIA", star: false, es: "Conversor PDF/DOCX/PPTX → Markdown con OCR Surya acelerado por GPU; API + worker GPU + frontend (FastAPI).", en: "PDF/DOCX/PPTX → Markdown converter with GPU-accelerated Surya OCR; API + GPU worker + frontend (FastAPI)." },
        { name: "MCP Agents", url: "https://github.com/stevenvo780/MCPagents", star: false, es: "Servidor MCP completo con soporte OpenAI/GPT-4o para autonomía integrada.", en: "Full MCP server with OpenAI/GPT-4o support for integrated autonomy." },
        { name: "FIAR API", url: "https://github.com/stevenvo780/fiar-api", star: false, es: "Backend fintech NestJS + TypeORM + PostgreSQL: créditos, cartera, pagos recurrentes (Mercado Pago).", en: "Fintech backend NestJS + TypeORM + PostgreSQL: credits, portfolio, recurring payments (Mercado Pago)." },
        { name: "Cafetería del Caos API", url: "https://github.com/stevenvo780/cafeteria-del-caos-api", star: false, es: "API para la gestión de la comunidad Cafetería del Caos.", en: "API for managing the Cafetería del Caos community." },
        { name: "Cafetería del Caos Frontend", url: "https://github.com/stevenvo780/cafeteria-del-caos-frond", star: false, es: "Interfaz para la comunidad Cafetería del Caos.", en: "Frontend for the Cafetería del Caos community." },
        { name: "Cafetería del Caos Bot", url: "https://github.com/stevenvo780/cafeteriadelcaos-bot", star: false, es: "Automatización Discord para la comunidad Cafetería del Caos.", en: "Discord automation for the Cafetería del Caos community." },
        { name: "Debates Util", url: "https://github.com/stevenvo780/debatesUtil", star: false, es: "Programa para gestionar debates de forma moderada.", en: "Program to manage debates in a moderated way." },
        { name: "Template React Big APP", url: "https://github.com/stevenvo780/TemplateReactBigAPP", star: false, es: "Plantilla para aplicaciones grandes en React.", en: "Template for large React applications." },
        { name: "Aurora CQRS", url: "https://github.com/stevenvo780/auroraCQRS", star: false, es: "Implementación de patrones CQRS en aplicaciones.", en: "CQRS pattern implementation in applications." },
        { name: "API Node MongoDB", url: "https://github.com/stevenvo780/api-node-mongodb", star: false, es: "API RESTful Node.js + MongoDB.", en: "RESTful Node.js + MongoDB API." },
        { name: "GraphQL Example", url: "https://github.com/stevenvo780/GraphQLExample", star: false, es: "Ejemplos y prácticas con GraphQL.", en: "GraphQL examples and practices." },
        { name: "Laravel React REST", url: "https://github.com/stevenvo780/LaravelReactREST", star: false, es: "Aplicación full-stack con Laravel y React.", en: "Full-stack application with Laravel and React." },
        { name: "Neutrino Sugar", url: "https://github.com/stevenvo780/NeutrinoSugar", star: false, es: "Tienda simple de dulces con React y Redux.", en: "Simple candy store with React and Redux." },
        { name: "Ethical Hacking Tool", url: "https://github.com/stevenvo780/capturarUbicacionWhiteHack", star: false, es: "Herramienta educativa para demostrar vulnerabilidades de geolocalización.", en: "Educational tool to demonstrate geolocation vulnerabilities." },
        { name: "Mi CV", url: "https://github.com/stevenvo780/mi-cv", star: false, es: "Este proyecto de CV en Next.js es también de código abierto.", en: "This Next.js CV project is also open source." }
      ]
    },
    {
      cat: { es: "Literatura y Filosofía", en: "Literature & Philosophy" },
      items: [
        { name: "Estructuras Pre-Ontológicas", url: "https://estructuras-preontologicas.vercel.app", star: true, es: "Motor de simulación ABM+ODE para una tesis doctoral (mi rol: ingeniería computacional): protocolo de validación ablativo (EDI), 40 casos, 30 órdenes de magnitud, AUC-ROC 0.886 vs ARIMA 0.600. App en vivo.", en: "ABM+ODE simulation engine for a doctoral thesis (my role: computational engineering): ablative validation protocol (EDI), 40 cases, 30 orders of magnitude, AUC-ROC 0.886 vs ARIMA 0.600. Live app." },
        { name: "Tesis Jacob — Motor de Hiperobjetos", url: "https://github.com/stevenvo780/TesisJacobContenidos", star: true, es: "Motor ABM+ODE para medir el 'cierre operativo' de hiperobjetos (clima, epidemias, deforestación), 29 casos, métrica EDI original, tests de permutación vectorizados.", en: "ABM+ODE engine to measure the 'operational closure' of hyperobjects (climate, epidemics, deforestation), 29 cases, original EDI metric, vectorized permutation tests." },
        { name: "Fenomenología Urbana", url: "https://github.com/stevenvo780/FenomenologiaUrbana", star: true, es: "Simulación de Medellín: ABM + PDE en GPU + DRL (PyTorch) con análisis filosófico husserliano y foucaultiano.", en: "Medellín simulation: ABM + PDE on GPU + DRL (PyTorch) with Husserlian and Foucauldian philosophical analysis." },
        { name: "Motor de vida artificial (ABM + RAG)", url: "https://github.com/stevenvo780/UnaCartaParaIsa", star: true, es: "Motor de vida artificial: ABM con 30+ subsistemas y RAG sobre un corpus lingüístico propietario; render Phaser 3, backend WebSocket 50 Hz.", en: "Artificial-life engine: ABM with 30+ subsystems and RAG over a proprietary linguistic corpus; Phaser 3 render, 50 Hz WebSocket backend." },
        { name: "Redes Neuronales, Filosofía y Neurociencia", url: "https://github.com/stevenvo780/RedesNeuronalesFilosofiaNeurociencia", star: true, es: "Presentación interactiva con simulaciones en vivo (TensorFlow.js, Three.js, Game of Life) que conecta IA con filosofía de la mente.", en: "Interactive presentation with live simulations (TensorFlow.js, Three.js, Game of Life) connecting AI with philosophy of mind." },
        { name: "Mundo simulado (ABM + PDE + RAG)", url: "https://github.com/stevenvo780/CartaParaIsa", star: false, es: "Mundo simulado ABM+PDE+RAG sobre un corpus lingüístico propietario, con mecánicas de vínculo entre agentes.", en: "Simulated world ABM+PDE+RAG over a proprietary linguistic corpus, with bonding mechanics between agents." },
        { name: "Simulación con planificación por objetivos", url: "https://github.com/stevenvo780/UnMundoParaIsa", star: false, es: "Motor de vida artificial con máquinas de estado, planificación por objetivos, campos difusión/reacción, economía interna, WebSocket 50 Hz.", en: "Artificial-life engine with state machines, goal planning, diffusion/reaction fields, internal economy, 50 Hz WebSocket." },
        { name: "Simulaciones de Hiperobjetos", url: "https://github.com/stevenvo780/hiper-objeto-simulaciones", star: false, es: "20+ simulaciones híbridas (ABM+ODE+SEIR) para validar computacionalmente la teoría filosófica del hiperobjeto, con métrica EDI.", en: "20+ hybrid simulations (ABM+ODE+SEIR) to computationally validate the philosophical hyperobject theory, with EDI metric." },
        { name: "Logic Education", url: "https://github.com/stevenvo780/LogicEducation", star: false, es: "Plataforma educativa para enseñar lógica formal interactivamente, apoyada en el ecosistema ST.", en: "Educational platform to teach formal logic interactively, supported by the ST ecosystem." },
        { name: "Dúo Eterno", url: "https://github.com/stevenvo780/duo-eterno", star: false, es: "Laboratorio interactivo de autopoiesis y vida artificial basado en la co-evolución.", en: "Interactive lab of autopoiesis and artificial life based on co-evolution." },
        { name: "Artículos de Filosofía (Medium)", url: "https://medium.com/@stevenvallejo780", star: false, es: "Perfil de Medium con disertaciones filosóficas (Gnosticismo, Ignosticismo, Filosofía y Programación).", en: "Medium profile with philosophical essays (Gnosticism, Ignosticism, Philosophy and Programming)." }
      ]
    },
    {
      cat: { es: "Matemáticas y Ciencias", en: "Mathematics & Sciences" },
      items: [
        { name: "Algoritmo de Entrenamiento del Universo", url: "https://github.com/stevenvo780/emergentismo-tesis", star: true, es: "Simulación del comportamiento de un universo con reglas físicas específicas.", en: "Simulation of a universe's behavior with specific physical rules." },
        { name: "Fenómenos Emergentes — Juego de la Vida de Conway", url: "https://github.com/stevenvo780/emergencia-juego-de-conwey", star: true, es: "Exploración de propiedades emergentes en el Juego de la Vida de Conway.", en: "Exploration of emergent properties in Conway's Game of Life." },
        { name: "Modelo MASOES (Python)", url: "https://github.com/stevenvo780/teoria-MASOES", star: false, es: "Simulación de sistemas adaptativos emocionales.", en: "Simulation of emotional adaptive systems." },
        { name: "Teoría de la Complejidad", url: "https://github.com/stevenvo780/complejidad-teoria", star: false, es: "Estudios y experimentos en teoría de la complejidad.", en: "Studies and experiments in complexity theory." },
        { name: "Sistema Económico Simulado", url: "https://github.com/stevenvo780/teoria-sistemas", star: false, es: "Modelo de simulación de sistema económico desde la teoría de sistemas.", en: "Economic-system simulation model from systems theory." },
        { name: "Teoría de la Información en Comunicación Celular", url: "https://github.com/stevenvo780/teoria-informacion", star: false, es: "Simulación de comunicación celular usando teoría de la información.", en: "Cellular communication simulation using information theory." },
        { name: "Teoría de Juegos", url: "https://github.com/stevenvo780/teoria-de-juegos", star: false, es: "Análisis y simulaciones en teoría de juegos.", en: "Analysis and simulations in game theory." },
        { name: "Teoría del Caos y Atractor de Lorenz", url: "https://github.com/stevenvo780/teoria-caos", star: false, es: "Exploración de la teoría del caos.", en: "Exploration of chaos theory." },
        { name: "Teoría de la Decisión", url: "https://github.com/stevenvo780/teoria-desicion", star: false, es: "Estudios en teoría de la decisión.", en: "Studies in decision theory." },
        { name: "Gráfico RULIAT Extendido", url: "https://github.com/stevenvo780/teoria-ruliat", star: false, es: "Exploración del espacio de reglas de autómatas celulares.", en: "Exploration of the rule space of cellular automata." },
        { name: "Sistema de Transporte en Trenes", url: "https://github.com/stevenvo780/SistemaDeTrasporteTrenes", star: false, es: "Proyecto sobre sistemas de transporte ferroviario.", en: "Project on railway transport systems." },
        { name: "Experimento de Temperatura Emergente", url: "https://github.com/stevenvo780/emergencia-experimento-temperatura", star: false, es: "Estudios de fenómenos emergentes relacionados con temperatura.", en: "Studies of emergent phenomena related to temperature." }
      ]
    },
    {
      cat: { es: "Juegos", en: "Games" },
      items: [
        { name: "Cash: El Resurgir de los Imperios", url: "https://www.cashelresurgirdelosimperios.org/", star: true, es: "Juego de estrategia económica y construcción de imperios.", en: "Economic strategy and empire-building game." },
        { name: "Escape Room ILS", url: "https://www.roblox.com/es/games/13109815288/escape-room-ILS", star: false, es: "Juego simple de escape room en Roblox.", en: "Simple escape room game on Roblox." },
        { name: "ILS TEST (Roblox Game)", url: "https://www.roblox.com/es/games/13343028059/ILS-TEST", star: false, es: "Juego de prueba en la plataforma Roblox.", en: "Test game on the Roblox platform." }
      ]
    },
    {
      cat: { es: "Repos adicionales notables", en: "Other notable repos" },
      items: [
        { name: "tertulialiteraria-api", url: "https://github.com/stevenvo780/tertulialiteraria-api", star: false, es: "API NestJS para la comunidad Tertulia Literaria.", en: "NestJS API for the Tertulia Literaria community." },
        { name: "tertulialiteraria-frond", url: "https://github.com/stevenvo780/tertulialiteraria-frond", star: false, es: "Frontend para la comunidad Tertulia Literaria.", en: "Frontend for the Tertulia Literaria community." },
        { name: "SongArt (mauroLetraCancionesImagenes)", url: "https://github.com/stevenvo780/mauroLetraCancionesImagenes", star: false, es: "Convierte la letra de canciones en imágenes con IA.", en: "Turns song lyrics into images with AI." },
        { name: "jarvisIA", url: "https://github.com/stevenvo780/jarvisIA", star: false, es: "Asistente IA con RAG (versión anterior).", en: "AI assistant with RAG (earlier version)." },
        { name: "kratos-jarvis", url: "https://github.com/stevenvo780/kratos-jarvis", star: false, es: "Asistente de voz 100% local y autónomo (Whisper + Kokoro + Ollama).", en: "100% local, autonomous voice assistant (Whisper + Kokoro + Ollama)." }
      ]
    }
  ],

  /* ---------- Services ---------- */
  services: [
    { es: "Asistente de WhatsApp con IA", en: "AI WhatsApp assistant", price: "desde $400 + $30–60/mes", priceEn: "from $400 + $30–60/mo", backed: "EMW" },
    { es: "Automatización de procesos con IA", en: "AI workflow & process automation", price: "desde $300", priceEn: "from $300", backed: "Finca Directa" },
    { es: "Backend a medida (NestJS/Node + Postgres)", en: "Custom backend / API (NestJS/Node + Postgres)", price: "$35–$50/h o proyecto cerrado", priceEn: "$35–$50/h or fixed project", backed: "Humanizar / FIAR" },
    { es: "Web / landing que convierte (Next.js, SEO)", en: "High-converting website / landing (Next.js, SEO)", price: "desde $500", priceEn: "from $500", backed: "Graf" },
    { es: "Integrar IA en tu producto (chat, RAG, agentes)", en: "AI / RAG / agents integration", price: "desde $600", priceEn: "from $600", backed: "Agora" },
    { es: "Montaje de CMS / sitio editorial", en: "Editorial CMS / publishing site", price: "desde $500", priceEn: "from $500", backed: "Cristina CMS" },
    { es: "Conversor de documentos con IA (PDF/DOCX → datos)", en: "AI document converter (PDF/DOCX → data)", price: "desde $250", priceEn: "from $250", backed: "" },
    { es: "Escalado / restauración de fotos con IA", en: "AI photo upscaling & restoration", price: "desde $150", priceEn: "from $150", backed: "" },
    { es: "Pack de 50 assets de marca con IA", en: "Brand asset pack (50 pieces)", price: "$200–500", priceEn: "$200–500", backed: "" },
    { es: "Digital Twins / ABM", en: "Digital Twins / ABM", price: "desde $2.000", priceEn: "from $2,000", backed: "Estructuras Preontológicas" },
    { es: "Auditoría epistémica / IA anti-alucinaciones", en: "Epistemic audit / anti-hallucination AI", price: "desde $1.500", priceEn: "from $1,500", backed: "ST" },
    { es: "Motores agénticos RAG determinista", en: "Deterministic RAG agentic engines", price: "desde $1.200", priceEn: "from $1,200", backed: "Agora" }
  ],

  /* ---------- Contact ---------- */
  contact: [
    { label: { es: "Email", en: "Email" }, value: "stevenvallejo780@gmail.com", url: "mailto:stevenvallejo780@gmail.com" },
    { label: { es: "WhatsApp · asistente", en: "WhatsApp · assistant" }, value: "+57 302 395 4534", url: "https://wa.me/573023954534" },
    { label: { es: "Ubicación", en: "Location" }, value: { es: "Medellín, Antioquia, Colombia · GMT-5", en: "Medellín, Antioquia, Colombia · GMT-5" } },
    { label: { es: "Web personal", en: "Personal website" }, value: "stevenvallejo.com", url: "https://stevenvallejo.com" },
    { label: { es: "Servicios", en: "Services" }, value: "praxis.stevenvallejo.com", url: "https://praxis.stevenvallejo.com" },
    { label: { es: "Blog", en: "Blog" }, value: "schole.stevenvallejo.com", url: "https://schole.stevenvallejo.com" },
    { label: { es: "GitHub", en: "GitHub" }, value: "github.com/stevenvo780", url: "https://github.com/stevenvo780" },
    { label: { es: "LinkedIn", en: "LinkedIn" }, value: "linkedin.com/in/steven-vallejo", url: "https://www.linkedin.com/in/steven-vallejo/" },
    { label: { es: "Medium", en: "Medium" }, value: "medium.com/@stevenvallejo780", url: "https://medium.com/@stevenvallejo780" },
    { label: { es: "CodersRank", en: "CodersRank" }, value: "profile.codersrank.io/user/stevenvo780", url: "https://profile.codersrank.io/user/stevenvo780" },
    { label: { es: "Agora (proyecto)", en: "Agora (project)" }, value: "agora.elenxos.com", url: "https://agora.elenxos.com" },
    { label: { es: "Facturación", en: "Billing" }, value: { es: "Persona natural con RUT", en: "Independent contractor with Colombian RUT" } }
  ]
};

// Compact exports and featured experience share this source with the website.
window.CV_RESUME = {
  "profile": {
    "es": "Ingeniero de software backend con 13 años programando —desde el videojuego que publiqué en Google Play en 2013— y más de una década de sistemas en producción. Node.js/NestJS, TypeScript, PostgreSQL, Docker, Linux y GCP: construí y opero un SaaS multi-tenant con e-commerce, POS con facturación electrónica DIAN y créditos, en producción con clientes reales, más automatización con IA (LLM, RAG, MCP, OCR) que reemplaza trabajo manual. He ejercido como CTO / Jefe de Sistemas, backend senior y SysAdmin. La filosofía que estudio en la Universidad de Antioquia la convierto en ingeniería: lógica formal ejecutable con SAT solver CDCL propio y más de 6.000 pruebas, hoy en sistemas de agentes en producción (Cauce V3, Ágora).",
    "en": "Backend software engineer with 13 years of coding —since the game I published on Google Play in 2013— and over a decade of systems in production. Node.js/NestJS, TypeScript, PostgreSQL, Docker, Linux and GCP: I built and run a multi-tenant SaaS with e-commerce, POS with Colombian DIAN e-invoicing and credit management, live with real clients, plus AI automation (LLM, RAG, MCP, OCR) that replaces manual work. I have worked as CTO / Head of Systems, senior backend engineer and SysAdmin. I turn the philosophy I study at Universidad de Antioquia into engineering: executable formal logic with a custom CDCL SAT solver and 6,000+ tests, now running in production agent systems (Cauce V3, Agora)."
  },
  "featuredOrgs": [
    "Critertec",
    "Finca Directa S.A.S",
    "Indie Level Studio S.A.S.",
    "Humanizar Systems"
  ],
  "experienceSummary": [
    {
      "es": "Administré y aseguré la infraestructura en producción que sostenía las soluciones digitales de la agencia: Linux, Docker, CI/CD, redes, respaldos, monitoreo y hardening, con SQL sobre PostgreSQL y MySQL. Rol de SysAdmin y DevOps de punta a punta.",
      "en": "Administered and secured the production infrastructure running the agency's digital solutions: Linux, Docker, CI/CD, networking, backups, monitoring and hardening, with SQL over PostgreSQL and MySQL. End-to-end SysAdmin and DevOps role."
    },
    {
      "es": "Construí automatización administrativa con Node.js y Python: OCR de facturas, extractos bancarios, clasificación de correos y sincronización con CRM. Idempotencia, validación humana y registro de decisiones.",
      "en": "Built administrative automation with Node.js and Python: invoice OCR, bank statements, email classification and CRM sync. Idempotency, human validation and decision logging."
    },
    {
      "es": "Desarrollé y mantuve APIs REST y servicios backend con Node.js/TypeScript y PostgreSQL para productos de videojuegos con usuarios en varios países. Control de versiones y pruebas para sostener releases estables.",
      "en": "Developed and maintained REST APIs and backend services with Node.js/TypeScript and PostgreSQL for game products used across countries. Version control and testing to support stable releases."
    },
    {
      "es": "Construí un SaaS multi-tenant con e-commerce, POS y facturación DIAN, y créditos. Microservicios NestJS, PostgreSQL y Docker; pub/sub, webhooks HMAC, JWT/OAuth2 y CI/CD. En producción con clientes reales.",
      "en": "Built a multi-tenant SaaS ecosystem with e-commerce, POS and DIAN e-invoicing, and credit management. NestJS, PostgreSQL and Docker; pub/sub, HMAC webhooks, JWT/OAuth2 and CI/CD. In production with real clients."
    }
  ],
  "projects": [
    {
      "name": "Cauce V3",
      "url": "https://humanizar.tech",
      "es": "Orquestador de flota agéntica: contratos de entrega, despliegues, monitoreo y CRM multi-tenant en producción. Proyecto estrella de ingeniería en mi portafolio.",
      "en": "Agent-fleet orchestrator: delivery contracts, deployments, monitoring and multi-tenant CRM in production. My flagship engineering project."
    },
    {
      "name": "ST · auto.logic · Órganon",
      "url": "https://organon.stevenvallejo.com",
      "es": "Lógica formal ejecutable: SAT solver CDCL propio y teoría de tipos. auto.logic traduce lenguaje natural mediante reglas, sin IA; Órganon permite probar ambos. Filosofía convertida en software.",
      "en": "Executable formal logic: custom CDCL SAT solver and type theory. auto.logic translates natural language using rules, without AI; Órganon lets you try both. Philosophy turned into software."
    },
    {
      "name": "Ágora",
      "url": "https://agora.elenxos.com",
      "es": "Plataforma académica, colaboración y agentes de IA. Diseñé arquitectura, backend y herramientas MCP con contratos Zod y comunicación en tiempo real. Proyecto propio; no presentado como empleo.",
      "en": "Academic platform, collaboration and AI agents. Designed architecture, backend and MCP tools with Zod contracts and real-time communication. Own project, not employment."
    }
  ],
  "archive": {
    "es": "Trayectoria completa —Soy Digital · INDOTEL, ZENIT, INS, Kambban, SENA/SIPAEM, IQpixels y el freelance desde 2013— y portafolio:",
    "en": "Full history —Soy Digital · INDOTEL, ZENIT, INS, Kambban, SENA/SIPAEM, IQpixels and freelance work since 2013— and portfolio:"
  }
};

// Variante de candidatura SysAdmin/DevOps. Conserva los hechos de la fuente maestra.
window.CV_RESUME_SYSADMIN = {
  ...window.CV_RESUME,
  role: 'Administrador de Sistemas · DevOps',
  profile: {
    es: 'Administrador de sistemas y desarrollador con 13 años programando y más de una década de sistemas en producción. Experiencia como SysAdmin y CTO / Jefe de Sistemas: Linux, Docker, Bash, redes, respaldos, monitoreo, hardening y CI/CD; administración de PostgreSQL y MySQL. Automatizo tareas operativas con Python y Node.js y despliego servicios en GCP / Cloud Run. Experiencia de liderazgo de mesa de ayuda y soporte en Critertec durante un año.',
  },
  featuredOrgs: ['Critertec', 'Humanizar Systems', 'Finca Directa S.A.S', 'Indie Level Studio S.A.S.'],
  experienceSummary: ['Critertec', 'Humanizar Systems', 'Finca Directa S.A.S', 'Indie Level Studio S.A.S.'].map(org => window.CV_RESUME.experienceSummary[window.CV_RESUME.featuredOrgs.indexOf(org)]),
  skillFocus: [
    ['Sistemas y operación', 'Linux · Bash · Docker · redes · respaldos · monitoreo · hardening · Nginx'],
    ['Cloud y entrega', 'GCP · Cloud Run · Git · GitHub · CI/CD'],
    ['Datos y automatización', 'PostgreSQL · MySQL · SQL · Python · Node.js · TypeScript'],
  ],
  projects: window.CV_RESUME.projects.filter(p => ['Cauce V3', 'Ágora'].includes(p.name)),
};
