import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Sujata <span>Gaikwad</span>
          </h1>

          <h2>Software Developer | React.js | Node.js</h2>
          <p className="hero-description">
            I am a Software Developer with nearly 3 years of experience building
            enterprise web applications. I work with React.js to develop
            responsive user interfaces and Node.js with Express.js to build
            backend functionality and REST APIs. I also work with SQL Server for
            database operations.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
            <a
              href={`${process.env.PUBLIC_URL}/resume/Sujata_Gaikwad_Resume.pdf`}
              className="btn btn-outline"
              download="Sujata_Gaikwad_Resume.pdf"
            >
              Download Resume
            </a>
          </div>

          <div className="hero-tech">
            <span>React.js</span>
            <span>JavaScript</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>REST APIs</span>
            <span>SQL Server</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow"></div>

          <div className="hero-card">
            <span className="code-symbol">{"< />"}</span>
            <h3>Building Digital</h3>
            <h3>Experiences</h3>
            <p>One component at a time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
