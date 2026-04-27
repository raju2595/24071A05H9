// Home page for college website
function Home() {
  return (
    <section className="page home-page">
      <div className="page-header">
        <h1>Welcome to Our College</h1>
        <p>
          Discover a vibrant campus, strong academic programs, and a supportive community committed to student success.
        </p>
      </div>

      <div className="home-hero">
        <div>
          <h2>Academic Excellence</h2>
          <p>
            We offer programs that blend theory with real-world experience to prepare graduates for today’s fast-changing job market.
          </p>
        </div>

        <div className="features">
          <div className="feature-card">
            <h3>Modern Facilities</h3>
            <p>State-of-the-art labs, libraries, and collaborative spaces for every student.</p>
          </div>
          <div className="feature-card">
            <h3>Expert Faculty</h3>
            <p>Learn from experienced professors who bring industry insight into the classroom.</p>
          </div>
          <div className="feature-card">
            <h3>Career Support</h3>
            <p>Career services and internships help connect students with employers.</p>
          </div>
        </div>

        <div className="info-grid">
          <div className="feature-card">
            <h3>Campus Life</h3>
            <p>Enjoy student clubs, cultural events, athletics, and a friendly campus community.</p>
          </div>
          <div className="feature-card">
            <h3>Student Success</h3>
            <p>Graduates leave ready with leadership experience, research projects, and industry-ready skills.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
