import carpeDashboardEn from '../assets/projects/carpe-dashboard-en.png';
import carpeDashboardTa from '../assets/projects/carpe-dashboard-ta.png';
import carpeMap from '../assets/projects/carpe-map.png';
import motaTracking from '../assets/projects/mota-tracking.png';
import livePollHero from '../assets/projects/livepoll-hero.png';
import livePollResults from '../assets/projects/livepoll-results.png';
import livePollCreate from '../assets/projects/livepoll-create.png';
import livePollShare from '../assets/projects/livepoll-share.png';

import darktraceCover from '../assets/generated/darktrace-cover.jpg';
import fixitCover from '../assets/generated/fixit-cover.jpg';
import assetflowCover from '../assets/generated/assetflow-cover.jpg';
import foodDeliveryCover from '../assets/generated/food-delivery-cover.jpg';
import codeForGoodCover from '../assets/generated/code-for-good-cover.jpg';
import dhulikonaCover from '../assets/generated/dhulikona-cover.svg';

export const projects = [
  {
    id: 'carpe',
    slug: 'carpe',
    title: 'CARPE',
    category: 'Full-stack · Civic technology',
    accentTone: 'green',
    tagline: 'Waste management, made clearer.',
    shortDescription:
      'A bilingual solid waste management information and decision-support platform with geospatial tracking, fleet telemetry, forecasting, and operational alerts.',
    featured: true,
    teamProject: false,
    coverImage: carpeDashboardEn,
    coverAlt: 'Original CARPE English dashboard screenshot showing consolidated municipal telemetry and waste metrics',
    stackHighlights: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Leaflet', 'Recharts'],
    githubUrl: 'https://github.com/Gokila171205/CARPE',
    liveDemoUrl: null,
    overview:
      'CARPE is a digital Solid Waste Management Information and Decision Support System designed around municipal operations in Tamil Nadu. It brings together waste collection logging, vehicle fleet tracking, spatial mapping, predictive forecasting, and bilingual Tamil/English accessibility in one unified portal.',
    problem:
      'Municipal solid waste operations generate dispersed records across collection sites, vehicles, and waste streams. Without a centralized data pipeline, authorities struggle to spot high-waste hotspots, evaluate recyclable fractions, or act early on sudden load surges.',
    solution:
      'CARPE structures daily waste-collection entries through a RESTful Express backend backed by MongoDB, then feeds that telemetry into analytics modules, an interactive Leaflet GIS map, fleet summaries, forecasting views, and priority-based operational alerts.',
    features: [
      {
        title: 'Collection Ledger & Entry',
        detail: 'Log waste types, quantities, locations, and assigned vehicles with search and filtering.',
      },
      {
        title: 'Geospatial Waste Map',
        detail: 'Leaflet-powered map displaying geographic waste density and surge-area indicators across locations.',
      },
      {
        title: 'Fleet & Vehicle Tracking',
        detail: 'Monitor active collection vehicles, total waste hauled, and vehicle-level collection histories.',
      },
      {
        title: 'Forecasting, AI Insights & Alerts',
        detail: 'Historical trend analysis, future load forecasting, anomaly alerts, and automated PDF/report generation.',
      },
      {
        title: 'Tamil & English Bilingual UI',
        detail: 'Instant language switching across navigation, KPI cards, and dashboards for regional accessibility.',
      },
    ],
    technologies: {
      frontend: ['React 19', 'Vite', 'React Router', 'Tailwind CSS', 'Leaflet / react-leaflet', 'Recharts', 'jsPDF', 'Axios'],
      backend: ['Node.js', 'Express.js', 'JWT Authentication', 'bcryptjs'],
      database: ['MongoDB', 'Mongoose'],
      apisAndIntegrations: ['REST APIs', 'Geocoding Service', 'Tamil & English i18n Context'],
      tools: ['Git', 'Supertest', 'MongoDB Memory Server', 'Oxlint'],
    },
    architecture: {
      stages: [
        {
          title: 'React Client',
          subtitle: 'SPA · EN / TA',
          nodes: ['Dashboard & Ledger', 'Leaflet GIS Map', 'Forecast & Reports'],
        },
        {
          title: 'Express REST API',
          subtitle: 'Node.js · JWT Auth',
          nodes: ['Waste & Vehicle Routes', 'Analytics & Alert Services', 'Geocoding & AI Insights'],
        },
        {
          title: 'MongoDB',
          subtitle: 'Mongoose Models',
          nodes: ['WasteRecord & Location', 'Vehicle & Alert', 'User Collection'],
        },
      ],
      flowNote:
        'Collection entries flow from the React client through Express controllers and analytics/alert services into MongoDB, powering map layers, fleet telemetry, and forecast reports.',
    },
    contribution: {
      summary:
        'Designed and built the full-stack application in Gokila171205/CARPE, spanning MongoDB schemas, Express REST controllers and analytics/geocoding/alert services, seed & test scripts, and the bilingual React interface.',
      highlights: [
        'Structured backend controllers and services for waste records, analytics aggregation, vehicle telemetry, alerts, and geocoding.',
        'Implemented JWT authentication middleware and Mongoose models (User, WasteRecord, Vehicle, Location, Alert).',
        'Built the React dashboard, Leaflet map view, PDF reporting with jsPDF, and Tamil/English translation layers.',
      ],
      isPlaceholder: false,
    },
    challenges: [
      'Keeping aggregated municipal metrics, map density circles, and vehicle totals synchronized across filters like date range, location, and waste stream.',
      'Designing bilingual English and Tamil translation keys consistently across analytical widgets and navigation.',
    ],
    learnings: [
      'Structuring Express applications into separate controllers, services, and models keeps analytical calculations testable with Supertest and MongoDB Memory Server.',
      'Combining geospatial coordinates with domain aggregates makes operational waste data immediately actionable.',
    ],
    screenshots: [
      {
        src: carpeDashboardEn,
        alt: 'CARPE English dashboard view',
        caption: 'Consolidated municipal telemetry dashboard (English interface).',
        isRealScreenshot: true,
      },
      {
        src: carpeMap,
        alt: 'CARPE geospatial waste density map',
        caption: 'Interactive Leaflet geospatial monitoring grid with surge-area indicators.',
        isRealScreenshot: true,
      },
      {
        src: carpeDashboardTa,
        alt: 'CARPE Tamil interface dashboard view',
        caption: 'Full Tamil localization across telemetry cards and directory modules.',
        isRealScreenshot: true,
      },
    ],
  },

  {
    id: 'darktrace',
    slug: 'darktrace',
    title: 'DarkTrace',
    category: 'Cybersecurity · Machine learning',
    accentTone: 'red',
    tagline: 'A closer look at digital threats.',
    shortDescription:
      'An AI-assisted phishing detection platform combining a Naive Bayes NLP classifier, deep URL/email heuristics, Threat Intelligence lookups, and a Chrome extension.',
    featured: true,
    teamProject: true,
    coverImage: darktraceCover,
    coverAlt: 'Editorial 3D visual representing DarkTrace inspecting network signals through an optical prism',
    stackHighlights: ['React', 'TypeScript', 'Node.js', 'Express.js', 'SQLite3', 'Naive Bayes'],
    githubUrl: 'https://github.com/sreyamnambiar/DarkTrace',
    liveDemoUrl: null,
    overview:
      'DarkTrace evaluates suspicious URLs and raw emails in real time by layering a Naive Bayes text classifier with structural, domain, and threat-intelligence heuristics. Results include an explainable 0–100 risk score, historical scan logs, exportable CSV/PDF reports, and a Manifest V3 browser extension.',
    problem:
      'Modern phishing campaigns rely on lookalike domains, URL shorteners, urgent social engineering, and short-lived infrastructure that often slip past static blocklists.',
    solution:
      'Rather than relying on signatures alone, DarkTrace runs inputs through both a Bayesian NLP classifier (via Natural) and rule-based URL/email heuristic checks—including WHOIS domain age and Abuse.ch URLhaus verification—to compute an explainable risk assessment.',
    features: [
      {
        title: 'URL & Email Scanners',
        detail: 'Inspects URLs for typosquatting, raw IPs, redirects, and long/encoded strings, and parses raw emails via Mailparser.',
      },
      {
        title: 'Hybrid ML + Heuristic Scoring',
        detail: 'Combines Natural Naive Bayes classification with configurable heuristic weights into a 0–100 risk score.',
      },
      {
        title: 'External Threat Intelligence',
        detail: 'Cross-checks indicators of compromise against Abuse.ch URLhaus and WHOIS domain registration records.',
      },
      {
        title: 'Manifest V3 Browser Extension',
        detail: 'Allows scanning active tabs or pasted email text directly from Chrome via background and popup scripts.',
      },
      {
        title: 'History, Alerts & Reports',
        detail: 'Stores detection logs in SQLite3 with searchable history, feedback endpoints, and CSV/PDF exports.',
      },
    ],
    technologies: {
      frontend: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Recharts', 'jsPDF', 'CSS'],
      backend: ['Node.js', 'Express.js', 'Mailparser'],
      database: ['SQLite3'],
      apisAndIntegrations: ['Abuse.ch URLhaus', 'WHOIS (whois-json)', 'Natural (Naive Bayes)', 'Axios'],
      tools: ['Chrome Extension (Manifest V3)', 'Concurrently', 'ESLint'],
    },
    architecture: {
      stages: [
        {
          title: 'Client Surfaces',
          subtitle: 'Web & Extension',
          nodes: ['React + TS Dashboard', 'Chrome Manifest V3 Extension'],
        },
        {
          title: 'Express Analysis API',
          subtitle: 'Node.js · /api/analyze',
          nodes: ['URL & Email Feature Extractor', 'Naive Bayes ML Classifier', 'WHOIS & URLhaus Lookups'],
        },
        {
          title: 'Scoring & Storage',
          subtitle: 'SQLite3',
          nodes: ['0–100 Risk Score Engine', 'Explainable Reasons', 'phishshield.db Scan Logs'],
        },
      ],
      flowNote:
        'Requests from the dashboard or browser extension hit the Express API, run concurrently through heuristic checks and Naive Bayes classification, and persist scan histories in SQLite3.',
    },
    contribution: {
      summary:
        'Collaborative team project hosted under sreyamnambiar/DarkTrace.',
      highlights: [
        '[Editable placeholder — specify which modules (e.g., Express backend endpoints, heuristic rules, SQLite persistence, or frontend scanner views) you personally implemented in DarkTrace]',
        'Repository scope includes Express analysis routes, SQLite3 persistence, React/TypeScript dashboard views, and the Manifest V3 browser extension.',
      ],
      isPlaceholder: true,
    },
    challenges: [
      'Balancing heuristic false positives (such as legitimate long query URLs) against true phishing indicators when computing a unified 0–100 score.',
      'Handling external WHOIS and threat-intelligence lookup latency smoothly without blocking scan feedback.',
    ],
    learnings: [
      'Combining lightweight NLP classification with deterministic heuristics yields more interpretable security warnings than opaque scoring alone.',
      'Designing consistent API contracts lets both a full web dashboard and a lightweight browser extension share one backend engine.',
    ],
    screenshots: [
      {
        src: darktraceCover,
        alt: 'DarkTrace conceptual cover visual',
        caption: 'Conceptual representation of DarkTrace URL and email threat inspection.',
        isRealScreenshot: false,
      },
    ],
  },

  {
    id: 'mota',
    slug: 'mota',
    title: 'MoTA',
    category: 'Full-stack · Public services',
    accentTone: 'blue',
    tagline: 'Making application progress visible.',
    shortDescription:
      'A unified scholarship and fellowship management portal built with React, FastAPI, and MongoDB featuring multi-stage application tracking, document OCR verification, and grievance redressal.',
    featured: true,
    teamProject: true,
    coverImage: motaTracking,
    coverAlt: 'MoTA application tracking timeline showing submission, document verification, eligibility, and scrutiny stages',
    stackHighlights: ['React', 'TypeScript', 'FastAPI', 'MongoDB', 'Pydantic', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Gokila171205/Track-Application',
    liveDemoUrl: null,
    overview:
      'Built around the Tribal Scholarship and Fellowship Management System (TSFMS) for the Ministry of Tribal Affairs, MoTA streamlines scheme discovery, applicant registration, document verification, explainable eligibility checks, and transparent end-to-end application status tracking.',
    problem:
      'Scholarship applicants often face opaque multi-department workflows where document rejections, eligibility rules, and review stages are difficult to follow after submission.',
    solution:
      'The platform pairs a React + TypeScript citizen and admin interface with an asynchronous FastAPI backend and MongoDB persistence, surfacing every lifecycle stage—from submission and OCR-assisted document checks to scrutiny and grievances—in a clear timeline.',
    features: [
      {
        title: 'Scheme Discovery & Eligibility',
        detail: 'Browse seeded MoTA scholarship and fellowship schemes with explainable eligibility evaluation.',
      },
      {
        title: 'Stage-by-Stage Application Tracking',
        detail: 'Visual tracking timeline across submission, document verification, eligibility review, and scrutiny.',
      },
      {
        title: 'Document Upload & OCR Verification',
        detail: 'Backend validation, classification, and OCR inspection pipelines for required applicant certificates.',
      },
      {
        title: 'Grievance Redressal & Admin Pipeline',
        detail: 'Applicants can file and track grievances while admins monitor scheme-level pipelines and scrutiny.',
      },
      {
        title: 'Accessibility & Bilingual Support',
        detail: 'Includes English/Hindi interface switching, text-size controls, keyboard navigation, and Web Speech read-aloud.',
      },
    ],
    technologies: {
      frontend: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS', 'Recharts', 'Lucide React'],
      backend: ['Python 3.10+', 'FastAPI', 'Uvicorn', 'Pydantic v2', 'PyJWT', 'bcrypt', 'Pillow', 'pypdf'],
      database: ['MongoDB (Motor async driver & PyMongo)'],
      apisAndIntegrations: ['OpenAPI / Swagger UI', 'OCR & Document Classifier Services', 'Web Speech API'],
      tools: ['Pytest', 'Oxlint', 'Git'],
    },
    architecture: {
      stages: [
        {
          title: 'Citizen & Admin Portal',
          subtitle: 'React · TypeScript · EN / HI',
          nodes: ['Scheme Discovery & Apply', 'Status Timeline View', 'Admin Scrutiny Console'],
        },
        {
          title: 'FastAPI Backend',
          subtitle: 'Async Python · Pydantic v2',
          nodes: ['Auth, Schemes & Apps Routers', 'OCR & Document Classifier', 'Explainable Eligibility Engine'],
        },
        {
          title: 'MongoDB (tsfms)',
          subtitle: 'Motor Async Pool',
          nodes: ['Users & Profiles', 'Applications & Documents', 'Schemes & Grievances'],
        },
      ],
      flowNote:
        'FastAPI routes validate payloads via Pydantic v2, enforce JWT HS256 bearer auth, run document/eligibility services, and persist dossiers asynchronously in MongoDB.',
    },
    contribution: {
      summary:
        'Repository hosted under Gokila171205/Track-Application; backend documentation outlines a modular split between core applicant/scheme foundation and admin/intelligence extensions.',
      highlights: [
        'Repository includes FastAPI routers (auth, schemes, applications, documents, grievances, eligibility, admin), Motor MongoDB integration, and end-to-end pytest suites.',
        '[Editable placeholder — specify your exact individual ownership between the applicant portal/backend foundation and admin/OCR modules]',
      ],
      isPlaceholder: true,
    },
    challenges: [
      'Keeping multi-application status transitions synchronized between applicant submission views and admin scrutiny updates.',
      'Designing explainable validation messages so applicants understand why a document or eligibility check passed or flagged a deficiency.',
    ],
    learnings: [
      'Using FastAPI with Motor and Pydantic v2 yields clean, self-documented OpenAPI contracts and strict request/response validation.',
      'Automated e2e and isolation tests catch state drift across multi-stage workflows early.',
    ],
    screenshots: [
      {
        src: motaTracking,
        alt: 'MoTA end-to-end application status tracking timeline',
        caption: 'Live stage-by-stage tracking timeline across submission, verification, eligibility, and scrutiny.',
        isRealScreenshot: true,
      },
    ],
  },

  {
    id: 'fixit',
    slug: 'fixit',
    title: 'FixIT',
    category: 'Full-stack · Campus tools',
    accentTone: 'yellow',
    tagline: 'A better way to care for campus.',
    shortDescription:
      'A campus maintenance and complaint management system using Gemma 4 AI for semantic duplicate detection, rule-based technician assignment, SLA tracking, and SSE notifications.',
    featured: true,
    teamProject: true,
    coverImage: fixitCover,
    coverAlt: 'Editorial 3D visual of modular campus buildings linked by maintenance routing pathways',
    stackHighlights: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gemma 4 AI', 'SSE'],
    githubUrl: 'https://github.com/G-MADHUMITHA20/FixIT',
    liveDemoUrl: null,
    overview:
      'FixIT centralizes campus maintenance reporting so students can log infrastructure issues, technicians can track assigned repairs, and administrators can oversee workload, SLA deadlines, and resolution verification from dedicated role-based dashboards.',
    problem:
      'Campus electrical, plumbing, and classroom issues are frequently reported over informal channels, creating duplicate tickets, slow technician dispatch, and zero visibility into resolution timelines.',
    solution:
      'FixIT provides structured complaint intake backed by Express 5 and MongoDB. When a complaint arrives, Gemma 4 evaluates candidate issues semantically to prevent duplicates, while rule-based assignment logic routes tasks by technician specialization and workload, pushing status changes via Server-Sent Events.',
    features: [
      {
        title: 'Gemma 4 Duplicate Detection',
        detail: 'Evaluates new complaint descriptions semantically against existing location candidates to surface duplicates.',
      },
      {
        title: 'Rule-Based Technician Assignment',
        detail: 'Routes complaints automatically using technician specialization, availability, and active task load.',
      },
      {
        title: 'Role-Based Dashboards',
        detail: 'Separate portals for students (reporting & tracking), technicians (field updates), and admins (SLA & workload analytics).',
      },
      {
        title: 'Real-Time SSE Notifications',
        detail: 'Server-Sent Events stream status changes and assignment notifications to connected users without polling.',
      },
    ],
    technologies: {
      frontend: ['React 19', 'Vite', 'React Router', 'Axios', 'Recharts', 'Lucide React', 'CSS'],
      backend: ['Node.js', 'Express.js 5', 'JWT', 'bcryptjs'],
      database: ['MongoDB', 'Mongoose'],
      apisAndIntegrations: ['Gemma 4 (Google Generative Language API)', 'Server-Sent Events (SSE)'],
      tools: ['Node Test Runner', 'Oxlint', 'Git'],
    },
    architecture: {
      stages: [
        {
          title: 'Role-Based React UI',
          subtitle: 'Student · Tech · Admin',
          nodes: ['Complaint Intake & Public Feed', 'Technician Task Board', 'Admin SLA Analytics'],
        },
        {
          title: 'Express 5 API Layer',
          subtitle: 'RBAC & Domain Services',
          nodes: ['Gemma 4 Duplicate Service', 'Rule-Based Assignment Engine', 'SLA & SSE Event Service'],
        },
        {
          title: 'MongoDB',
          subtitle: 'Mongoose Schemas',
          nodes: ['MaintenanceIssue & IssueUpdate', 'User & Specialization', 'Notification Logs'],
        },
      ],
      flowNote:
        'New tickets are checked semantically via Gemma 4, assigned by rule-based specialization matching, persisted in MongoDB, and broadcast via SSE.',
    },
    contribution: {
      summary:
        'Collaborative team project hosted under G-MADHUMITHA20/FixIT.',
      highlights: [
        '[Editable placeholder — document your individual responsibilities (for example: backend APIs, rule-based assignment logic, SSE notifications, or specific dashboard pages)]',
        'Codebase includes Express 5 backend services, Gemma 4 integration harness, unit/e2e tests, and role-based React dashboards.',
      ],
      isPlaceholder: true,
    },
    challenges: [
      'Separating probabilistic AI responsibilities (semantic duplicate detection) from deterministic business rules (technician specialization & SLA routing).',
      'Testing duplicate-detection edge cases reliably using dedicated harness and unit tests.',
    ],
    learnings: [
      'Keeping AI scoped to semantic similarity while relying on transparent rule-based logic for task assignment keeps operational behavior predictable.',
      'Server-Sent Events offer a lightweight, clean transport for one-way status notifications.',
    ],
    screenshots: [
      {
        src: fixitCover,
        alt: 'FixIT conceptual campus maintenance visual',
        caption: 'Conceptual campus maintenance grid and technician routing visual.',
        isRealScreenshot: false,
      },
    ],
  },

  {
    id: 'live-poll',
    slug: 'live-poll',
    title: 'Live-Poll',
    category: 'Real-time · Web application',
    accentTone: 'purple',
    tagline: 'Questions meet real-time answers.',
    shortDescription:
      'A real-time polling application powered by a Go (Gin) backend, WebSocket hub, Redis Pub/Sub counters, MongoDB persistence, and QR-shareable React views.',
    featured: false,
    teamProject: false,
    coverImage: livePollResults,
    coverAlt: 'Live-Poll real-time voting results and participant stream visualization',
    stackHighlights: ['React', 'Go (Gin)', 'WebSockets', 'Redis', 'MongoDB'],
    githubUrl: 'https://github.com/Gokila171205/Live-Poll',
    liveDemoUrl: null,
    overview:
      'LivePoll lets hosts create polls, distribute share links and QR codes, and stream live voting tallies to connected participants instantaneously using a Go backend with Gorilla WebSockets and Redis Pub/Sub.',
    problem:
      'Traditional form-based polls require manual page refreshes and struggle under concurrent vote spikes during live sessions or classrooms.',
    solution:
      'LivePoll pairs a clean React + Vite client with a Go (Gin) server organized into handlers, services, repositories, a dedicated WebSocket hub, and Redis-backed atomic counters and Pub/Sub channels.',
    features: [
      {
        title: 'Instant Poll Creation & QR Sharing',
        detail: 'Create multi-option polls and share short links or scannable QR codes built with qrcode.react.',
      },
      {
        title: 'WebSocket Live Updates',
        detail: 'Gorilla WebSocket hub pushes updated tallies to all connected room clients in real time.',
      },
      {
        title: 'Redis Atomic Counters & Pub/Sub',
        detail: 'Uses go-redis for fast vote counting and pub/sub broadcast alongside MongoDB storage.',
      },
      {
        title: 'Clean Layered Go Backend',
        detail: 'Modular internal packages for config, middleware, repositories, services, handlers, and tests.',
      },
    ],
    technologies: {
      frontend: ['React 19', 'Vite', 'React Router', 'qrcode.react', 'CSS'],
      backend: ['Go 1.25', 'Gin', 'Gorilla WebSocket', 'golang-jwt'],
      database: ['MongoDB (mongo-driver/v2)', 'Redis (go-redis/v9)'],
      apisAndIntegrations: ['REST APIs', 'WebSocket Hub', 'Redis Pub/Sub'],
      tools: ['Go Test Suite', 'Vercel', 'Oxlint'],
    },
    architecture: {
      stages: [
        {
          title: 'React Client',
          subtitle: 'Vite · qrcode.react',
          nodes: ['Create & Share Poll', 'Vote Submission', 'Live WebSocket Chart'],
        },
        {
          title: 'Go + Gin Server',
          subtitle: 'Handlers · Services · Middleware',
          nodes: ['REST Auth & Poll APIs', 'Gorilla WebSocket Hub', 'CORS, Recovery & Body Limit'],
        },
        {
          title: 'Data & Real-Time Layer',
          subtitle: 'Redis + MongoDB',
          nodes: ['Redis Counters & Pub/Sub', 'MongoDB Poll & User Repos'],
        },
      ],
      flowNote:
        'Votes update fast Redis counters and trigger Pub/Sub messages across the Go WebSocket hub while poll metadata persists in MongoDB.',
    },
    contribution: {
      summary:
        'Built in Gokila171205/Live-Poll with a layered Go backend (`cmd/server`, `internal/handlers`, `services`, `repository`, `redis`, `websocket`) and React frontend.',
      highlights: [
        'Structured Go packages for poll/auth handlers, JWT middleware, MongoDB repositories, Redis counters/pubsub, and WebSocket client hubs.',
        'Added unit tests across handlers, middleware, services, and Redis counters.',
        'Built the React interface with QR code sharing and live result synchronization.',
      ],
      isPlaceholder: false,
    },
    challenges: [
      'Coordinating state cleanly between fast in-memory/Redis vote updates and durable MongoDB poll records.',
      'Managing WebSocket client lifecycle and concurrent room broadcasts safely in Go.',
    ],
    learnings: [
      'Go’s package boundaries (handlers → services → repository) make concurrent backend logic and unit testing very clean.',
      'Pairing Redis Pub/Sub with WebSockets decouples vote ingestion from client broadcast.',
    ],
    screenshots: [
      {
        src: livePollHero,
        alt: 'LivePoll end-to-end workflow graphic',
        caption: 'End-to-end flow: create poll, share via QR, collect votes, view live results.',
        isRealScreenshot: true,
      },
      {
        src: livePollResults,
        alt: 'LivePoll live results visualization',
        caption: 'Real-time vote streaming across connected participants.',
        isRealScreenshot: true,
      },
      {
        src: livePollCreate,
        alt: 'LivePoll poll creation illustration',
        caption: 'Poll authoring workflow with dynamic option management.',
        isRealScreenshot: true,
      },
      {
        src: livePollShare,
        alt: 'LivePoll sharing and QR distribution graphic',
        caption: 'Instant link and QR code distribution for live audiences.',
        isRealScreenshot: true,
      },
    ],
  },

  {
    id: 'assetflow',
    slug: 'assetflow',
    title: 'AssetFlow',
    category: 'Full-stack · Team project',
    accentTone: 'blue',
    tagline: 'Keeping organizational assets in view.',
    shortDescription:
      'An enterprise asset management system covering asset registration, allocation, transfers, resource booking, Kanban maintenance, audit cycles, and Excel/PDF analytics.',
    featured: false,
    teamProject: true,
    coverImage: assetflowCover,
    coverAlt: 'Editorial 3D visual of modular inventory blocks and layered glass asset tracking planes',
    stackHighlights: ['React', 'Node.js', 'Express.js 5', 'MongoDB', 'Tailwind CSS', 'ExcelJS'],
    githubUrl: 'https://github.com/sreyamnambiar/AssetFlow',
    liveDemoUrl: null,
    overview:
      'AssetFlow is a collaborative MERN-stack Enterprise Asset Management System designed to unify asset lifecycles—from initial registration and department allocation to booking calendars, maintenance workflows, audits, notifications, and activity logs.',
    problem:
      'Organizations tracking laptops, equipment, and shared rooms across spreadsheets frequently lose visibility into who holds an asset, overlapping bookings, or overdue maintenance.',
    solution:
      'AssetFlow organizes the lifecycle into dedicated backend controllers and React views for Auth & Organization, Asset Management, Booking & Maintenance, and Audit & Analytics—enforcing role-based access, Helmet security headers, and exportable utilization reports.',
    features: [
      {
        title: 'Asset Registry & Lifecycle',
        detail: 'Register assets, track allocations, transfers, returns, and full asset history.',
      },
      {
        title: 'Resource Booking & Maintenance',
        detail: 'Calendar-based resource booking with overlap checks plus Kanban-style maintenance tracking.',
      },
      {
        title: 'Audit Cycles & Activity Logs',
        detail: 'Run asset verification audit cycles, flag discrepancies, and inspect module-wise audit trails.',
      },
      {
        title: 'Reports & Excel Exports',
        detail: 'Generate utilization, department, idle-asset, and retirement reports powered by ExcelJS.',
      },
    ],
    technologies: {
      frontend: ['React 19', 'Vite', 'React Router', 'Tailwind CSS', 'Axios'],
      backend: ['Node.js', 'Express.js 5', 'JWT', 'bcryptjs', 'Helmet', 'Express Validator', 'Multer', 'ExcelJS'],
      database: ['MongoDB', 'Mongoose'],
      apisAndIntegrations: ['REST APIs', 'Excel Export Generation'],
      tools: ['npm Workspaces', 'Concurrently', 'MongoDB Memory Server'],
    },
    architecture: {
      stages: [
        {
          title: 'React Workspace UI',
          subtitle: 'Role-Scoped Modules',
          nodes: ['Asset Directory & Allocations', 'Booking & Maintenance Board', 'Audits & Reports'],
        },
        {
          title: 'Express 5 API',
          subtitle: 'Helmet · Validator · Multer',
          nodes: ['Auth & Dept Controllers', 'Asset, Booking & Maintenance', 'Audit, Logs & Report Exports'],
        },
        {
          title: 'MongoDB',
          subtitle: '12+ Mongoose Models',
          nodes: ['Asset, Allocation & Transfer', 'Booking & Maintenance', 'Audit, Notification & Logs'],
        },
      ],
      flowNote:
        'A unified Express 5 REST layer coordinates 4 team-owned domain modules with shared JWT/role middleware and MongoDB collections.',
    },
    contribution: {
      summary:
        'Developed as a 4-member team project (`sreyamnambiar/AssetFlow`) structured across Auth/Org, Asset Management, Booking/Maintenance, and Audit/Analytics.',
      highlights: [
        '[Editable placeholder — state which of the 4 AssetFlow modules/controllers/pages you owned and built]',
        'Repository conventions in CONTRIBUTING.md outline feature branches and shared Mongoose models across all four team tracks.',
      ],
      isPlaceholder: true,
    },
    challenges: [
      'Integrating parallel modules from multiple contributors into a single consistent backend route and Mongoose schema structure.',
      'Preventing booking overlaps and maintaining consistent audit logs across allocation, transfer, and return transitions.',
    ],
    learnings: [
      'Clear branch naming, shared middleware, and documented folder conventions keep multi-developer MERN repositories maintainable.',
      'Centralized activity-log services provide a reliable trail across disparate resource actions.',
    ],
    screenshots: [
      {
        src: assetflowCover,
        alt: 'AssetFlow conceptual enterprise inventory visual',
        caption: 'Conceptual representation of modular asset tracking and allocation planes.',
        isRealScreenshot: false,
      },
    ],
  },

  {
    id: 'food-delivery',
    slug: 'food-delivery',
    title: 'Food Delivery',
    category: 'Full-stack · Food ordering',
    accentTone: 'yellow',
    tagline: 'From browsing to placing an order.',
    shortDescription:
      'FoodRush — a multi-role food ordering platform with customer ordering, restaurant owner menus, admin controls, cart validation, coupons, and Razorpay checkout.',
    featured: false,
    teamProject: false,
    coverImage: foodDeliveryCover,
    coverAlt: 'Editorial 3D visual of ceramic food containers and a continuous dispatch route ribbon',
    stackHighlights: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Razorpay'],
    githubUrl: 'https://github.com/Gokila171205/Food-delivery',
    liveDemoUrl: null,
    overview:
      'FoodRush is a full-stack food delivery web application supporting three distinct portals: Customers browsing restaurants and placing orders, Restaurant Owners managing menus and order queues, and Administrators overseeing users, restaurants, coupons, and platform orders.',
    problem:
      'Food ordering workflows require coordinated state across browsing, single-restaurant cart constraints, saved addresses, coupon calculation, payment verification, and live order status updates across three user roles.',
    solution:
      'Built on React + Vite with Context state and an Express/MongoDB REST API, FoodRush models users, restaurants, foods, carts, favourites, addresses, coupons, and orders with JWT + role middleware and Razorpay payment integration.',
    features: [
      {
        title: 'Customer Ordering Flow',
        detail: 'Browse restaurants, filter foods, customize items, validate single-restaurant carts, and track order statuses.',
      },
      {
        title: 'Favourites, Addresses & Coupons',
        detail: 'Save favourite dishes, manage delivery addresses, and apply promotional coupon codes at checkout.',
      },
      {
        title: 'Razorpay Payment Integration',
        detail: 'Backend payment routes and controller integrated with the Razorpay SDK.',
      },
      {
        title: 'Owner & Admin Portals',
        detail: 'Role-protected dashboards for restaurant menu CRUD, order status management, and platform oversight.',
      },
    ],
    technologies: {
      frontend: ['React 19', 'Vite', 'React Router', 'Tailwind CSS', 'Axios', 'React Icons', 'Context API'],
      backend: ['Node.js', 'Express.js', 'JWT', 'bcryptjs'],
      database: ['MongoDB', 'Mongoose'],
      apisAndIntegrations: ['Razorpay SDK', 'REST APIs'],
      tools: ['Postman', 'Oxlint', 'Git'],
    },
    architecture: {
      stages: [
        {
          title: 'Multi-Role React App',
          subtitle: 'Customer · Owner · Admin',
          nodes: ['Browse, Cart Drawer & Checkout', 'Owner Menu & Order Queue', 'Admin Management Console'],
        },
        {
          title: 'Express REST API',
          subtitle: 'Role Middleware · JWT',
          nodes: ['Auth, Cart & Coupon APIs', 'Order & Payment Controllers', 'Owner & Admin Route Guards'],
        },
        {
          title: 'MongoDB & Payments',
          subtitle: 'Mongoose + Razorpay',
          nodes: ['User, Restaurant & Food', 'Cart, Address, Coupon & Order', 'Razorpay Verification'],
        },
      ],
      flowNote:
        'Role middleware separates customer, owner, and admin endpoints while Mongoose enforces cart, coupon, and order state transitions.',
    },
    contribution: {
      summary:
        'Built end-to-end in Gokila171205/Food-delivery across the Express/MongoDB backend and React multi-portal frontend.',
      highlights: [
        'Implemented 12 backend controllers and 8 Mongoose models covering auth, restaurants, foods, carts, favourites, addresses, coupons, orders, and payments.',
        'Enforced JWT authentication and role-based access control across Customer, Owner, and Admin portals.',
        'Built the React frontend flows including CartDrawer, AddressModal, owner views, and admin pages.',
      ],
      isPlaceholder: false,
    },
    challenges: [
      'Preventing mixed-restaurant items inside a user cart while keeping quantity updates responsive.',
      'Securing owner-only and admin-only routes cleanly alongside shared customer ordering endpoints.',
    ],
    learnings: [
      'Separating role routes (`/api/owner`, `/api/admin`, `/api/orders`) keeps authorization logic predictable and easy to audit.',
      'Modeling carts, addresses, and coupons as explicit backend entities simplifies checkout validation.',
    ],
    screenshots: [
      {
        src: foodDeliveryCover,
        alt: 'FoodRush conceptual food ordering visual',
        caption: 'Conceptual representation of FoodRush restaurant dispatch and order flow.',
        isRealScreenshot: false,
      },
    ],
  },

  {
    id: 'code-for-good',
    slug: 'code-for-good',
    title: 'Code for Good',
    category: 'Hackathon · Team 46',
    accentTone: 'purple',
    tagline: 'Building together, for good.',
    shortDescription:
      'Orbit Compass (SOF Stambha Platform) — a collaborative mentoring and student-growth system built by Team 46 during JPMorgan Chase Code for Good for Shifting Orbits Foundation.',
    featured: false,
    teamProject: true,
    coverImage: codeForGoodCover,
    coverAlt: 'Editorial 3D visual of concentric orbital rings and ascending milestone spheres',
    stackHighlights: ['React', 'Node.js', 'Express.js', 'MySQL', 'MongoDB', 'Google Gemini'],
    githubUrl: 'https://github.com/cfgblr26/Team-46',
    liveDemoUrl: null,
    overview:
      'Developed as Team 46’s submission for JPMorgan Chase Code for Good, Orbit Compass / SOF Stambha supports the Shifting Orbits Foundation by turning mentor-student interactions into structured goals, daily commitment promises, weekly check-ins, and early intervention signals.',
    problem:
      'Mentors supporting first-generation college students often struggle to spot missed commitments or quiet blockers early across scattered notes and check-ins.',
    solution:
      'Team 46 built dual portals for Mentors, Coordinators, and Students—pairing structured goal/promise trackers and explainable rule insights with Google Gemini natural-language extraction so brief mentor updates automatically populate structured student records and promises.',
    features: [
      {
        title: 'Mentor & Student Portals',
        detail: '8-stage Stambha journey tracking, SMART goals, daily promise streaks, weekly mood check-ins, and 360° student dossiers.',
      },
      {
        title: 'Gemini Natural-Language Extraction',
        detail: 'Converts free-text mentor updates and promises into structured strengths, aspirations, attendance, and deadlines.',
      },
      {
        title: 'Explainable Intervention Signals',
        detail: 'Flags scholars needing 15-day follow-ups or blocker support with transparent reasons and CSV exports.',
      },
      {
        title: 'Private Mentor Notes & Opportunities',
        detail: 'Mentor-only observation logs, reminder dates, and curated internship/scholarship allocations.',
      },
    ],
    technologies: {
      frontend: ['React 18 / 19', 'Vite', 'React Router', 'Tailwind CSS', 'Lucide React', 'Canvas Confetti'],
      backend: ['Node.js', 'Express.js', 'JWT', 'bcryptjs'],
      database: ['MySQL (mysql2)', 'MongoDB / Mongoose', 'JSON Seed Store'],
      apisAndIntegrations: ['Google Gemini API (@google/genai)', 'XLSX Export'],
      tools: ['Concurrently', 'Git'],
    },
    architecture: {
      stages: [
        {
          title: 'Multi-Portal Client',
          subtitle: 'Student · Mentor · Admin',
          nodes: ['Stambha Journey & Promises', 'Mentor Action Centre', 'Coordinator Queue'],
        },
        {
          title: 'Express API & AI Layer',
          subtitle: 'Node.js · Gemini API',
          nodes: ['Auth & Role Access', 'Gemini Update/Promise Parser', 'Rule-Based Alert Insights'],
        },
        {
          title: 'Persistence Layer',
          subtitle: 'MySQL + MongoDB',
          nodes: ['MySQL Schema & Migrations', 'Student Dashboard Data Engine'],
        },
      ],
      flowNote:
        'Mentors submit natural-language check-ins parsed by Gemini into structured relational records while student growth loops update mentor action queues.',
    },
    contribution: {
      summary:
        'Built collaboratively by Team 46 at JPMorgan Chase Code for Good (`cfgblr26/Team-46`).',
      highlights: [
        'Presented strictly as a collaborative Team 46 hackathon build rather than an individual project.',
        '[Editable placeholder — describe your specific role and features built within Team 46 during the hackathon]',
      ],
      isPlaceholder: true,
    },
    challenges: [
      'Aligning mentor, coordinator, and student dashboards under tight hackathon time constraints.',
      'Designing non-punitive check-in flows and explainable signals rather than cold diagnostic scores.',
    ],
    learnings: [
      'Rapid schema alignment and clear API documentation (`API.md`) enable multiple teammates to ship parallel portals cleanly during a hackathon.',
      'Natural-language parsing reduces friction for volunteer mentors logging frequent student updates.',
    ],
    screenshots: [
      {
        src: codeForGoodCover,
        alt: 'Orbit Compass conceptual orbital milestone visual',
        caption: 'Conceptual representation of the Orbit Compass student mentoring journey.',
        isRealScreenshot: false,
      },
    ],
  },

  {
    id: 'dhulikona',
    slug: 'dhulikona',
    title: 'Dhulikona',
    category: 'Full-stack · Rural infrastructure',
    accentTone: 'green',
    tagline: 'Tracking rural water systems end-to-end.',
    shortDescription:
      'JalTrack — a rural water supply management platform with dedicated Admin, Operator, and Villager portals covering pumps, water quality, deliveries, complaints, and audit logs.',
    featured: false,
    teamProject: true,
    coverImage: dhulikonaCover,
    coverAlt: 'Editorial 3D visual of hydrological stone terraces, water reservoirs, and pipeline nodes',
    stackHighlights: ['React', 'Node.js', 'Express.js 5', 'MongoDB', 'Tailwind CSS', 'Recharts'],
    githubUrl: 'https://github.com/Gokila171205/Dhulikona',
    liveDemoUrl: null,
    overview:
      'The Dhulikona repository houses JalTrack, a multi-role Rural Water Supply Management System built for village water infrastructure. It connects Villagers, Village Operators, and System Administrators in one shared system to monitor pumps, supply schedules, water quality tests (pH, turbidity, chlorine), fee records, and repair complaints.',
    problem:
      'Rural water distribution networks often lack connected reporting between residents experiencing shortages or contamination, field operators maintaining pumps, and administrators auditing district-wide supply.',
    solution:
      'JalTrack divides operations across three role-specific portals backed by an Express 5 REST API and MongoDB schemas—linking complaint lifecycles directly to operator maintenance orders, village registries, notifications, and immutable audit logs.',
    features: [
      {
        title: 'Villager Portal',
        detail: 'Submit supply or quality complaints, inspect pump status, view water quality logs, and check fee payment records.',
      },
      {
        title: 'Operator Operations Console',
        detail: 'Manage pump inventories, log scheduled/completed water deliveries, record pH/turbidity/chlorine tests, and resolve maintenance jobs.',
      },
      {
        title: 'Admin Infrastructure & Audit Suite',
        detail: 'Oversee users, village households, analytics charts, printable summary reports, and read-only audit logs.',
      },
    ],
    technologies: {
      frontend: ['React 19', 'Vite', 'React Router', 'Tailwind CSS', 'Axios', 'Recharts', 'Lucide React'],
      backend: ['Node.js', 'Express.js 5', 'JWT', 'bcryptjs'],
      database: ['MongoDB', 'Mongoose'],
      apisAndIntegrations: ['REST APIs with Role-Based Access Control (admin / operator / villager)'],
      tools: ['Oxlint', 'Git'],
    },
    architecture: {
      stages: [
        {
          title: '3-Role React Frontend',
          subtitle: 'Villager · Operator · Admin',
          nodes: ['Villager Complaints & Quality', 'Operator Pumps & Supply Logs', 'Admin Analytics & Audit Logs'],
        },
        {
          title: 'Express 5 REST API',
          subtitle: 'protect + authorizeRoles',
          nodes: ['Member 1: Complaints & Payments', 'Member 2: Pumps, Quality & Supply', 'Member 3: Auth, Villages & Reports'],
        },
        {
          title: 'MongoDB',
          subtitle: 'Referenced Schemas',
          nodes: ['User, Village & Pump', 'WaterSupply & WaterQuality', 'Complaint, Maintenance & AuditLog'],
        },
      ],
      flowNote:
        'A single Axios client and shared JWT/role middleware connect three role-owned API modules over relational MongoDB references.',
    },
    contribution: {
      summary:
        'Hosted under Gokila171205/Dhulikona; `docs/INTEGRATION.md` specifies a 3-member split across Villager/Complaints, Operator/Water Operations, and Admin/Infrastructure.',
      highlights: [
        '[Editable placeholder — indicate which JalTrack module (Member 1 Villager & Complaints, Member 2 Operator & Water Operations, or Member 3 Admin & Auth/Villages/Reports) you implemented]',
        'Integration guide documents shared Mongoose schemas, state lifecycles, and REST contracts across all three roles.',
      ],
      isPlaceholder: true,
    },
    challenges: [
      'Synchronizing complaint status enums cleanly between frontend mock/display views and backend database transitions.',
      'Enforcing strict data scoping so villagers, operators, and admins only act on permitted village and operational records.',
    ],
    learnings: [
      'Writing an explicit `INTEGRATION.md` contract for roles, endpoints, and state enums eliminates ambiguity in multi-member builds.',
      'Centralized audit logging across modules improves traceability in public-infrastructure software.',
    ],
    screenshots: [
      {
        src: dhulikonaCover,
        alt: 'JalTrack / Dhulikona conceptual hydrological network visual',
        caption: 'Conceptual representation of rural water reservoirs, pumps, and village distribution nodes.',
        isRealScreenshot: false,
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
