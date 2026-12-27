import { lazy, Suspense } from "react";
import useMediaQuery from "../hooks/useMediaQuery";
import avatar from "@assets/images/myavatar.webp";

const Lanyard = lazy(() => import("./Lanyard/Lanyard"));

const MiniProfile = ({ className = "sidebar__profile" }) => {
    const isDesktop = useMediaQuery("(min-width: 768px)");
    const isShown = isDesktop === (className === "sidebar__profile");
    const photo = (
        <img
            src={avatar}
            alt="Yudha Restu Alditya"
            className="sidebar__avatar"
        />
    );
    return (
        <div className={className}>
            {/* <img src={avatar} alt="avatar" className="sidebar__avatar" /> */}
            {isShown && (
                <div className="profile-lanyard">
                    <Suspense fallback={photo}>
                        <Lanyard
                            frontImage={avatar}
                            finish="matte"
                            cardColor="#18191b"
                            size={isDesktop ? 0.75 : 0.6}
                            strapLength={isDesktop ? 0.1 : 0.5}
                            strapColor="#135466"
                            breeze={0}
                            nudge={!isDesktop}
                        />
                    </Suspense>
                </div>
            )}

            <div className="sidebar__identity">
                <h2 className="sidebar__name">Yudha Restu Alditya</h2>
                <p className="sidebar__role">Software Engineer</p>
            </div>
        </div>
    );
};

export default MiniProfile;
