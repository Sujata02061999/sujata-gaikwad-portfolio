import "./Projects.css";

const professionalProjects = [
  {
    title: "IRNAVGATH",
    category: "Professional Experience",
    description:
      "An enterprise maritime survey reporting and certification platform developed for the Indian Register of Shipping (IRClass). Contributed to React interfaces, dynamic forms, reporting workflows and API integration.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "REST APIs",
      "SQL Server",
    ],
  },
  {
    title: "Dynamic Forms & Reporting",
    category: "Enterprise Reporting Module",
    description:
      "Worked on dynamic survey forms, checklists and HTML-to-PDF report layouts to support maritime survey workflows.",
    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Knockout.js",
      "Puppeteer",
    ],
  },
];

const personalProjects = [
  {
    title: "PetAware (PawSense)",
    category: "React.js Project",
    description:
      "A pet awareness website built to share information and promote pet care awareness.",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    liveUrl: "https://sujata02061999.github.io/PetAware/",
    repoUrl: "https://github.com/Sujata02061999/PetAware",
  },
  {
    title: "Hotel Shree",
    category: "Website",
    description: "A hotel website developed using HTML, CSS and JavaScript.",
    technologies: ["JavaScript", "HTML5", "CSS3"],
    liveUrl: "https://sujata02061999.github.io/HotelShree/",
    repoUrl: "https://github.com/Sujata02061999/HotelShree",
  },
  {
    title: "Personal Portfolio",
    category: "Portfolio Website",
    description:
      "A personal portfolio website showcasing web development skills and projects.",
    technologies: ["JavaScript", "HTML5", "CSS3", "SCSS"],
    liveUrl: "https://sujata02061999.github.io/Portfolio/",
    repoUrl: "https://github.com/Sujata02061999/Portfolio",
  },
  {
    title: "Analog Clock",
    category: "JavaScript Project",
    description:
      "An interactive clock application developed using JavaScript, HTML and CSS.",
    technologies: ["JavaScript", "HTML5", "CSS3"],
    liveUrl: "https://sujata02061999.github.io/analogClock/",
    repoUrl: "https://github.com/Sujata02061999/analogClock",
  },
];

function Projects() {
  const renderProjectCard = (project) => (
    <article className="project-card" key={project.title}>
      <p className="project-category">{project.category}</p>

      <h3>{project.title}</h3>

      <p className="project-description">{project.description}</p>

      <div className="project-technologies">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
      {(project.liveUrl || project.repoUrl) && (
        <div className="project-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Live Demo
              <span aria-hidden="true">
                <img
                  src={`${process.env.PUBLIC_URL}/icons/external-link.svg`}
                  alt=""
                  aria-hidden="true"
                  className="external-link-icon"
                />
              </span>
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Github Repo
              <span aria-hidden="true">
                <img
                  src={`${process.env.PUBLIC_URL}/icons/external-link.svg`}
                  alt=""
                  aria-hidden="true"
                  className="external-link-icon"
                />
              </span>
            </a>
          )}
        </div>
      )}
    </article>
  );

  return (
    <section className="projects section" id="projects">
      <div className="projects-container">
        <div className="section-heading">
          <p className="section-subtitle">MY WORK</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p className="projects-intro">
            Professional experience and personal projects that demonstrate my
            web development skills.
          </p>
        </div>

        <div className="project-group">
          <h3 className="project-group-title">Professional Experience</h3>

          <div className="projects-grid">
            {professionalProjects.map(renderProjectCard)}
          </div>
        </div>

        <div className="project-group">
          <h3 className="project-group-title">Personal Projects</h3>

          <div className="projects-grid">
            {personalProjects.map(renderProjectCard)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
