import wcmImg from "@assets/images/projects/wcm24.webp";
import rtadminImg from "@assets/images/projects/rtadmin.webp"
import portfolioImg from "@assets/images/projects/portfolio.webp";
import neruImg from "@assets/images/projects/nerucoffee.webp";

export const PROJECTS = [
    {
        id: "who-can-make24",
        img: wcmImg,
        title: "Who Can Make 24?",
        desc: "A real-time multiplayer math card game where players race to make 24 from four cards. It has game rooms, in-game chat, answer proofs, and surrender voting, with a React client talking to a Hono and Socket.IO server.",
        tech: [
            "React",
            "TypeScript",
            "Socket.IO",
            "Hono",
            "Upstash Redis",
            "Tailwind CSS",
        ],
        links: [
            { label: "Visit", href: "https://whocanmake24.my.id/" },
            {
                label: "Source",
                href: "https://github.com/yrald47/who-can-make24",
            },
        ],
    },
    {
        id: "neru-coffee",
        img: neruImg,
        title: "Neru Coffee Landing Page",
        desc: "NERU Coffee is a mobile-first profile website for a local coffee shop in Makassar, designed to showcase the brand and drive foot traffic. It features a categorized menu catalog, an interactive photo gallery, an FAQ section, and direct integrations with WhatsApp and Google Maps for seamless customer inquiries and navigation.",
        tech: [
            "JavaScript",
            "Intersection Observer",
            "Native Pointer Events",
            "requestAnimationFrame",
            "JSON-LD LocalBusiness SEO",
        ],
        links: [
            { label: "Visit", href: "https://nerucoffee.pages.dev/" },
            { label: "Source", href: "https://github.com/yrald47/nerucoffee" },
        ],
    },
    {
        id: "portfolio",
        img: portfolioImg,
        title: "Portfolio Website",
        desc: "This site: a code-editor theme with origami details, built mobile-first. It has a draggable 3D lanyard, scroll-aware navigation, paper-fold dialogs, and motion that respects reduced-motion settings.",
        tech: ["React", "Vite", "SCSS", "Three.js"],
        links: [
            {
                label: "Visit",
                href: "https://portfolio-nu-eight-69.vercel.app",
            },
            { label: "Source", href: "https://github.com/yrald47/portfolio_" },
        ],
    },
    {
        id: "rt-admin",
        img: rtadminImg,
        title: "RT Admin",
        desc: "A dues and cash management system for a neighbourhood: houses and residents, monthly billing, payments, expenses, and financial reports.",
        tech: ["Laravel", "Sanctum", "React", "Recharts", "Tailwind CSS"],
        links: [{ label: "Source", href: "https://github.com/yrald47/rt-admin" }],
    },
];
