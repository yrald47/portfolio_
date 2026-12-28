import { useEffect, useId, useRef } from "react";

const Modal = ({ title, onClose, children }) => {
    const ref = useRef(null);
    const titleId = useId();

    useEffect(() => {
        ref.current.showModal();
    }, []);

    const requestClose = () => {
        const dialog = ref.current;
        dialog.classList.add("modal--closing");
        Promise.allSettled(
            dialog.getAnimations().map((animation) => animation.finished),
        ).then(() => dialog.close());
    };

    return (
        <dialog
            ref={ref}
            className="modal"
            aria-labelledby={titleId}
            onClose={onClose}
            // onClick={(e) => e.target === ref.current && ref.current.close()}
            onCancel={(e) => {
                e.preventDefault();
                requestClose();
            }}
            onClick={(e) => e.target === ref.current && requestClose()}
        >
            <form className="modal__body" onSubmit={(e) => {e.preventDefault(); requestClose();}}>
                <h3 id={titleId}>{title}</h3>
                {children}
                <button className="modal__close">Close</button>
            </form>
        </dialog>
    );
};

export default Modal;
