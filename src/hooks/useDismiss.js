import { useEffect } from "react";

export const useDismiss = (active, ref, onDismiss) => {
    useEffect(() => {
        if (!active) return;
        const onKey = (e) => e.key === "Escape" && onDismiss();
        const onOutside = (e) => !ref.current.contains(e.target) && onDismiss();
        window.addEventListener("keydown", onKey);
        window.addEventListener("pointerup", onOutside);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("pointerup", onOutside);
        };
    }, [active, ref, onDismiss]);
};
