export const VISIBLE_SKILLS = 7;
const WCM = "Who Can Make 24";
const PORTFOLIO = "Portfolio website";
const NERU = "Neru Coffee website";
const RT = "RT payment system";
const SENTIMENT = "Sentiment analysis pipeline";
const DASHBOARD = "Sentiment analysis dashboard";
const INGESTION = "High-volume graph ingestion";
const ASSISTANT = "Internal knowledge-base assistant";

const USED_IN = {
    React: [WCM, PORTFOLIO, RT],
    "Next.js": [DASHBOARD, "Graph visualization PoC"],
    TypeScript: [WCM],
    JavaScript: [NERU, PORTFOLIO],
    SCSS: [PORTFOLIO],
    "Tailwind CSS": [WCM],
    "HTML/CSS": [NERU, "Sate Maranggi landing page"],
    Vite: [WCM, PORTFOLIO],
    Recharts: [DASHBOARD],
    SigmaJS: ["Graph visualization PoC"],
    Axios: [RT, "Choose Your Poke"],

    "Node.js": [WCM],
    Python: [SENTIMENT, "Task automation scripts"],
    PHP: ["University projects", "Small web utilities"],
    Laravel: [RT],
    "REST API": ["Internal data query API", RT],
    "Socket.io": [WCM],
    Bun: [WCM],
    Hono: [WCM],
    RBAC: ["Server and product permissions"],

    SQL: ["Transaction data cleansing", RT],
    PostgreSQL: ["University thesis project"],
    MySQL: [RT, "Database practicum teaching"],
    MongoDB: [DASHBOARD],
    Redis: [WCM],
    "TigerGraph/GSQL": [INGESTION, "Deduplication queries"],
    "Neo4j/Cypher": ["Graph query optimization"],
    "Data Ingestion": [INGESTION],
    Deduplication: ["Identity-matching workflow"],
    "Web Scraping": [SENTIMENT],

    "Self-hosted Llama": [ASSISTANT],
    "Retrieval Tuning": [ASSISTANT],
    "Hugging Face": [SENTIMENT],
    "Gemini API": ["LLM test scripts"],
    "AI-assisted Dev": [WCM],

    Git: [WCM, "Internal Git sharing session"],
    Linux: ["Server maintenance"],
    Bash: ["Housekeeping automation"],
    Vercel: [PORTFOLIO, "Sate Maranggi landing page"],
    Cloudflare: [WCM, NERU],
    Lighthouse: [WCM],
    "Cron Jobs": ["Automated ingestion jobs"],
};

const GROUPS = {
    Frontend: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "SCSS",
        "Tailwind CSS",
        "HTML/CSS",
        "Vite",
        "Recharts",
        "SigmaJS",
        "Zustand",
        "Axios",
    ],
    Backend: [
        "Node.js",
        "Python",
        "PHP",
        "Laravel",
        "REST API",
        "Socket.io",
        "Bun",
        "Hono",
        "Sanctum Auth",
        "RBAC",
    ],
    Data: [
        "SQL",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "TigerGraph/GSQL",
        "Neo4j/Cypher",
        "Data Ingestion",
        "Deduplication",
        "Web Scraping",
    ],
    AI: [
        "Self-hosted Llama",
        "Retrieval Tuning",
        "Hugging Face",
        "Gemini API",
        "AI-assisted Dev",
    ],
    Tools: [
        "Git",
        "Linux",
        "Bash",
        "Vercel",
        "Cloudflare",
        "Netlify",
        "Lighthouse",
        "Cron Jobs",
    ],
};

export const SKILL_GROUPS = Object.entries(GROUPS).map(([group, names]) => ({
    group,
    items: names.map((name) => ({ name, usedIn: USED_IN[name] ?? [] })),
}));
