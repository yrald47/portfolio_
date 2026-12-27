import { useState, useRef, useLayoutEffect, useId } from "react";
import { useDismiss } from "../hooks/useDismiss";

const SkillGrid = ({ items, limit = items.length, onMore }) => {
    const [openName, setOpenName] = useState(null);
    const hidden = items.length - limit;
    // const hidden = items / length - limit;
    const listRef = useRef(null);
    const idPrefix = useId();
    useDismiss(openName !== null, listRef, () => setOpenName(null));

    useLayoutEffect(() => {
        const place = () => {
            // const list = listRef.current.getBoundingClientRect();
            const width = listRef.current.offsetWidth;
            listRef.current.querySelectorAll(".skill-card").forEach((card) => {
                const tip = card.querySelector(".skill-card__tip");
                if (!tip) return;
                // const box = card.getBoundingClientRect();
                const half = tip.offsetWidth / 2;
                // const center = box.left + box.width / 2;
                // const clamped = Math.min(
                //     Math.max(center, list.left + half),
                //     list.right - half,
                // );
                const center = card.offsetLeft + card.offsetWidth / 2;
                const clamped = Math.min(Math.max(center, half), width - half);
                tip.style.setProperty("--shift", `${clamped - center}px`);
            });
        };
        const observer = new ResizeObserver(place);
        observer.observe(listRef.current);
        return () => observer.disconnect();
    }, [items]);

    return (
        <ul ref={listRef} className="skill-list">
            {/* {items.map(({ name, usedIn }) => { */}
            {items.slice(0, limit).map(({ name, usedIn }) => {
                const open = openName === name;
                const hasTip = usedIn.length > 0;
                const tipId = `${idPrefix}-${name.replace(/\W+/g, "-")}`;
                return (
                    <li
                        key={name}
                        className={`skill-card ${hasTip ? "skill-card--has-tip" : ""} ${open ? "skill-card--open" : ""}`}
                    >
                        <button
                            type="button"
                            className="skill-card__button"
                            aria-expanded={hasTip ? open : undefined}
                            aria-describedby={hasTip ? tipId : undefined}
                            onClick={() =>
                                hasTip && setOpenName(open ? null : name)
                            }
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
            {hidden > 0 && (
                <li className="skill-card skill-card--more">
                    <button
                        type="button"
                        className="skill-card__button"
                        aria-haspopup="dialog"
                        onClick={() => {
                            setOpenName(null);
                            onMore();
                        }}
                    >
                        {hidden} more
                    </button>
                </li>
            )}
        </ul>
    );
};

export default SkillGrid;
