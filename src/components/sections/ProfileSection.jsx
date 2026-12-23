import SocialLinks from "../SocialLinks";
import MiniProfile from "../MiniProfile";

const ProfileSection = () => {
    return (
        <>
            <MiniProfile className="profile-card" />
            <p className="profile_description">
                Hi, I'm Yudha Restu Alditya, a Software Engineer with a focus on
                the web and data ecosystem. Over the past three years, I've
                built data-driven dashboards, backend scripts, and
                production-ready features for enterprise clients — combining
                React/Next.js frontends, Python/Bash automation, and SQL/graph
                database workflows.
            </p>
            <p className="profile_description">
                I'm currently deepening my journey in the JavaScript ecosystem —
                exploring TypeScript, Node.js, and modern frontend architecture
                — to deliver end-to-end product features that are both reliable
                and maintainable. I enjoy understanding how systems work beneath
                the surface and translating that knowledge into clean,
                performant, and scalable code that makes real impact.
            </p>
            <SocialLinks className="profile-socials" />
        </>
    );
};

export default ProfileSection;
