import { MdEmail, MdDownload, MdCopyright } from "react-icons/md";
import { FaLinkedin, FaGithub } from "react-icons/fa6";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h2 className="section-title">
          Let's <span>Connect</span>
        </h2>
        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-text">
              I'm currently looking for new opportunities as a Java Full Stack Developer. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <div className="contact-education">
              <h4>Education</h4>
              <p>Master of Computer Applications (MCA) — Indira University, Pune [Pursuing] (2026 - 2028)</p>
              <p>Bachelor of Computer Applications (BCA) — Indira University, Pune (2023 - 2026)</p>
            </div>
            <a href="#resume" className="resume-btn">
              Download Resume <MdDownload />
            </a>
          </div>
          <div className="contact-links">
            <a
              href="mailto:daggupatimahendra6@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-card-icon"><MdEmail /></div>
              <div className="contact-card-info">
                <span>Email</span>
                <p>daggupatimahendra6@gmail.com</p>
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/mahendra-daggupati-4b7385354/"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-card-icon"><FaLinkedin /></div>
              <div className="contact-card-info">
                <span>LinkedIn</span>
                <p>mahendra-daggupati</p>
              </div>
            </a>
            <a
              href="https://github.com/Mahendra-Daggupati"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-card-icon"><FaGithub /></div>
              <div className="contact-card-info">
                <span>GitHub</span>
                <p>Mahendra-Daggupati</p>
              </div>
            </a>
          </div>
        </div>
        <div className="footer-credits">
          <p>
            Designed and Developed by <span>Mahendra Daggupati</span>
          </p>
          <p className="footer-copy">
            <MdCopyright /> 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
