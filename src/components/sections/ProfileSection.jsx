import SocialLinks from "../SocialLinks";
import MiniProfile from "../MiniProfile";

const ProfileSection = () => {
    return (
        <>
            <MiniProfile className="profile-card" />
            <p className="profile_description">
                Hi, I'm Yudha Restu Alditya, a software engineer working across
                web and data. Since 2023, I've been a Data Science Engineer at
                Infracom Technology in Jakarta, working on data pipelines, graph
                database queries, and Next.js dashboards.
            </p>
            <p className="profile_description">
                Outside work, I build full-stack projects, such as a real-time
                multiplayer math card game. I like understanding how things work
                underneath and writing code that's easy to maintain.
            </p>
            <SocialLinks className="profile-socials" />
        </>
    );
};

export default ProfileSection;
