import { useState } from "react";
import "./App.css";

const projects = [
  {
    title: "ScanCrunch",
    category: "Full Stack Web Application",
    description:
      "A QR-based food ordering platform with a React frontend, Spring Boot REST APIs and MySQL database.",
    technologies: ["React", "Spring Boot", "MySQL", "REST API"],
    image: "/projects/scancrunch.png",
    github: "https://github.com/DensilRaja",
  },
  {
    title: "Employee Management System",
    category: "Full Stack Web Application",
    description:
      "A database-driven employee management application with CRUD operations, REST APIs and authentication.",
    technologies: ["React", "Spring Boot", "MySQL", "AWS"],
    image: "/projects/employee-management.png",
    github: "https://github.com/DensilRaja",
  },
  {
    title: "Attendance Management System",
    category: "Python Application",
    description:
      "An attendance management application using computer vision and face recognition technology.",
    technologies: ["Python", "OpenCV", "Face Recognition"],
    image: "/projects/attendance-system.png",
    github: "https://github.com/DensilRaja",
  },
];

const services = [
  {
    icon: "01",
    title: "React Development",
    description:
      "Responsive and user-friendly frontend applications using React.",
  },
  {
    icon: "02",
    title: "Spring Boot APIs",
    description:
      "Secure and scalable REST APIs using Java and Spring Boot.",
  },
  {
    icon: "03",
    title: "Full Stack Development",
    description:
      "Complete web applications connecting frontend, backend and database.",
  },
  {
    icon: "04",
    title: "Database Integration",
    description:
      "MySQL database design, CRUD operations and backend integration.",
  },
  {
    icon: "05",
    title: "Authentication",
    description:
      "Login, registration, JWT authentication and authorization.",
  },
  {
    icon: "06",
    title: "Deployment",
    description:
      "Application deployment using AWS, Docker, Nginx and Git.",
  },
];

