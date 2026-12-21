import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo">
          SG<span>.</span>
        </a>

        <p className="footer-text">
          Designed & Developed by <strong>Sujata Gaikwad</strong>
        </p>

        <div className="footer-socials">
          <a
            href="https://github.com/Sujata02061999"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sujata-gaikwad-b56054199/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>
        </div>

        <p className="footer-copyright">
          © {new Date().getFullYear()} Sujata Gaikwad. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
