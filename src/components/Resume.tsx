import "./styles/Resume.css";
import { MdArrowBack, MdLocationOn, MdPhone, MdEmail } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa6";

interface ResumeProps {
  onBack: () => void;
}

const Resume = ({ onBack }: ResumeProps) => {
  return (
    <div className="resume-page">
      <button className="resume-back-button" onClick={onBack}>
        <MdArrowBack /> Back to Portfolio
      </button>

      <div className="resume-header">
        <h1>Mahendra Daggupati</h1>
        <div className="resume-contact">
          <span><MdLocationOn /> Pune, Maharashtra</span>
          <span><MdPhone /> <a href="tel:+919579350747">9579350747</a></span>
          <span><MdEmail /> <a href="mailto:daggupatimahendra6@gmail.com">daggupatimahendra6@gmail.com</a></span>
          <span><FaLinkedinIn /> <a href="https://www.linkedin.com/in/mahendra-daggupati-4b7385354/" target="_blank" rel="noreferrer">LinkedIn Profile</a></span>
        </div>
      </div>

      <div className="resume-section">
        <h3 className="resume-title">🚀 Professional Summary</h3>
        <p className="resume-text">
          Aspiring Java Full Stack Developer currently pursuing MCA with a strong academic background and hands-on experience in building web applications using Java technologies. Proficient in Servlet, Hibernate, and Spring Boot with additional knowledge of .NET. Passionate about backend development, database management, and creating scalable, resilient applications. Eager to leverage AI and prompt engineering to accelerate development workflows.
        </p>
      </div>

      <div className="resume-grid">
        <div className="resume-section">
          <h3 className="resume-title">🎓 Education</h3>
          <div className="resume-item">
            <h4>Master of Computer Applications (MCA)</h4>
            <div className="resume-subtitle">Indra College, Pune | Expected: 2028</div>
          </div>
          <div className="resume-item">
            <h4>Bachelor of Computer Applications (BCA)</h4>
            <div className="resume-subtitle">DY Patil College | Passed: 2026</div>
            <p className="resume-text">CGPA: 8.5</p>
          </div>
        </div>

        <div className="resume-section">
          <h3 className="resume-title">🛠️ Technical Skills</h3>
          <div className="resume-tags">
            <span className="resume-tag">Java</span>
            <span className="resume-tag">Servlet</span>
            <span className="resume-tag">Hibernate</span>
            <span className="resume-tag">Spring Boot</span>
            <span className="resume-tag">HTML/CSS</span>
            <span className="resume-tag">JavaScript</span>
            <span className="resume-tag">MySQL</span>
            <span className="resume-tag">PostgreSQL</span>
            <span className="resume-tag">SQL/PLSQL</span>
            <span className="resume-tag">.NET</span>
            <span className="resume-tag">Eclipse IDE</span>
            <span className="resume-tag">n8n (Workflow Automation)</span>
            <span className="resume-tag">Docker</span>
            <span className="resume-tag">Git & GitHub</span>
            <span className="resume-tag">Postman</span>
            <span className="resume-tag">Maven</span>
            <span className="resume-tag">AWS Basics</span>
            <span className="resume-tag" style={{ border: "1px solid #ff00ff", color: "#ffb3ff", background: "rgba(255,0,255,0.1)" }}>Prompt Engineering</span>
          </div>
        </div>
      </div>

      <div className="resume-section">
        <h3 className="resume-title">💻 Projects</h3>
        <div className="resume-item">
          <h4>🏥 Medicare Intelligence (Hospital Management System)</h4>
          <div className="resume-subtitle">.NET Web Application</div>
          <ul className="resume-list">
            <li>Developed a comprehensive web-based system to manage patient health records, appointment scheduling, and core hospital operations.</li>
            <li>Implemented complex CRUD operations securely for efficient, scalable data management.</li>
            <li>Vastly improved workflow digitization and reduced manual administrative effort.</li>
          </ul>
        </div>
        
        <div className="resume-item">
          <h4>💻 Vasota Lake Camping Web App</h4>
          <div className="resume-subtitle">Java, Servlet, Hibernate ORM</div>
          <ul className="resume-list">
            <li>Built and deployed a dynamic web application tailored for real-world user interactions using core Java technologies.</li>
            <li>Integrated seamless database modeling and connectivity using Hibernate ORM.</li>
            <li>Engineered robust backend logic combined with a fluid user interface.</li>
          </ul>
        </div>

        <div className="resume-item">
          <h4>💻 Logistics Backend Engine</h4>
          <div className="resume-subtitle">Core Java, HTML/CSS frontend</div>
          <ul className="resume-list">
            <li>Architected backend processing logic with secure, resilient database connectivity.</li>
            <li>Developed an intuitive responsive UI leveraging HTML and CSS for testing administrative interfaces.</li>
            <li>Focused strictly on clean, maintainable, and modular code architecture.</li>
          </ul>
        </div>
      </div>

      <div className="resume-grid">
        <div className="resume-section">
          <h3 className="resume-title">📜 Certifications</h3>
          <ul className="resume-list">
            <li>Prompt Engineering Certificate</li>
            <li>Core Java & Advanced Java</li>
            <li>SQL / PLSQL</li>
            <li>Hibernate & Spring Boot</li>
          </ul>
        </div>

        <div className="resume-section">
          <h3 className="resume-title">🧠 Strengths & Languages</h3>
          <div className="resume-tags mb-4">
            <span className="resume-tag">Rapid Learner</span>
            <span className="resume-tag">Problem Solving</span>
            <span className="resume-tag">Backend Focus</span>
            <span className="resume-tag">Team Collaboration</span>
          </div>
          <br/>
          <h4 style={{ color: "white", marginBottom: "10px" }}>Languages:</h4>
          <p className="resume-text">English, Marathi, Hindi</p>
        </div>
      </div>
    </div>
  );
};

export default Resume;
