import MiniProfile from "./MiniProfile";
import {AvatarIcon, CodeIcon, BriefcaseIcon, ThunderIcon} from "./icons";
import { useActiveSection } from "../hooks/useActiveSection";
import SocialLinks from "./SocialLinks";

const Sidebar = () => {
    const activeSection = useActiveSection();

    const navigationItems = [
        { id: 'profile', label: "Profile", href: "#profile", Icon: AvatarIcon },
        { id: 'projects', label: "Projects", href: "#projects", Icon: CodeIcon },
        { id: 'experience', label: "Experience", href: "#experience", Icon: BriefcaseIcon },
        { id: 'skills', label: "Skills", href: "#skills", Icon: ThunderIcon },
    ];

    return (
        <aside className="sidebar">
            <MiniProfile />
            <SocialLinks className="sidebar__socials" />
            <nav className="sidebar__nav">
                <ul className="sidebar__menu">
                    {navigationItems.map((item) => (
                        <li key={item.id} className="sidebar__item">
                            <a
                                href={item.href}
                                aria-label={item.label}
                                aria-current={
                                    activeSection === item.id
                                        ? "location"
                                        : undefined
                                }
                                className={`sidebar__link ${
                                    activeSection === item.id
                                        ? "sidebar__link--active"
                                        : ""
                                }`}
                            >
                                <span className="sidebar__circle">
                                    <item.Icon className="sidebar__icon" />
                                </span>
                                <span className="sidebar__label">
                                    {item.label}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

        </aside>
    );
}

export default Sidebar;