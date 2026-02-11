import React from 'react';
import {useEffect, useState} from 'react';

const Section = ({ id, title, Component, componentProps, infoTooltip }) => {
    const [showInfo, setShowInfo] = React.useState(false);
    
    useEffect(() => {
        if (showInfo) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [showInfo]);

    return (
        <section id={id} className="section">
            <div className="section__title-row">
                <h2 className="section__title">{title}

                {infoTooltip && (
                    <button
                        className="info-icon"
                        onClick={() => setShowInfo((p) => !p)}
                    >
                        ℹ️
                    </button>
                )}
                </h2>

            </div>

            {showInfo && infoTooltip && (
                <div
                    className="tooltip-overlay"
                    onClick={() => setShowInfo(false)}
                >
                    <div
                        className="tooltip-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="tooltip-close"
                            onClick={() => setShowInfo(false)}
                        >
                            ✕
                        </button>

                        {infoTooltip.map((item) => (
                            <div key={item.title} className="tooltip-item">
                                <strong>{item.title}</strong>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            <div className="section__content">
                {componentProps ? (
                    <Component {...componentProps} />
                ) : (
                    <Component />
                )}
            </div>
        </section>
    );
};

export default Section;