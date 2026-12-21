import "./Contact.css";

const contactDetails = [
  {
    title: "GitHub",
    value: "Check Github Profile",
    url: "https://github.com/Sujata02061999",
    icon: "github",
  },
  {
    title: "LinkedIn",
    value: "Connect with me",
    url: "https://www.linkedin.com/in/sujata-gaikwad-b56054199/",
    icon: "linkedin",
  },
  {
    title: "Email",
    value: "sujatagaikwad0206@gmail.com",
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=sujatagaikwad0206@gmail.com",
    icon: "mail",
  },
];

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="contact-container">
        <div className="section-heading">
          <p className="section-subtitle">GET IN TOUCH</p>
          <h2>
            Let's <span>Connect</span>
          </h2>
          <p className="contact-intro">
            I'm open to discussing new opportunities, collaborations and
            interesting projects.
          </p>
        </div>

        <div className="contact-grid">
          {contactDetails.map((contact) => (
            <div className="contact-card" key={contact.title}>
              <div className="contact-icon">
                {contact.icon === "github" && "GH"}
                {contact.icon === "linkedin" && "IN"}
                {contact.icon === "mail" && "@"}
              </div>

              <h3>{contact.title}</h3>
              <p>{contact.value}</p>

              {contact.url && (
                <a
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  {contact.icon === "mail" ? "Send Email" : "Connect"}
                  <img
                    src={`${process.env.PUBLIC_URL}/icons/external-link.svg`}
                    alt=""
                    aria-hidden="true"
                    className="external-link-icon"
                  />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
