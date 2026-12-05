// Single source of truth for every page: home, /resume and the PDF printed from /resume.
// Facts come from the CV and the project READMEs. Do not add numbers that are not in those.

export const person = {
  name: "Chandra Aji Anindra",
  shortName: "Chandra",
  katakana: "チャンドラ",
  role: "Senior Software Engineer · Backend, AI & Full Stack",
  location: "Bekasi, Indonesia (UTC+7)",
  email: "chandra1293@live.com",
  github: "https://github.com/chndranndr",
  githubHandle: "chndranndr",
  linkedin: "https://www.linkedin.com/in/chandra-anindra",
  linkedinHandle: "chandra-anindra",
  availability: "Available for freelance & full-time",
  availabilityDetail: "Remote, or relocation with employer-sponsored work authorization",
  headline: {
    lead: "I build AI-powered products",
    tail: "that don't fall over in production.",
  },
  intro:
    "Senior engineer with 9+ years shipping software for fintech, insurance, logistics and data platforms. I take a product from idea to production: web apps, Android and desktop tools, AI agents and integrations, all on backends that stay up when traffic spikes.",
  summary:
    "Senior Java backend engineer with 9+ years building scalable, reliable Java and Spring Boot microservices, four of them in financial services (lending, insurance, gold-transaction and payment platforms). Builds production-grade REST APIs with Java 17+, Spring Boot, PostgreSQL, Redis and Kafka, with event-driven processing and CI/CD on Docker and Kubernetes. Now shipping AI agents to real users: MCP integrations, typed tool calling, approval gates and evaluation from production telemetry.",
} as const;

export const stats = [
  { value: "9+", label: "years in production engineering", mark: "underline" },
  { value: "99.95%", label: "uptime through VM → Kubernetes migrations", mark: "circle" },
  { value: "5×", label: "peak transaction volume on gold-trading microservices", mark: "box" },
  { value: "50%", label: "faster APIs at 10,000 daily transactions", mark: "highlight" },
] as const;

export type Service = {
  id: string;
  kanji: string;
  title: string;
  pitch: string;
  examples: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    id: "web",
    kanji: "網",
    title: "Web apps & dashboards",
    pitch:
      "Customer-facing sites, internal tools and SaaS MVPs in Next.js and React, with a backend designed for the traffic you expect next year.",
    examples: ["Analytics dashboards", "Admin & back-office tools", "SaaS MVPs"],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: "apps",
    kanji: "機",
    title: "Android & desktop apps",
    pitch:
      "Android apps in Kotlin and Jetpack Compose, native C++ where performance matters, and local-first desktop tools that keep your data on your machine.",
    examples: ["Tablet & stylus apps", "Offline-first tools", "Native audio & rendering"],
    stack: ["Kotlin", "Jetpack Compose", "C++", "SQLite", "Node.js"],
  },
  {
    id: "ai",
    kanji: "知",
    title: "AI agents & integrations",
    pitch:
      "LLM features that stay grounded: agents with typed tools and approval gates, RAG over your data, MCP servers, and evals so you know it still works next month.",
    examples: ["Agentic workflows", "Chat over your data (RAG / MCP)", "AI added to an existing product"],
    stack: ["AI SDK", "MCP", "Copilot Studio", "Zod", "Gemini / OpenAI"],
  },
  {
    id: "backend",
    kanji: "盤",
    title: "Backend & infra rescue",
    pitch:
      "Slow APIs, flaky deploys, a monolith that has to become services. I've tuned, migrated and stabilised systems in fintech, insurance, gold trading and logistics.",
    examples: ["Performance tuning", "Microservices & event-driven design", "CI/CD & Kubernetes"],
    stack: ["Java 17+", "Spring Boot", "Kafka", "Redis", "Docker / K8s"],
  },
];

export const process = [
  { step: "01", title: "Talk", text: "A short call about the problem, the users and the deadline. No jargon needed." },
  { step: "02", title: "Scope", text: "A written plan with milestones and a fixed first deliverable, so you know what you're paying for." },
  { step: "03", title: "Ship", text: "Working software every week on a preview link. You review real screens, not slides." },
  { step: "04", title: "Handover", text: "Docs, tests and a clean repo you own. I stay reachable after launch." },
] as const;

export type Project = {
  slug: string;
  title: string;
  kind: string;
  pitch: string;
  points: string[];
  stack: string[];
  image?: { src: string; alt: string; dark?: boolean };
  ascii?: string;
  live?: string;
  repo?: string;
  status?: string;
  sfx: string;
};

