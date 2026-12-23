import { useState, useEffect, useRef } from "react";

const items = ["Accessibility", "Settings"];
const SWIPE_PX = 30;

const HOLD_MS = 400;
const SLOP_PX = 8;
const POS_KEY = "drawer-pos";
const DEFAULT_POS = { side: "right", y: 50 };

const loadPos = () => {
    try {
        return { ...DEFAULT_POS, ...JSON.parse(localStorage.getItem(POS_KEY)) };
    } catch {
        return DEFAULT_POS;
    }
};

const SettingsDrawer = () => {
    const [open, setOpen] = useState(false);

    const rootRef = useRef(null);
    // const startX = useRef(null);
    const swiped = useRef(false);

    // const onPointerDown = (e) => {
    //     startX.current = e.clientX;
    //     swiped.current = false;
    //     e.currentTarget.setPointerCapture(e.pointerId);
    // };

    // const onPointerUp = (e) => {
    //     if (startX.current === null) return;
    //     const dx = e.clientX - startX.current;
    //     startX.current = null;
    //     if (Math.abs(dx) < SWIPE_PX) return; // tap biasa, urusan onClick
    //     swiped.current = true;
    //     setOpen(dx < 0);
    // };

    const start = useRef(null);

    const onPointerDown = (e) => {
        start.current = { x: e.clientX, y: e.clientY };
        swiped.current = false;
        e.currentTarget.setPointerCapture(e.pointerId);
        holdTimer.current = setTimeout(() => {
            setOpen(false);
            setMoving(true);
        }, HOLD_MS);
    };

    const onPointerMove = (e) => {
        if (!start.current) return;
        if (moving) {
            setPos({
                side: e.clientX < window.innerWidth / 2 ? "left" : "right",
                y: Math.round((e.clientY / window.innerHeight) * 100),
            });
        } else if (
            Math.hypot(
                e.clientX - start.current.x,
                e.clientY - start.current.y,
            ) > SLOP_PX
        ) {
            clearTimeout(holdTimer.current); // ini geseran, bukan tahan
        }
    };

    const onPointerEnd = (e) => {
        clearTimeout(holdTimer.current);
        if (!start.current) return;
        const dx = e.clientX - start.current.x;
        start.current = null;
        if (moving) {
            setMoving(false);
            swiped.current = true; // supaya lepas jari tidak dianggap klik
            return;
        }
        if (e.type === "pointercancel" || Math.abs(dx) < SWIPE_PX) return;
        swiped.current = true;
        setOpen(pos.side === "right" ? dx < 0 : dx > 0);
    };

    const onClick = (e) => {
        // detail 0 = keyboard, jangan diabaikan
        if (swiped.current && e.detail !== 0) return;
        setOpen((v) => !v);
    };

    const [pos, setPos] = useState(loadPos);
    const [moving, setMoving] = useState(false);
    const holdTimer = useRef(null);

    useEffect(() => {
        try {
            localStorage.setItem(POS_KEY, JSON.stringify(pos));
        } catch {
            // storage diblokir: posisi tidak disimpan
        }
    }, [pos]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        const onOutside = (e) => {
            if (!rootRef.current.contains(e.target)) setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        // return () => window.removeEventListener("keydown", onKey);
        window.addEventListener("pointerup", onOutside);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("pointerup", onOutside);
        };
    }, [open]);

    return (
        <div
            ref={rootRef}
            style={{ "--drawer-y": `${pos.y}%` }}
            className={`drawer drawer--${pos.side} ${open ? "drawer--open" : ""} ${moving ? "drawer--moving" : ""}`}
            // className={`drawer ${open ? "drawer--open" : ""}`}
        >
            <button
                type="button"
                className="drawer__handle"
                aria-label="Page settings"
                aria-expanded={open}
                aria-controls="drawer-panel"
                // onClick={() => setOpen((v) => !v)}
                onClick={onClick}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerEnd}
                onPointerCancel={onPointerEnd}
                onContextMenu={(e) => e.preventDefault()}
            >
                ‹
            </button>
            <div id="drawer-panel" className="drawer__panel">
                {items.map((label) => (
                    <button
                        key={label}
                        type="button"
                        className="drawer__item"
                        aria-disabled="true"
                    >
                        {label}
                        <span className="drawer__tip">Soon</span>
                    </button>
                ))}
                <p className="drawer__sign">YRA © {new Date().getFullYear()}</p>
            </div>
        </div>
    );
};

export default SettingsDrawer;
