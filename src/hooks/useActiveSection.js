import { useState, useEffect } from "react";

export const useActiveSection = () => {
    const [activeSection, setActiveSection] = useState(null);

    useEffect(() => {
        // Get semua section elements
        const sections = document.querySelectorAll("section[id]");

        // Setup Intersection Observer
        const observerOptions = {
            root: null,
            rootMargin: "0px 0px -20% 0px",
            threshold: 0.5,
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(
            observerCallback,
            observerOptions,
        );

        // Observe semua section
        sections.forEach((section) => observer.observe(section));

        // Cleanup
        return () => {
            sections.forEach((section) => observer.unobserve(section));
        };
    }, []);

    return activeSection;
};
