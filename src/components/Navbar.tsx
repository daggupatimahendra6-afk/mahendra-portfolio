import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdMenu, MdClose } from "react-icons/md";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const sections = ["landingDiv", "about", "work", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        e.preventDefault();
        let elem = e.currentTarget as HTMLAnchorElement;
        let section = elem.getAttribute("data-href");
        if (section) {
          smoother.scrollTo(section, true, "top top");
          setIsMenuOpen(false);
        }
      });
    });

    window.addEventListener("resize", () => {
      ScrollSmoother.refresh(true);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <div className={`header ${isMenuOpen ? "header-open" : ""} ${scrolled ? "header-scrolled" : ""}`}>
        <a href="/#" className="navbar-logo" data-cursor="disable">
          MD <span>Logo</span>
        </a>
        <button 
          className="menu-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <MdClose /> : <MdMenu />}
        </button>
        <a
          href="https://www.linkedin.com/in/mahendra-daggupati-4b7385354/"
          className="navbar-connect navbar-linkedin-icon"
          data-cursor="disable"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
        <ul className={isMenuOpen ? "nav-active" : ""}>
          <li>
            <a 
              data-href="#landingDiv" 
              href="#home"
              className={activeSection === "landingDiv" ? "active" : ""}
            >
              <HoverLinks text="HOME" />
            </a>
          </li>
          <li>
            <a 
              data-href="#about" 
              href="#about"
              className={activeSection === "about" ? "active" : ""}
            >
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a 
              data-href="#work" 
              href="#work"
              className={activeSection === "work" ? "active" : ""}
            >
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a 
              data-href="#contact" 
              href="#contact"
              className={activeSection === "contact" ? "active" : ""}
            >
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
