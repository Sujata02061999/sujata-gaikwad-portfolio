import "./Navbar.css";

function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo">
          SG<span>.</span>
        </a>

        <ul className="navbar-links">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title="Toggle theme"
        >
          <img
            src={
              theme === "dark"
                ? `${process.env.PUBLIC_URL}/icons/light.svg`
                : `${process.env.PUBLIC_URL}/icons/dark.svg`
            }
            alt=""
            aria-hidden="true"
          />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
