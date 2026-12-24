import { useState, useRef } from "react";
import { useDismiss } from "../../hooks/useDismiss";

const SkillsSection = ({ skills = [] }) => {
    const [openName, setOpenName] = useState(null);
    const listRef = useRef(null);
    useDismiss(openName !== null, listRef, () => setOpenName(null));

    return (
        <ul ref={listRef} className="skill-list">
            {skills.map(({ name, usedIn }) => {
                const open = openName === name;
                const tipId = `skill-${name.replace(/\W+/g, "-")}`;
                return (
                    <li
                        key={name}
                        className={`skill-card ${open ? "skill-card--open" : ""}`}
                    >
                        <button
                            type="button"
                            className="skill-card__button"
                            aria-expanded={open}
                            aria-describedby={tipId}
                            onClick={() => setOpenName(open ? null : name)}
                        >
                            {name}
                        </button>
                        <div id={tipId} className="skill-card__tip">
                            <span>Used in</span>
                            <ul>
                                {usedIn.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
};

export default SkillsSection;
