function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <span className="section-tag">About Me</span>

          <h2>
            Turning Ideas Into <span>Interactive Experiences</span>
          </h2>

          <p>
            I'm a passionate Frontend Developer who specializes in creating
            modern, responsive, and user-friendly web applications. I enjoy
            transforming creative ideas into beautiful digital experiences
            using React, JavaScript, HTML, CSS, and modern UI technologies.
          </p>

          <p>
            My focus is on writing clean code, building scalable applications,
            and delivering seamless user experiences with attractive designs
            and smooth animations.
          </p>

          <div className="about-stats">
            <div className="stat-card">
              <h3>2</h3>
              <span>Projects</span>
            </div>

            <div className="stat-card">
              <h3>5+</h3>
              <span>month Learning</span>
            </div>

            <div className="stat-card">
              <h3>100%</h3>
              <span>Passion</span>
            </div>
          </div>
        </div>

        <div className="about-image">
          <div className="glow"></div>
          <img
            src="https://images.unsplash.com/photo-1531297484001-80022131f5a1"
            alt="Developer"
          />
        </div>
      </div>
    </section>
  );
}

export default About;