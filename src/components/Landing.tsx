import { PropsWithChildren } from "react";
import { FaJava, FaReact, FaNodeJs, FaGithub } from "react-icons/fa6";
import portfolioData from "../data/portfolio.json";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const { hero, skills } = portfolioData;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "FaJava": return <FaJava />;
      case "FaReact": return <FaReact />;
      case "FaNodeJs": return <FaNodeJs />;
      case "FaGithub": return <FaGithub />;
      default: return null;
    }
  };

  return (
    <div className="landing-section" id="landingDiv">
      {/* Background elements */}
      <div className="grid-overlay"></div>
      <div className="glow-top-right"></div>
      <div className="glow-bottom-left"></div>

      <div className="landing-container">
        <div className="hero-content">
          <div className="hero-text-column">
            <span className="hello-text">{hero.hello}</span>
            <h1 className="name-text">
              I'm {hero.firstName} <br />
              <span className="last-name">{hero.lastName}</span>
            </h1>
            <h2 className="role-text">{hero.role}</h2>
            <p className="description-text">{hero.description}</p>
            
            <div className="hero-ctas">
              {hero.ctas.map((cta, i) => (
                <a 
                  key={i} 
                  href={cta.link} 
                  className={`hero-btn ${cta.primary ? "btn-primary" : "btn-secondary"}`}
                >
                  {cta.text}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-avatar-column">
            <div className="avatar-platform"></div>
            <div className="avatar-glow"></div>
            
            {/* Badges */}
            <div className="tech-badges">
              {skills.map((skill) => (
                <div key={skill.id} className={`badge-card badge-${skill.id}`}>
                  <div className="badge-icon" style={{ color: skill.color }}>
                    {getIcon(skill.icon)}
                  </div>
                </div>
              ))}
            </div>

            {/* Float Area for Children (The 3D Avatar) */}
            <div className="avatar-3d-container">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
