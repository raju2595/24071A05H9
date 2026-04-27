function Faculty() {
  return (
    <section className="page faculty-page">
      <div className="page-header">
        <h1>Our Faculty</h1>
        <p>
          Meet our core faculty team of 16 experienced educators across engineering, management, and science disciplines.
        </p>
      </div>

      <div className="faculty-summary">
        <p>
          Our faculty bring together 180+ years of combined teaching and industry experience across 6 academic branches.
        </p>
      </div>

      <div className="faculty-grid">
        <div className="faculty-card">
          <h2>Dr. Priya Sharma</h2>
          <p className="faculty-role">Branch: Computer Science</p>
          <p>Experience: 15 years</p>
          <p>
            Specializes in machine learning, AI research, and student-led innovation projects.
          </p>
        </div>

        <div className="faculty-card">
          <h2>Prof. Rahul Menon</h2>
          <p className="faculty-role">Branch: Electrical Engineering</p>
          <p>Experience: 12 years</p>
          <p>
            Focused on power systems, embedded design, and hands-on lab learning.
          </p>
        </div>

        <div className="faculty-card">
          <h2>Dr. Aisha Verma</h2>
          <p className="faculty-role">Branch: Mechanical Engineering</p>
          <p>Experience: 14 years</p>
          <p>
            Researches robotics and thermal systems while mentoring practical engineering teams.
          </p>
        </div>

        <div className="faculty-card">
          <h2>Dr. Michael Lee</h2>
          <p className="faculty-role">Branch: Management</p>
          <p>Experience: 18 years</p>
          <p>
            Teaches leadership, strategy, and business analytics with industry engagement.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Faculty;