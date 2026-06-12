function Contact() {
  return (
    <>
      <section id="contact" className="contact">
        <div className="contact-container">
          <h2 className="section-title">Contact Me</h2>

          <p className="contact-text">
            Have a project in mind or want to collaborate?
            Feel free to get in touch.
          </p>

          <div className="contact-cards">
            <div className="contact-card">
              <span>📧</span>
              <h3>Email</h3>
              <a href="mailto:vaibhavturde19@gmail.com">
                vaibhavturde19@gmail.com
              </a>
            </div>

            <div className="contact-card">
              <span>📱</span>
              <h3>Phone</h3>
              <a href="tel:+919987299428">
                +91 99872 99428
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="social-links">
        <a href="https://github.com/yourusername">GitHub</a>
        <a href="https://linkedin.com/in/yourusername">LinkedIn</a>
      </div>
    </>
  );
}

export default Contact;