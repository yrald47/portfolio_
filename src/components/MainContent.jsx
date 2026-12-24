import Section from "./Section";
import ProfileSection from "./sections/ProfileSection";
import ProjectsSection from "./sections/ProjectsSection";
import ExperienceSection from "./sections/ExperienceSection";
import SkillsSection from "./sections/SkillsSection";

const MainContent = () => {
    const sections = [
        { id: "profile", title: "// Profile", Component: ProfileSection },
        { id: "projects", title: "// Projects", Component: ProjectsSection },
        {
            id: "experience",
            title: "// Experience",
            Component: ExperienceSection,
        },
        {
            id: "skills",
            title: "// Skills",
            Component: SkillsSection,
            componentProps: {
                skills: [
                    { name: "JavaScript", usedIn: ["undefined"] },
                    { name: "React", usedIn: ["Portfolio website"] },
                    {
                        name: "Node.js",
                        usedIn: ["Sentiment analysis automation"],
                    },
                    { name: "SCSS", usedIn: ["undefined"] },
                    { name: "Git", usedIn: ["undefined"] },
                    { name: "REST API", usedIn: ["undefined"] },
                    {
                        name: "Bash",
                        usedIn: [
                            "Storage reporting on TigerGraph",
                            "Log housekeeping",
                        ],
                    },
                    {
                        name: "Python",
                        usedIn: ["Sentiment analysis automation"],
                    },
                ],
            },
        },
    ];

    return (
        <main className="main">
            {sections.map((section) => (
                <Section
                    key={section.id}
                    id={section.id}
                    title={section.title}
                    Component={section.Component}
                    componentProps={section.componentProps}
                    infoTooltip={section.infoTooltip}
                />
            ))}
        </main>
    );
};

export default MainContent;
