import { useState, useEffect } from "react";

const LINE_RATIO = 0.15; // garis referensi: 15% dari atas viewport
const BOTTOM_TOLERANCE = 100; // px dari dasar halaman yang dianggap "mentok"

export const useActiveSection = () => {
    const [activeSection, setActiveSection] = useState(null);

    useEffect(() => {
        const sections = [...document.querySelectorAll("section[id]")];
        if (!sections.length) return;

        const update = () => {
            const atBottom =
                window.scrollY > 0 &&
                window.innerHeight + window.scrollY >=
                    document.documentElement.scrollHeight - BOTTOM_TOLERANCE;
            const line = window.innerHeight * LINE_RATIO;
            const current = atBottom
                ? sections.at(-1)
                : (sections
                    .filter((s) => s.getBoundingClientRect().top <= line)
                    .at(-1) ?? sections[0]);
            setActiveSection(current.id);
        };

        let frame = 0;
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        };

        onScroll(); // hitung awal
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return activeSection;
};
