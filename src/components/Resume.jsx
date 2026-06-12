function Resume() {
  return (
    <section id="resume" className="resume">
      <div className="resume-content">
        <h2>Resume</h2>

        <p>
          Interested in learning more about my skills, projects, and experience?
          Download my resume below.
        </p>

        <div className="resume-buttons">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            📄 View Resume
          </a>

          <a
            href="/resume.pdf"
            download
            className="resume-btn secondary"
          >
            ⬇ Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;