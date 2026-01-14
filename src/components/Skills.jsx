import React from 'react';

const Skills = () => {
    const skills = [
        "JavaScript (ES6+)", "React", "Node.js", "TypeScript",
        "CSS3/Sass", "Tailwind", "Framer Motion", "Git",
        "Figma", "UI/UX Design", "Accessibility", "Performance"
    ];

    return (
        <section id="about" className="section-padding">
            <div className="container">
                <div className="skills-wrapper">
                    <h2 className="section-title">Skills & Tools</h2>
                    <div className="skills-list">
                        {skills.map((skill, index) => (
                            <div key={index} className="skill-tag">
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
        .skills-wrapper {
          background-color: white;
          padding: 4rem;
          border-radius: 20px;
          text-align: center;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .skill-tag {
          padding: 0.75rem 1.5rem;
          background-color: rgba(168, 187, 163, 0.2); /* Sage with opacity */
          color: var(--text-primary);
          border-radius: 50px;
          font-weight: 500;
          transition: all 0.2s ease;
          border: 1px solid transparent;
        }

        .skill-tag:hover {
          background-color: var(--secondary-sage);
          color: white;
          transform: translateY(-2px);
        }

        @media (max-width: 600px) {
          .skills-wrapper {
            padding: 2rem;
          }
        }
      `}</style>
        </section>
    );
};

export default Skills;
