import { useState, useRef, useLayoutEffect, useId } from "react";
import { useDismiss } from "../hooks/useDismiss";

const SkillGrid = ({ items }) => {
    const [openName, setOpenName] = useState(null);
    const listRef = useRef(null);
    const idPrefix = useId();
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
        const observer = new ResizeObserver(place);
        observer.observe(listRef.current);
        return () => observer.disconnect();
    }, [items]);

    return (
        <ul ref={listRef} className="skill-list">
            {items.map(({ name, usedIn }) => {
                const open = openName === name;
                const hasTip = usedIn.length > 0;
                const tipId = `${idPrefix}-${name.replace(/\W+/g, "-")}`;
                return (
                    <li
                        key={name}
                        className={`skill-card ${open ? "skill-card--open" : ""}`}
                    >
                        <button
                            type="button"
                            className="skill-card__button"
                            aria-expanded={hasTip ? open : undefined}
                            aria-describedby={hasTip ? tipId : undefined}
                            onClick={() => setOpenName(open ? null : name)}
                        >
                            {name}
                        </button>
                        {hasTip && (
                            <div id={tipId} className="skill-card__tip">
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
    );
};

export default SkillGrid;
