import "./styles/Career.css";

const Career = () => {
  const experiences = [
    {
      role: "Master of Computer Applications (MCA) [Pursuing]",
      company: "Indira University, Pune",
      duration: "2026 - 2028",
      description: "Focusing on advanced Full Stack development including Spring Boot, React, and 3D web technologies. Developing Portfolio 3D and other high-impact projects during this tenure.",
    },
    {
      role: "Academic Project: Medicare Intelligence",
      company: "MCA Core Project",
      duration: "2026",
      description: "Developed a robust hospital management system using .NET and PostgreSQL. Implemented secure patient onboarding, appointment scheduling, and automated billing modules.",
    },
    {
      role: "Academic Project: Vasato Lake",
      company: "Final Year of Bachelors",
      duration: "2023 - 2026",
      description: "Built an environmental monitoring application using JSP, Servlets, and MySQL during my undergraduate final year. Focused on real-time data visualization and backend processing.",
    },
  ];

  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2 className="section-title">
          Academic <span>Journey</span> & Projects
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experiences.map((exp, index) => (
            <div className="career-info-box" key={index}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{exp.role}</h4>
                  <h5>{exp.company}</h5>
                </div>
                <h3>{exp.duration}</h3>
              </div>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
