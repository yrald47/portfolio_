import avatar from '@assets/images/avatar_aang.jpg';
const MiniProfile = () => {
    return (
        <div className="sidebar__profile">
            {/* <div className="sidebar__avatar"></div> */}
            <img src={avatar} alt="avatar" className="sidebar__avatar" />

            <div className="sidebar__identity">
                <h2 className="sidebar__name">Yudha Restu Alditya</h2>
                <p className="sidebar__role">Software Developer</p>
            </div>
        </div>
    );
}

export default MiniProfile;