function Projects() {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-container">
        <div className="project-card">
          <div className="project-icon">🛒</div>
          <h3>E-Commerce Website</h3>
          <p>
            Modern shopping platform built with React, API integration,
            responsive design, and dynamic product management.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>API</span>
            <span>CSS</span>
          </div>
        </div>

        <div className="project-card">
          <div className="project-icon">📅</div>
          <h3>Appointment Booking System</h3>
          <p>
            Smart appointment scheduling platform with real-time booking,
            user authentication, and responsive UI.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>Firebase</span>
            <span>JavaScript</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;