const skills = [
  {
    title: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS", "Vite"],
  },
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "REST API", "Hibernate"],
  },
  {
    title: "Database",
    items: ["MySQL", "Oracle SQL"],
  },
  {
    title: "DevOps & Cloud",
    items: ["Git", "GitHub", "Docker", "AWS", "Nginx"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="container nav-container">

          <a href="#home" className="logo" onClick={closeMenu}>
            D<span>R</span>
          </a>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#process" onClick={closeMenu}>Process</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>

          <a
            className="nav-button"
            href="https://www.fiverr.com/densilraja"
            target="_blank"
            rel="noreferrer"
          >
            Hire Me
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>
      </header>

      <main>

        {/* HERO */}
        <section id="home" className="hero">
          <div className="container hero-container">

            <div className="hero-content">

              <div className="availability">
                <span></span>
                Available for freelance projects
              </div>

              <p className="hero-small-title">
                FULL STACK DEVELOPER
              </p>

              <h1>
                I build modern
                <span> web applications.</span>
              </h1>

              <p className="hero-description">
                I build responsive web applications, REST APIs and
                database-driven systems using React and Spring Boot.
              </p>

              <div className="hero-buttons">

                <a href="#projects" className="primary-button">
                  View Projects
                  <span>→</span>
                </a>

                <a href="#contact" className="secondary-button">
                  Contact Me
                </a>

              </div>

              <div className="hero-socials">

                <a
                  href="https://github.com/DensilRaja"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>

                <a
                  href="https://www.fiverr.com/densilraja"
                  target="_blank"
                  rel="noreferrer"
                >
                  Fiverr
                </a>

              </div>

            </div>

            <div className="hero-card-wrapper">

              <div className="hero-card">

                <div className="terminal-header">
                  <div className="terminal-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <p>developer.java</p>
                </div>

                <div className="code-window">

                  <p>
                    <span className="purple">public</span>{" "}
                    <span className="blue">class</span>{" "}
                    <span className="yellow">Developer</span>
                  </p>

                  <p>{"{"}</p>

                  <p className="indent">
                    <span className="purple">String</span>{" "}
                    name = <span className="green">"Densil Raja"</span>;
                  </p>

                  <p className="indent">
                    <span className="purple">String</span>{" "}
                    frontend = <span className="green">"React"</span>;
                  </p>

                  <p className="indent">
                    <span className="purple">String</span>{" "}
                    backend = <span className="green">"Spring Boot"</span>;
                  </p>

                  <p className="indent">
                    <span className="purple">String</span>{" "}
                    database = <span className="green">"MySQL"</span>;
                  </p>

                  <p className="indent">
                    <span className="purple">String</span>{" "}
                    cloud = <span className="green">"AWS"</span>;
                  </p>

                  <p>{"}"}</p>

                  <p className="cursor-line">
                    <span>▊</span>
                  </p>

                </div>

              </div>

              <div className="floating-card">
                <strong>React</strong>
                <span>+</span>
                <strong>Spring Boot</strong>
              </div>

            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section services-section">

          <div className="container">

            <div className="section-heading">
              <p className="section-label">SERVICES</p>

              <h2>
                What I can build
                <span> for you.</span>
              </h2>

              <p>
                Focused development services for businesses, startups and
                individuals who need reliable web applications.
              </p>
            </div>

            <div className="services-grid">

              {services.map((service) => (
                <div className="service-card" key={service.title}>

                  <div className="service-number">
                    {service.icon}
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <span className="service-arrow">↗</span>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* PROJECTS */}
        <section id="projects" className="section projects-section">

          <div className="container">

            <div className="section-heading project-heading">

              <div>
                <p className="section-label">SELECTED WORK</p>

                <h2>
                  Projects that demonstrate
                  <span> what I build.</span>
                </h2>
              </div>

              <p>
                Personal and academic projects demonstrating full-stack
                development capabilities.
              </p>

            </div>

            <div className="projects-grid">

              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>

                  <div className="project-image-wrapper">

                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image"
                    />

                    <div className="project-number">
                      0{index + 1}
                    </div>

                  </div>

                  <div className="project-content">

                    <p className="project-category">
                      {project.category}
                    </p>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="technology-list">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      View on GitHub →
                    </a>

                  </div>

                </article>
              ))}

            </div>

            <div className="project-note">
              <strong>Portfolio transparency:</strong>
              <span>
                These are personal/academic projects created to demonstrate
                my development capabilities. They are not presented as
                previous client work.
              </span>
            </div>

          </div>

        </section>

        {/* SKILLS */}
        <section id="skills" className="section skills-section">

          <div className="container">

            <div className="section-heading">
              <p className="section-label">TECHNOLOGY STACK</p>

              <h2>
                Tools I use to
                <span> build.</span>
              </h2>
            </div>

            <div className="skills-grid">

              {skills.map((skill) => (
                <div className="skill-card" key={skill.title}>

                  <h3>{skill.title}</h3>

                  <div className="skill-items">

                    {skill.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}

                  </div>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* PROCESS */}
        <section id="process" className="section process-section">

          <div className="container">

            <div className="section-heading center-heading">

              <p className="section-label">WORKFLOW</p>

              <h2>
                How I work
                <span> with clients.</span>
              </h2>

              <p>
                A structured development workflow keeps communication clear
                and the project aligned with your requirements.
              </p>

            </div>

            <div className="process-grid">

              <div className="process-step">
                <div>01</div>
                <h3>Understand</h3>
                <p>
                  Understand your requirements, goals and expected outcome.
                </p>
              </div>

              <div className="process-line"></div>

              <div className="process-step">
                <div>02</div>
                <h3>Plan</h3>
                <p>
                  Define the application structure, APIs and database design.
                </p>
              </div>

              <div className="process-line"></div>

              <div className="process-step">
                <div>03</div>
                <h3>Develop</h3>
                <p>
                  Build the frontend, backend and database integration.
                </p>
              </div>

              <div className="process-line"></div>

              <div className="process-step">
                <div>04</div>
                <h3>Test & Deliver</h3>
                <p>
                  Test the application, fix issues and deliver the source code.
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* CTA */}
        <section id="contact" className="cta-section">

          <div className="container">

            <div className="cta-card">

              <p className="section-label">LET'S WORK TOGETHER</p>

              <h2>
                Have a project
                <span> in mind?</span>
              </h2>

              <p>
                Tell me what you need and let's discuss how I can help
                transform your idea into a working web application.
              </p>

              <div className="cta-buttons">

                <a
                  href="https://www.fiverr.com/densilraja"
                  target="_blank"
                  rel="noreferrer"
                  className="primary-button"
                >
                  Hire Me on Fiverr →
                </a>

                <a
                  href="mailto:your-email@gmail.com"
                  className="secondary-button"
                >
                  Send Email
                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <div className="container footer-container">

          <div>
            <a href="#home" className="footer-logo">
              D<span>R</span>
            </a>

            <p>
              React & Spring Boot Full-Stack Developer
            </p>
          </div>

          <div className="footer-links">

            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>

          </div>

          <p className="copyright">
            © {new Date().getFullYear()} Densil Raja. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;