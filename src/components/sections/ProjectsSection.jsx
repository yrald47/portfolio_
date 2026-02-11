import TechStack from '../TechStack';
import project1Img from '@assets/images/projects/project_1.png';
import project2Img from '@assets/images/projects/project_2.png';
import project3Img from '@assets/images/projects/project_3.png';

const ProjectsSection = () => {
    const projects = [
        {
            id: 1,
            img: project1Img,
            title: "24 Game Multiplayer",
            desc: "Multiplayer math game built with real-time communication.",
            tech: ["React", "Node.js", "Socket.IO", "Zustand"],
        },
        {
            id: 2,
            img: project2Img,
            title: "Pokemen API",
            desc: "Card view pokemen app using Pokemen API with search and filter functionality.",
            tech: ["React", "Lazy Loading", "Intersection Observer", "NextJS"],
        },
        {
            id: 3,
            img: project3Img,
            title: "Portfolio Website",
            desc: "Personal portfolio website to showcase projects and skills.",
            tech: ["React", "Node.js", "Lazy Loading", "Intersection Observer"],
        },
    ];

    return (
        <ul className="project-list">
            {projects.map((project) => (
                <li key={project.id} className="project-card">
                    <div className="project-card__image">
                        <img src={project.img} alt={project.title} />
                    </div>
                    <div className="project-card__content">
                        <h3 className="project-card__title">{project.title}</h3>
                        <p className="project-card__desc">{project.desc}</p>
                        <TechStack items={project.tech} />
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default ProjectsSection;
