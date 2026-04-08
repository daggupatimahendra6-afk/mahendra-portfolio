import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdOpenInNew } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";

const projects = [
  {
    title: "Medicare Intelligence",
    description: "A comprehensive hospital management system for patient onboarding, appointment scheduling, and automated billing. Improved record accessibility by 40%.",
    tech: [".NET", "HTML", "CSS", "PostgreSQL"],
    image: "/images/hospital_management.png",
    github: "https://github.com/Mahendra-Daggupati",
    demo: "#",
  },
  {
    title: "Vasato Lake",
    description: "Web application developed for environmental monitoring and data visualization, ensuring efficient data handling and user interaction.",
    tech: ["JSP", "Servlet", "HTML", "CSS"],
    image: "/images/vasota_lake.png",
    github: "https://github.com/Mahendra-Daggupati",
    demo: "#",
  },
  {
    title: "Portfolio 3D",
    description: "A professional interactive 3D developer portfolio showcasing full-stack capabilities with a focus on Three.js and React. Created during my MCA coursework.",
    tech: ["JSON", "React", "Three.js", "GSAP"],
    image: "/images/Portfolio-3D.png",
    github: "https://github.com/Mahendra-Daggupati",
    demo: "#",
  },
];

const Work = () => {
  return (
    <div className="work-section section-container" id="work">
      <div className="work-container">
        <h2 className="section-title">
          Selected <span>Projects</span>
        </h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <WorkImage
                  image={project.image}
                  alt={project.title}
                  link={project.demo}
                />
              </div>
              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer" title="GitHub Source">
                      <FaGithub />
                    </a>
                    <a href={project.demo} target="_blank" rel="noreferrer" title="Live Demo">
                      <MdOpenInNew />
                    </a>
                  </div>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
