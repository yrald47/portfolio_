import { useState, useRef, useLayoutEffect } from "react";
import { useDismiss } from "../../hooks/useDismiss";

const SkillsSection = ({ skills = [] }) => {
    const [openName, setOpenName] = useState(null);
    const listRef = useRef(null);
    useDismiss(openName !== null, listRef, () => setOpenName(null));

    useLayoutEffect(() => {
        const place = () => {
            const list = listRef.current.getBoundingClientRect();
            listRef.current.querySelectorAll(".skill-card").forEach((card) => {
                const tip = card.querySelector(".skill-card__tip");
                if (!tip) return;
                const box = card.getBoundingClientRect();
                const half = tip.offsetWidth / 2;
                const center = box.left + box.width / 2;
                const clamped = Math.min(
                    Math.max(center, list.left + half),
                    list.right - half,
                );
                tip.style.setProperty("--shift", `${clamped - center}px`);
            });
        };
        place();
        window.addEventListener("resize", place);
        return () => window.removeEventListener("resize", place);
    }, [skills]);

    return (
        <div ref={listRef} className="skill-group">
            {skills.map(({ group, items }) => (
                <div key={group}>
                    <h3 className="skill-group__title">{group}</h3>
                    <ul className="skill-list">
                        {items.map(({ name, usedIn }) => {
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
                                        aria-expanded={
                                            usedIn.length > 0 ? open : undefined
                                        }
                                        aria-describedby={
                                            usedIn.length > 0
                                                ? tipId
                                                : undefined
                                        }
                                        onClick={() =>
                                            setOpenName(open ? null : name)
                                        }
                                    >
                                        {name}
                                    </button>
                                    {usedIn.length > 0 && (
                                        <div
                                            id={tipId}
                                            className="skill-card__tip"
                                        >
                                            <span>Used in</span>
                                            <ul>
                                                {usedIn.map((item) => (
                                                    <li key={item}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default SkillsSection;