export const projects: Project[] = [
  {
    slug: "logistics",
    title: "Logistics Analytics Dashboard",
    kind: "AI integration · Web",
    pitch:
      "Ask a year of shipping data questions in plain English and get answers whose every number was computed by code, not guessed by the model.",
    points: [
      "The model only picks a tool and fills a Zod-validated spec; TypeScript engines compute the numbers.",
      "A groundedness check replaces any answer containing numbers the engines did not produce.",
      "32 / 32 cases passing on the routing eval in the latest run.",
    ],
    stack: ["Next.js", "TypeScript", "AI SDK", "Zod", "Vitest"],
    image: { src: "/work/logistics.png", dark: true, alt: "Logistics dashboard with KPI cards and a natural-language question panel" },
    live: "https://logistics-analytics-dashboard-nine.vercel.app",
    repo: "https://github.com/chndranndr/logistics-analytics-dashboard",
    sfx: "ドン",
  },
  {
    slug: "job-sequencer",
    title: "Job Sequencer",
    kind: "Agentic app",
    pitch:
      "AI agents search job boards, rank the results and draft tailored documents, while the person stays in charge of every decision that matters.",
    points: [
      "Agents get typed search and detail tools with call, time and source quotas, never a shell.",
      "Drafts carry evidence references; a separate auditor agent flags overclaims before approval.",
      "Trajectory evals and prompt-injection tests run on fixtures, with no live provider calls.",
    ],
    stack: ["React", "TypeScript", "Fastify", "SQLite", "Pi agent runtime"],
    image: { src: "/work/job-sequencer.png", dark: true, alt: "Job Sequencer ranked shortlist with fit scores and search steps" },
    repo: "https://github.com/chndranndr/job-sequencer",
    sfx: "ゴゴゴ",
  },
  {
    slug: "fire-tracker",
    title: "MERATUS Fire Tracker",
    kind: "Data pipeline · Geospatial web",
    pitch:
      "A wildfire-hotspot dashboard for all of Indonesia, fed hourly from NASA FIRMS satellite data and built to keep working when the feed doesn't.",
    points: [
      "Hourly ingest validates, deduplicates and shards detections by region and date.",
      "Stale or suspicious data falls back to the last known-good set instead of breaking the map.",
      "67,478 detections across 7 regions in the August 2026 snapshot.",
    ],
    stack: ["Python", "JavaScript", "Leaflet", "GeoJSON", "GitHub Actions"],
    image: { src: "/work/fire-tracker.png", dark: true, alt: "Map of Indonesia with wildfire hotspot clusters" },
    live: "https://chndranndr.github.io/fire-tracker/",
    repo: "https://github.com/chndranndr/fire-tracker",
    sfx: "バン",
  },
  {
    slug: "forge-world",
    title: "Forge World RPG",
    kind: "AI engine · Local-first",
    pitch:
      "A story game where the LLM narrates freely but can't cheat: a deterministic engine checks every change to the world before it is saved.",
    points: [
      "Every proposed state change is validated and committed atomically to local SQLite.",
      "Episodic memory keeps long campaigns coherent without blowing the context window.",
      "Works with Gemini, OpenRouter or any OpenAI-compatible endpoint; keys stay server-side.",
    ],
    stack: ["React 19", "Node.js", "SQLite", "AI SDK", "Zod"],
    image: { src: "/work/forge-world.png", alt: "Forge World editor for building a new game world" },
    repo: "https://github.com/chndranndr/forge-world-rpg",
    sfx: "ズザッ",
  },
  {
    slug: "skotel",
    title: "Skotel",
    kind: "Android · Native C++",
    pitch:
      "Live-coding music on an Android tablet, offline. Write a rhythm, press play and reshape it while it runs, even with the screen locked.",
    points: [
      "The Strudel editor runs in a local WebView; its JavaScript runs in QuickJS-NG.",
      "Audio is native C++ through AAudio, independent of the editor, so music keeps playing.",
      "Targets Android tablets, with a Galaxy Tab S8 as the acceptance device.",
    ],
    stack: ["Android", "C++", "AAudio", "QuickJS-NG", "WebView"],
    ascii: "skotel",
    repo: "https://github.com/chndranndr/skotel",
    sfx: "ドン",
  },
  {
    slug: "study-canvas",
    title: "Study Canvas",
    kind: "Android · Tablet & stylus",
    pitch:
      "A Japanese-learning workspace on one big zoomable canvas: write answers by hand with a stylus and get them checked on the device.",
    points: [
      "Handwriting recognition runs locally with ML Kit Digital Ink.",
      "Grading is deterministic and local; AI is optional and only generates extra practice.",
      "Ink, attempts and review schedules live on the device in Room / SQLite.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Jetpack Ink", "ML Kit", "Room"],
    ascii: "canvas",
    repo: "https://github.com/chndranndr/study-canvas",
    status: "MVP in progress",
    sfx: "カキ",
  },
];

