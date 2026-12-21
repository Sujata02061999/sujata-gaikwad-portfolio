import "./Skills.css";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: "frontend.svg",
    skills: [
      "React.js",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "SCSS",
      "Bootstrap",
      "React Hooks",
      "Context API",
      "React Router",
      "Redux",
      "Knockout.js",
    ],
  },
  {
    title: "Backend Development",
    icon: "backend.svg",
    skills: ["Node.js", "Express.js", "REST APIs", "Axios", "API Integration"],
  },
  {
    title: "Database",
    icon: "database.svg",
    skills: ["SQL Server", "SQL Queries", "SELECT", "JOIN", "INSERT", "UPDATE"],
  },
  {
    title: "Tools & Technologies",
    icon: "tools.svg",
    skills: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Chrome DevTools",
      "React DevTools",
      "Visual Studio Code",
    ],
  },
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="skills-container">
        <div className="section-heading">
          <p className="section-subtitle">MY TECHNICAL EXPERTISE</p>
          <h2>
            My <span>Skills</span>
          </h2>
          <p className="skills-intro">
            Technologies and tools I use to build reliable and scalable web
            applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.title}>
              <div className="skill-card-header">
                <div className="skill-icon">
                  <img
                    src={`${process.env.PUBLIC_URL}/icons/${category.icon}`}
                    alt=""
                    aria-hidden="true"
                  />
                </div>

                <h3>{category.title}</h3>
              </div>

              <div className="skill-list">
                {category.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
