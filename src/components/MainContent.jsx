import Section from "./Section";
import ProfileSection from "./sections/ProfileSection";
import ProjectsSection from "./sections/ProjectsSection";
import ExperienceSection from "./sections/ExperienceSection";
import SkillsSection from "./sections/SkillsSection";
import { SKILL_GROUPS} from "../data/skills";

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
                // skills: [
                //     {
                //         group: "Frontend",
                //         items: [
                //             {
                //                 name: "React",
                //                 usedIn: [
                //                     "Who Can Make 24",
                //                     "Portfolio website",
                //                 ],
                //             },
                //             {
                //                 name: "Next.js",
                //                 usedIn: ["Sentiment analysis dashboard"],
                //             },
                //         ],
                //     },
                //     {
                //         group: "Data",
                //         items: [
                //             {
                //                 name: "TigerGraph",
                //                 usedIn: [
                //                     "High-volume ingestion and deduplication",
                //                 ],
                //             },
                //         ],
                //     },
                // ],
                skills: SKILL_GROUPS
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
