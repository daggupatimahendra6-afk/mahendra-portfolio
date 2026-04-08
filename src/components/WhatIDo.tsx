import "./styles/WhatIDo.css";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "HTML", "CSS", "TypeScript"],
    },
    {
      title: "Backend",
      skills: ["Java", "Spring Boot", "Hibernate", "REST APIs", "Microservices"],
    },
    {
      title: "Database",
      skills: ["MySQL", "PostgreSQL"],
    },
    {
      title: "DevOps / Tools",
      skills: ["Git", "Docker", "Postman", "Maven", "Jenkins"],
    },
  ];

  return (
    <div className="skills-section section-container" id="about">
      <div className="skills-container">
        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skill-category" key={index}>
              <h3>{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, i) => (
                  <span className="skill-tag" key={i}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
