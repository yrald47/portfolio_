const SkillsSection = ({ headers = ['Beginner', 'Junior', 'Intermediate', 'Advance', 'Expert'], skills = [] }) => {
    return (
        <div className="rating-container">
            {/* Rating Header */}
            <div className="rating-header">
                <div></div>
                {headers.map((header, idx) => (
                    <div key={idx} className="rating-header__cell">
                        <span className="rating-header__star">⭐</span>
                        <span className="rating-header__text">{header}</span>
                    </div>
                ))}
            </div>

            {/* Skill Rows */}
            {skills.map((skill) => (
                <div key={skill.name} className="rating-row">
                    <div className="skill-name">{skill.name}</div>
                    <div
                        className="rating-bar"
                        style={{ "--value": `${skill.level}%` }}
                    ></div>
                </div>
            ))}
        </div>
    );
};

export default SkillsSection;
