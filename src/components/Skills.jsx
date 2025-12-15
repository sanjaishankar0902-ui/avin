import './Skills.css';

const Skills = () => {
    const skillsConfig = [
        { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'] },
        { category: 'UI/UX Design', items: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'] },
        { category: 'Tools & Others', items: ['Git', 'VS Code', 'Responsive Design', 'Accessibility'] }
    ];

    return (
        <section id="skills" className="skills">
            <div className="container">
                <h2 className="section-title">Skills & Expertise</h2>
                <div className="skills-grid">
                    {skillsConfig.map((group, index) => (
                        <div key={index} className="skill-card glass">
                            <h3>{group.category}</h3>
                            <div className="skill-tags">
                                {group.items.map((skill) => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
