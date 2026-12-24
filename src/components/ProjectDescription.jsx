import { useState, useRef, useEffect } from "react";

const ProjectDescription = ({ text, onMore }) => {
    const ref = useRef(null);
    const [clipped, setClipped] = useState(false);

    useEffect(() => {
        const el = ref.current;
        const observer = new ResizeObserver(() =>
            setClipped(el.scrollHeight > el.clientHeight + 1),
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [text]);

    return (
        <>
            <p ref={ref} className="project-card__desc">
                {text}
            </p>
            {clipped && (
                <button
                    type="button"
                    className="project-card__more"
                    aria-haspopup="dialog"
                    onClick={onMore}
                >
                    Show more
                </button>
            )}
        </>
    );
};

export default ProjectDescription;
