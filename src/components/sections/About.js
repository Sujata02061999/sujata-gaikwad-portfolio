import "./About.css";

function About() {
  return (
    <section className="about section" id="about">
      <div className="about-container">
        <div className="section-heading">
          <p className="section-subtitle">GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Software Developer</h3>

            <p>
              Experienced in building and maintaining scalable enterprise web
              applications using modern web technologies. My primary expertise
              lies in frontend development with React.js and JavaScript,
              complemented by professional experience in backend development
              using Node.js and Express.js.
            </p>

            <p>
              I have worked on IRNAVGATH, an enterprise maritime survey
              reporting and certification platform for Indian Register of
              Shipping (IRClass). My work involves developing React-based
              interfaces, dynamic forms, survey checklists, API integration,
              backend functionality, and database operations.
            </p>

            <p>
              I enjoy learning new technologies, writing maintainable code, and
              building practical solutions to real-world problems.
            </p>
          </div>

          <div className="about-highlights">
            <div className="highlight-card">
              <h3>~3 Years</h3>
              <p>Development Experience</p>
            </div>

            <div className="highlight-card">
              <h3>React.js</h3>
              <p>Frontend Development</p>
            </div>

            <div className="highlight-card">
              <h3>Node.js</h3>
              <p>Backend Development</p>
            </div>

            <div className="highlight-card">
              <h3>SQL Server</h3>
              <p>Database Operations</p>
            </div>
          </div>
        </div>

        <div className="experience">
          <h3 className="experience-title">Professional Experience</h3>

          <div className="experience-card">
            <div className="experience-header">
              <div>
                <h4>Software Developer</h4>
                <p className="company-name">
                  Quolam Business Solutions Pvt. Ltd.
                </p>
              </div>

              <span className="experience-date">April 2024 – Present</span>
            </div>

            <p className="project-name">
              Client: Indian Register of Shipping (IRClass)
            </p>

            <p className="project-name">Project: IRNAVGATH</p>

            <ul>
              <li>
                Developed and enhanced enterprise web application interfaces
                using React.js and JavaScript.
              </li>
              <li>
                Worked on dynamic forms, survey checklists, reusable components,
                and HTML Forms and Repot to PDF conversions.
              </li>
              <li>
                Integrated REST APIs and worked with Node.js and Express.js
                backend functionality.
              </li>
              <li>
                Worked with SQL Server for database-related development and data
                operations.
              </li>
              <li>
                Used Git and Bitbucket for source code management and team
                collaboration.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