export type CaseStudy = {
  client: string;
  via?: string;
  title: string;
  text: string;
  points: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    client: "Antam Logam Mulia",
    via: "PT Infosys Solusi Terpadu",
    title: "Gold-trading platform that held at 5× peak",
    text:
      "Designed the microservices behind physical and digital gold transactions: purchase, buyback, payments, inventory, delivery and loyalty, with payment and logistics partners plugged in.",
    points: [
      "Supported 5× peak transaction volume on OpenShift / Kubernetes.",
      "API response time cut 50% for a service handling 10,000 daily transactions.",
      "Critical queries 30% faster through indexing; customer PII encrypted at rest with KMS.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "ArtemisMQ", "OpenShift"],
  },
  {
    client: "Alex Solutions",
    via: "Australia",
    title: "Chat with your data catalogue",
    text:
      "Owned the architecture and delivery of an MCP + Copilot Studio integration so business users could find table names, definitions, owners and lineage by asking in chat.",
    points: [
      "Built the User Operation Audit end to end: event capture, pipelines, APIs and dashboards.",
      "Extended audit capture to measure how much people actually used the chatbot.",
      "Led stand-ups and retros when needed; reviewed code and design docs.",
    ],
    stack: ["Java", "Scala", "React", "Neo4j", "RabbitMQ", "MCP"],
  },
];

export const archive = [
  { title: "Kita (NihonCode)", text: "Local-first Japanese practice app with FSRS scheduling. No account, no server.", stack: "TypeScript · Vite", repo: "https://github.com/chndranndr/NihonCode" },
  { title: "VerseMotion", text: "Local lyric-video renderer: video or image + audio + .lrc in, kinetic typography MP4 out.", stack: "Remotion · React", repo: "https://github.com/chndranndr/VerseMotion" },
  { title: "GenAI Japanese Translator", text: "Transcribes Japanese audio and returns romaji and English translations.", stack: "Gemini · JavaScript", repo: "https://github.com/chndranndr/genai-japanese-translator" },
  { title: "Fact Gemini Bot", text: "Telegram bot that fact-checks URLs and claims with confidence scores.", stack: "Python · Gemini", repo: "https://github.com/chndranndr/fact-gemini-bot" },
  { title: "fuzzy-couscous", text: "A Codex skill that makes a repository easier for coding agents to run and verify.", stack: "Python · Agents", repo: "https://github.com/chndranndr/fuzzy-couscous" },
  { title: "Book Lending", text: "Book-lending microservice built as a backend assignment.", stack: "Java · Spring Boot", repo: "https://github.com/chndranndr/book-lending" },
] as const;

export type Job = {
  company: string;
  sector: string;
  role: string;
  period: string;
  stack: string;
  points: string[];
};

