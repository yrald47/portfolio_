import Section from './Section';
import ProfileSection from './sections/ProfileSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import SkillsSection from './sections/SkillsSection';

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
            infoTooltip: [
                {
                    title: "Beginner ⭐",
                    desc: "Able to follow tutorials and examples to build simple features, while still learning the fundamentals and overall workflow of the technology.",
                },
                {
                    title: "Junior ⭐⭐",
                    desc: "Understands the general flow of building features and can implement small to medium tasks independently, using documentation, community resources, and AI as learning and productivity tools.",
                },
                {
                    title: "Intermediate ⭐⭐⭐",
                    desc: "Can design and implement features independently, make technical decisions, and debug problems with confidence, using AI mainly as an assistant rather than a decision-maker.",
                },
                {
                    title: "Advanced ⭐⭐⭐⭐",
                    desc: "Comfortable designing application architecture, considering scalability and maintainability, reviewing others’ code, and guiding technical direction within a project or team.",
                },
                {
                    title: "Expert ⭐⭐⭐⭐⭐",
                    desc: "Recognized as a subject-matter expert who can provide consultation, define best practices, and set technical standards for complex systems.",
                },
            ],
            componentProps: {
                headers: [
                    "Beginner",
                    "Junior",
                    "Intermediate",
                    "Advance",
                    "Expert",
                ],
                skills: [
                    { name: "JavaScript", level: 85 },
                    { name: "React", level: 80 },
                    { name: "Node.js", level: 75 },
                    { name: "SCSS", level: 70 },
                    { name: "Git", level: 88 },
                    { name: "REST API", level: 78 },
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
