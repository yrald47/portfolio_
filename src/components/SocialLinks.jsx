import { GithubIcon, LinkedInIcon, SentMailIcon } from "./icons";
import { useEffect, useState } from "react";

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
    {
        id: "mailto",
        href: "mailto:yr.alditya@gmail.com",
        label: "Email",
        Icon: SentMailIcon,
        copy: "yr.alditya@gmail.com",
    },
];

const SocialLinks = ({ className }) => {
    const [status, setStatus] = useState("");

    useEffect(() => {
        if (!status) return;
        const timer = setTimeout(() => setStatus(""), 4000);
        return () => clearTimeout(timer);
    }, [status]);

    const copy = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setStatus("Email copied to clipboard");
        } catch {
            setStatus(text); // gagal menyalin: tampilkan alamatnya
        }
    };
    return (
        <div className={`social-links ${className}`}>
            {socials.map((s) => (
                <a
                    key={s.id}
                    className="sidebar__social"
                    href={s.href}
                    target={s.copy ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    onClick={s.copy ? () => copy(s.copy) : undefined}
                    // title={s.label}
                >
                    <s.Icon />{" "}
                    <span className="sidebar__social-label">{s.label}</span>
                </a>
            ))}
            <span role="status" className="social-links__status">
                {status}
            </span>
        </div>
    )
};

export default SocialLinks;
