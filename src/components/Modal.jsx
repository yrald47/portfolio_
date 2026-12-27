import { useEffect, useId, useRef } from "react";

const Modal = ({ title, onClose, children }) => {
    const ref = useRef(null);
    const titleId = useId();

    useEffect(() => {
        ref.current.showModal();
    }, []);

    return (
        <dialog
            ref={ref}
            className="modal"
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(e) => e.target === ref.current && ref.current.close()}
        >
            <form method="dialog" className="modal__body">
                <h3 id={titleId}>{title}</h3>
                {children}
                <button>Close</button>
            </form>
        </dialog>
    );
};

export default Modal;
