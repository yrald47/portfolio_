import {GithubIcon, LinkedInIcon } from "./icons";

const socials = [
        {
            id: "linkedin",
            href: "https://www.linkedin.com/in/yudha-restu-alditya-20347b142/",
            label: "LinkedIn",
            Icon: LinkedInIcon,
        },
        {
            id: "github",
            href: "https://github.com/yrald47",
            label: "GitHub",
            Icon: GithubIcon,
        },
    ];

const SocialLinks = ({ className }) => (
    <div className={`social-links ${className}`}>
        {socials.map((s) => (
            <a
                key={s.id}
                className="sidebar__social"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                // title={s.label}
            >
                <s.Icon />{" "}
                <span className="sidebar__social-label">{s.label}</span>
            </a>
        ))}
    </div>
);

export default SocialLinks;