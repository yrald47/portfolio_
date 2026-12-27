export const EXPERIENCES = [
    {
        period: "Feb 2023 – Present",
        role: "Data Science Engineer · Infracom Technology",
        summary:
            "IT solutions company; delivered work across several client projects.",
        groups: [
            {
                title: "Data engineering",
                points: [
                    "Reduced ingestion of about 60 million records from roughly 6 hours to 20 minutes by restructuring partitioning and tuning batch size and write strategy.",
                    "Cut a Neo4j circle-detection query (up to 4 hops, configurable) over billions of transactions from timing out after 3+ minutes to about 1 minute, using shared hops and early filtering.",
                    "Built Cypher path queries that trace transactions from a suspect list to a target list within a configurable limit of 4 hops.",
                    "Built automated ingestion and fraud-detection jobs with checkpoints, so failed runs can resume.",
                    "Developed GSQL queries in TigerGraph for deduplication and high-volume transaction processing.",
                    "Reduced false positives in identity matching by refining matching weights and check order.",
                    "Delivered a temporary TigerGraph script that calculates storage size per node and relationship type, covering the need until the vendor's patch.",
                ],
            },
            {
                title: "Applications and AI",
                points: [
                    "Built REST API endpoints with per-user API keys, expiry, and revocation to control access to data queries.",
                    "Built a Python news sentiment pipeline and a Next.js dashboard to present the results.",
                    "Built a graph visualization dashboard with SigmaJS and Next.js as a proof of concept.",
                    "Contributed to a knowledge-base assistant on a self-hosted Llama model, used by 10+ internal users.",
                ],
            },
            {
                title: "Operations and delivery",
                points: [
                    "Automated off-peak housekeeping with Bash and Python, freeing storage without manual work.",
                    "Configured log rotation on on-premise servers to keep logs from filling up storage.",
                    "Turned ambiguous client requests into clear use cases and success criteria, proposing alternatives when needed.",
                    "Prepared UAT checklists, supported client testing, and wrote setup guides and runbooks.",
                    "Collaborated in English with partner teams abroad.",
                ],
            },
        ],
    },
];
