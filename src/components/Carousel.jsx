import { useEffect, useState, useRef } from "react";

const getStep = (list) =>
    list.firstElementChild.offsetWidth +
    parseFloat(getComputedStyle(list).columnGap);

const Carousel = ({ listRef, className, label, children }) => {
    const [{ page, pages }, setPosition] = useState({ page: 0, pages: 1 });
    const touch = useRef(null);

    const drag = useRef(null);
    const dragged = useRef(false);

    const goTo = (index) => {
        const list = listRef.current;
        const target = (index + pages) % pages;
        const left = Math.min(
            target * getStep(list),
            list.scrollWidth - list.clientWidth,
        );
        const release = () => delete list.dataset.dragging;
        const still = Math.abs(list.scrollLeft - left) < 1;

        if (still || !("onscrollend" in window)) release();
        else list.addEventListener("scrollend", release, { once: true });

        const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        list.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    };

    const move = (direction) => goTo(page + direction);

    const onPointerDown = (e) => {
        if (e.pointerType !== "mouse" || e.button !== 0 || pages < 2) return;
        dragged.current = false;
        drag.current = { x: e.clientX, left: listRef.current.scrollLeft, page };
    };

    const onPointerUp = (e) => {
        const start = drag.current;
        drag.current = null;
        if (!start || !dragged.current) return;
        const dx = e.clientX - start.x;
        goTo(start.page + (Math.abs(dx) > 50 ? -Math.sign(dx) : 0));
        setTimeout(() => (dragged.current = false), 0);
    };

    const onPointerMove = (e) => {
        const start = drag.current;
        if (!start) return;
        if (!(e.buttons & 1)) return onPointerUp(e);
        const list = listRef.current;
        const dx = e.clientX - start.x;
        if (!dragged.current) {
            if (Math.abs(dx) < 6) return;
            dragged.current = true;
            list.setPointerCapture(e.pointerId);
            list.dataset.dragging = "true";
        }
        list.scrollLeft = start.left - dx;
    };

    const onClickCapture = (e) => {
        if (!dragged.current) return;
        e.preventDefault();
        e.stopPropagation();
    };

    useEffect(() => {
        const list = listRef.current;
        const update = () => {
            const step = getStep(list);
            setPosition({
                page: Math.round(list.scrollLeft / step),
                pages:
                    Math.round((list.scrollWidth - list.clientWidth) / step) +
                    1,
            });
        };
        const observer = new ResizeObserver(update);
        observer.observe(list);
        list.addEventListener("scroll", update, { passive: true });
        return () => {
            observer.disconnect();
            list.removeEventListener("scroll", update);
        };
    }, [listRef]);

    // const move = (direction) => {
    //     const list = listRef.current;
    //     const next = (page + direction + pages) % pages;
    //     list.scrollTo({ left: next * getStep(list) });
    // };

    const onTouchStart = ({ touches: [t] }) => {
        touch.current = { x: t.clientX, y: t.clientY, page };
    };

    const onTouchEnd = ({ changedTouches: [t] }) => {
        const start = touch.current;
        const dx = t.clientX - start.x;
        if (
            pages < 2 ||
            Math.abs(dx) < 50 ||
            Math.abs(dx) < Math.abs(t.clientY - start.y)
        )
            return;
        if (dx < 0 && start.page === pages - 1) move(1);
        if (dx > 0 && start.page === 0) move(-1);
    };

    return (
        <div className="carousel">
            <ul
                ref={listRef}
                className={className}
                aria-label={label}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onClickCapture={onClickCapture}
                onDragStart={(e) => e.preventDefault()}
            >
                {children}
            </ul>
            {pages > 1 && (
                <div className="carousel__controls">
                    <button
                        type="button"
                        aria-label="Previous"
                        disabled={page === 0}
                        // onClick={() => move(-1)}
                    >
                        ‹
                    </button>
                    <span>
                        {page + 1} / {pages}
                    </span>
                    <button
                        type="button"
                        aria-label="Next"
                        // disabled={page >= pages - 1}
                        onClick={() => move(1)}
                    >
                        ›
                    </button>
                </div>
            )}
        </div>
    );
};

export default Carousel;
