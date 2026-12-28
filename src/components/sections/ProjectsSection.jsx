import { useState, useEffect, useRef } from "react";
import TechStack from "../TechStack";
// import project1Img from "@assets/images/projects/project_1.webp";
// import project2Img from "@assets/images/projects/project_2.webp";
// import project3Img from "@assets/images/projects/project_3.webp";
// import project4Img from "@assets/images/projects/project_4.webp";
import ProjectDescription from "../ProjectDescription";
import { PROJECTS } from "../../data/projects";
import Modal from "../Modal";

const ProjectsSection = () => {
    const [selected, setSelected] = useState(null);
    // const dialogRef = useRef(null);

    // useEffect(() => {
    //     if (selected) dialogRef.current.showModal();
    // }, [selected]);
    const listRef = useRef(null);

    useEffect(() => {
        if (!window.matchMedia("(hover: none)").matches) return;
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) =>
                    e.target.classList.toggle("is-centered", e.isIntersecting),
                ),
            { rootMargin: "-40% 0px -40% 0px" },
        );
        listRef.current
            .querySelectorAll(".project-card__image")
            .forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);
    // const projects = [
    //     {
    //         id: 1,
    //         img: project1Img,
    //         title: "24 Game Multiplayer",
    //         desc: "Multiplayer math game built with real-time communication.",
    //         tech: ["React", "Node.js", "Socket.IO", "Zustand"],
    //         links: [
    //             {
    //                 label: "Visit",
    //                 href: "https://whocanmake24.my.id/",
    //             },
    //             {
    //                 label: "Source",
    //                 href: "https://github.com/yrald47/who-can-make24",
    //             },
    //         ],
    //     },
    //     {
    //         id: 2,
    //         img: project2Img,
    //         title: "Pokemen API",
    //         desc: "Card view pokemen app using Pokemen API with search and filter functionality.",
    //         tech: ["React", "Lazy Loading", "Intersection Observer", "NextJS"],
    //         links: [
    //             {
    //                 label: "Visit",
    //                 href: "https://yrald47.github.io/choose-your-poke/",
    //             },
    //             {
    //                 label: "Source",
    //                 href: "https://github.com/yrald47/choose-your-poke",
    //             },
    //         ],
    //     },
    //     {
    //         id: 3,
    //         img: project3Img,
    //         title: "Portfolio Website",
    //         desc: "Personal portfolio website to showcase projects and skills.",
    //         tech: ["React", "Node.js", "Lazy Loading", "Intersection Observer"],
    //         links: [
    //             {
    //                 label: "Visit",
    //                 href: "https://portfolio-nu-eight-69.vercel.app",
    //             },
    //             {
    //                 label: "Source",
    //                 href: "https://github.com/yrald47/portfolio_",
    //             },
    //         ],
    //     },
    //     {
    //         id: 4,
    //         img: project4Img,
    //         title: "Neru Coffee Landing Page",
    //         desc: "NERU Coffee is a mobile-first profile website for a local coffee shop in Makassar, designed to showcase the brand and drive foot traffic. It features a categorized menu catalog, an interactive photo gallery, an FAQ section, and direct integrations with WhatsApp and Google Maps for seamless customer inquiries and navigation.",
    //         tech: [
    //             "Javascript",
    //             "Intersection Observer",
    //             "Native Pointer Events",
    //             "requestAnimationFrame",
    //             "JSON-LD LocalBusiness SEO",
    //         ],
    //         links: [
    //             {
    //                 label: "Visit",
    //                 href: "https://nerucoffee.pages.dev/",
    //             },
    //             {
    //                 label: "Source",
    //                 href: "https://github.com/yrald47/nerucoffee",
    //             },
    //         ],
    //     },
    // ];

    return (
        <>
            <ul ref={listRef} className="project-list">
                {PROJECTS.map((project) => (
                    <li key={project.id} className="project-card">
                        <div className="project-card__image">
                            <img
                                src={project.img}
                                alt={project.title}
                                width="1040"
                                height="520"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                        <div className="project-card__content">
                            <h3 className="project-card__title">
                                {project.title}
                            </h3>
                            {/* <p className="project-card__desc">{project.desc}</p> */}
                            <ProjectDescription
                                text={project.desc}
                                onMore={() => setSelected(project)}
                            />
                            <ul className="project-card__links">
                                {project.links.map(({ label, href }) => (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${label}: ${project.title}`}
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                                {/* {selected && (
                                    <li>
                                        <Modal
                                            title={selected.title}
                                            onClose={() => setSelected(null)}
                                        >
                                            <p>{selected.desc}</p>
                                        </Modal>
                                    </li>
                                )}{" "} */}
                            </ul>
                            {/* <>
                            <dialog
                                ref={dialogRef}
                                className="project-dialog"
                                aria-labelledby="project-dialog-title"
                                onClose={() => setSelected(null)}
                                onClick={(e) =>
                                    e.target === dialogRef.current &&
                                    dialogRef.current.close()
                                }
                            >
                                <form
                                    method="dialog"
                                    className="project-dialog__body"
                                >
                                    <h3 id="project-dialog-title">
                                        {selected?.title}
                                    </h3>
                                    <p>{selected?.desc}</p>
                                    <button>Close</button>
                                </form>
                            </dialog>
                        </> */}
                            <TechStack items={project.tech} />
                        </div>
                    </li>
                ))}
            </ul>
            {selected && (
                <Modal title={selected.title} onClose={() => setSelected(null)}>
                    <p>{selected.desc}</p>
                </Modal>
            )}
        </>
    );
};

export default ProjectsSection;
