import { EXPERIENCES } from "../../data/experience";

const ExperienceSection = () => {
    return (
        <div className="section__content">
            <ul className="timeline">
                {EXPERIENCES.map(({ period, role, summary, groups }) => (
                    <li key={role} className="timeline-item">
                        <span className="timeline-item__time">{period}</span>
                        <div className="timeline-item__body">
                            <p className="timeline-item__role">{role}</p>
                            <p className="timeline-item__desc">{summary}</p>
                            {groups.map(({ title, points }) => (
                                <div key={title}>
                                    <h4 className="timeline-item__group">
                                        {title}
                                    </h4>
                                    <ul className="timeline-item__points">
                                        {points.map((point) => (
                                            <li key={point}>{point}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
    // return (
    //     <>
    //         <div className="section__content">
    //             <ul className="timeline">
    //                 <li className="timeline-item">
    //                     <span className="timeline-item__time">2022 – Now</span>
    //                     <div className="timeline-item__body">
    //                         <p className="timeline-item__role">
    //                             Software Engineer at Data Science Team
    //                         </p>
    //                         <p className="timeline-item__desc">
    //                             Contributed to the development of internal GenAI
    //                             tools, including an RFI/RFP-based proposal
    //                             generator and knowledge-base assistant that
    //                             retrieves answers from internal documentation,
    //                             troubleshooting logs, and historical issue
    //                             resolutions.
    //                         </p>
    //                         <p className="timeline-item__desc">
    //                             Built and maintained simple dashboards using NextJS for graph database visualization.
    //                         </p>
    //                         <p className="timeline-item__desc">
    //                             Developed a sentiment analysis automation using Python for scraping news and built a custom NextJS dashboard to display results.
    //                         </p>
    //                         <p className="timeline-item__desc">
    //                             Wrote scripts Bash or Python to automate tasks, connect  REST endpoints, and handle data processing.
    //                         </p>
    //                         <p className="timeline-item__desc">
    //                             Created Bash scripts as workarounds for specific client requests, such as calculating storage size per node on TigerGraph when built-in features were not available.
    //                         </p>
    //                         <p className="timeline-item__desc">
    //                             Performed housekeeping tasks and managed server logs using Bash and logrotate to optimize storage and maintain system performance.</p>
    //                         <p className="timeline-item__desc">
    //                             Developed and optimized queries for deduplication and processing huge amount transaction in graph databases.</p>
    //                         <p className="timeline-item__desc">
    //                             Configured server and product settings, including user roles access control lists, and basic permission management.</p>
    //                         <p className="timeline-item__desc">
    //                             Supported configuration tasks related to data  integration and log collection.
    //                         </p>
    //                     </div>
    //                 </li>
    //             </ul>
    //         </div>
    //         <div className="section__content">
    //             <ul className="timeline">
    //                 <li className="timeline-item">
    //                     <span className="timeline-item__time">2022 – Now</span>
    //                     <div className="timeline-item__body">
    //                         <p className="timeline-item__role">
    //                             Software Engineer
    //                         </p>
    //                         <p className="timeline-item__desc">
    //                             Working on web-based systems and internal tools.
    //                             Responsibilities include development, debugging,
    //                             and performance optimization.
    //                         </p>
    //                     </div>
    //                 </li>
    //             </ul>
    //         </div>
    //     </>
    // );
};

export default ExperienceSection;
