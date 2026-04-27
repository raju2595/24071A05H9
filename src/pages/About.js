// About page for college website
function About() {
  return (
    <section className="page about-page">
      <div className="page-header">
        <h1>About Our College</h1>
        <p>
          Our college is dedicated to nurturing talent, fostering innovation, and preparing students to lead with confidence.
        </p>
      </div>

      <div className="info-grid">
        <div className="info-card">
          <h2>Our Mission</h2>
          <p>
            To deliver quality education, practical training, and meaningful campus experiences that help students flourish.
          </p>
        </div>
        <div className="info-card">
          <h2>Our Vision</h2>
          <p>
            To be recognized as a leading institution for academic excellence, research, and community engagement.
          </p>
        </div>
        <div className="info-card">
          <h2>Our Values</h2>
          <p>
            Integrity, innovation, inclusivity, and lifelong learning guide everything we do.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
