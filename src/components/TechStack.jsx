const TechStack = ({ items }) => {
    return (
        <ul className="tech-stack">
            {items.map((tech, index) => (
                <li key={index}>{tech}</li>
            ))}
        </ul>
    );
};

export default TechStack;
