import { useEffect, useRef, useState } from "react";

export const useInView = (margin = 0.1) => {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        const update = () => {
            const { top, bottom } = el.getBoundingClientRect();
            const edge = window.innerHeight * margin;
            setInView(top < window.innerHeight - edge && bottom > edge);
        };
        // tinggi <main> berubah (gambar, lanyard) bisa menggeser section tanpa scroll
        const observer = new ResizeObserver(update);
        observer.observe(el.parentElement);
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        update();
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [margin]);

    return [ref, inView];
};

// export const useInView = (rootMargin = "-10% 0px") => {
//     const ref = useRef(null);
//     const [inView, setInView] = useState(false);

//     useEffect(() => {
//         const observer = new IntersectionObserver(
//             ([entries]) => setInView(entries.at(-1).isIntersecting),
//             { rootMargin },
//         );
//         observer.observe(ref.current);
//         return () => observer.disconnect();
//     }, [rootMargin]);

//     return [ref, inView];
// };


// ([entry]) => setInView(entry.isIntersecting),