export const experience: Job[] = [
  {
    company: "Alex Solutions",
    sector: "Australia",
    role: "Full Stack Engineer (Data & AI)",
    period: "Aug 2025 – Jul 2026",
    stack: "Java, Scala, React, TypeScript, PostgreSQL, Neo4j, Redis, RabbitMQ, Docker, GitLab Runner, MCP, Copilot Studio",
    points: [
      "Owned architecture and delivery of an MCP + Copilot Studio LLM integration so business users could discover table names, definitions, owners and lineage through chat; extended audit capture to measure chatbot adoption.",
      "Built User Operation Audit end to end (event capture, data pipelines, schemas, backend APIs, dashboards), turning production usage into adoption and quality signal for the product team.",
      "Led daily stand-ups and sprint retrospectives when required; reviewed peer code and technical documents; used AI coding agents (Cursor, Codex, Claude Code) for implementation, testing and review.",
    ],
  },
  {
    company: "PT Infosys Solusi Terpadu",
    sector: "Client: Antam Logam Mulia",
    role: "Senior Backend Developer",
    period: "Jul 2023 – Aug 2024",
    stack: "Java, Spring Boot, PostgreSQL, Redis, ArtemisMQ, Docker, Kubernetes, OpenShift, JUnit",
    points: [
      "Designed microservices for physical and digital gold transactions across purchase, buyback, payments, inventory, delivery and loyalty; wrote technical design documents; integrated payment and logistics partners.",
      "Architected OpenShift / Kubernetes microservices supporting 5× peak transaction volume; improved API response time 50% for a service handling 10,000 daily transactions; cut critical query time 30% through indexing.",
      "Mentored through code review and JUnit tests; applied KMS encryption to customer PII at rest for data-protection compliance.",
    ],
  },
  {
    company: "JULO",
    sector: "Fintech",
    role: "Infrastructure Engineer",
    period: "Oct 2022 – Jun 2023",
    stack: "Alibaba Cloud, Kubernetes, Helm, Docker, Ansible, Jenkins, Datadog, Grafana, Kibana",
    points: [
      "Maintained Alibaba Cloud infrastructure across VM and Kubernetes workloads; built Helm charts and a staging VPC to validate networking and monitoring before production.",
      "Supported VM-to-Kubernetes migrations sustaining 99.95% uptime; dashboards and alerting cut mean time to detect by 50%.",
      "Standardised CI/CD with Ansible, Jenkins and Docker, reducing manual deployment time 40% and doubling deployment frequency.",
    ],
  },
  {
    company: "Titipaja",
    sector: "Logistics",
    role: "Full Stack Developer",
    period: "May 2021 – Sep 2022",
    stack: "Java, Spring Boot, Node.js, PostgreSQL, Redis, Kafka, Docker, Kubernetes, AWS EC2, JMeter",
    points: [
      "Designed a full-stack logistics architecture with domain-driven design across pickup, driver, warehouse and storage domains; Kafka for asynchronous processing.",
      "JMeter stress testing and PostgreSQL / Redis tuning improved real-time retrieval speed 40%.",
      "Delivered pickup and inbound-management workflows that reduced manual scheduling effort 60%.",
    ],
  },
  {
    company: "Prudential Indonesia",
    sector: "Insurance",
    role: "Backend Developer",
    period: "Nov 2019 – Apr 2021",
    stack: "Java, Spring Boot, JPA / Hibernate, Docker, Kubernetes, JUnit, Selenium, TDD",
    points: [
      "Developed Spring Boot services with TDD; built a digital-signing site handling 100+ signatures weekly and automated policy-eligibility checks for 1,000+ officers.",
      "Built reusable Java validation libraries adopted across teams, reducing duplicated logic.",
    ],
  },
  {
    company: "PT Firstwap International",
    sector: "Communications",
    role: "Java Developer",
    period: "Jun 2018 – Sep 2019",
    stack: "Java, Spring Boot, Spring MVC, MySQL, RabbitMQ, Docker, JUnit",
    points: [
      "Built a high-speed CSV ingestion module processing millions of rows in under 10 minutes; maintained RabbitMQ subscriber-provisioning services.",
      "Migrated legacy services from Spring MVC on JBoss to Spring Boot and Docker.",
    ],
  },
  {
    company: "Gameloft Indonesia",
    sector: "Games",
    role: "C++ Programmer",
    period: "Feb 2017 – Jan 2018",
    stack: "C++, OpenGL, Python",
    points: [
      "Optimised OpenGL rendering, increasing frame rate 50% on mid-range devices.",
      "Built a Python asset-compression pipeline.",
    ],
  },
];

export const skills = [
  { group: "Languages", items: "Java 17+, TypeScript, Python, Kotlin, Scala, JavaScript, SQL, C++" },
  { group: "Backend", items: "Spring Boot, Spring MVC, Node.js, Fastify, REST, microservices, JPA / Hibernate, JWT, OpenAPI" },
  { group: "Applied AI", items: "LLM apps, AI agents, RAG, MCP, Copilot Studio, AI SDK, typed tool calling, approval gates, evals" },
  { group: "Frontend & apps", items: "React, Next.js, Vite, Jetpack Compose, Android" },
  { group: "Data & messaging", items: "PostgreSQL, MySQL, Redis, MongoDB, Neo4j, SQLite, Kafka, RabbitMQ, ArtemisMQ" },
  { group: "Delivery & DevOps", items: "Docker, Kubernetes, OpenShift, Helm, Ansible, GitLab CI, Jenkins, GitHub Actions, AWS" },
  { group: "Quality", items: "TDD (JUnit, Jest, Vitest, Selenium), code review, design docs, Datadog, Grafana, Sentry" },
] as const;

export const education = {
  school: "Universitas Jenderal Soedirman",
  degree: "Bachelor of Computer Science (Informatics Engineering)",
  period: "2012 – 2016",
};

export const extras = [
  "AWS Academy Graduate – Cloud Foundations (Sep 2021)",
  "Languages: Indonesian (native), English (professional, CEFR B2), Japanese (basic, studying)",
  "Indonesian citizen; open to remote work and to relocation with employer-sponsored work authorization",
];

export const marquee = [
  "Java", "Spring Boot", "Kafka", "Kubernetes", "TypeScript", "Next.js", "React", "Kotlin",
  "AI agents", "MCP", "RAG", "PostgreSQL", "Redis", "Python", "C++", "Docker",
];

export const chapters = [
  { id: "intro", no: "01", jp: "第一話", title: "Intro", sfx: "ドン" },
  { id: "services", no: "02", jp: "第二話", title: "Services", sfx: "ゴゴゴ" },
  { id: "work", no: "03", jp: "第三話", title: "Selected Work", sfx: "バン" },
  { id: "experience", no: "04", jp: "第四話", title: "Experience", sfx: "ズザッ" },
  { id: "contact", no: "05", jp: "第五話", title: "Contact", sfx: "ドン" },
] as const;
