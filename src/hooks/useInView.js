import { useEffect, useRef, useState } from "react";

export const useInView = (rootMargin = "-10% 0px") => {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin },
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [rootMargin]);

    return [ref, inView];
};
