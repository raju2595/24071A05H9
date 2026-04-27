// Contact page for college website
function Contact() {
  return (
    <section className="page contact-page">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Reach out for admissions, campus tours, or academic support.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <h2>Campus Office</h2>
          <p>123 College Lane</p>
          <p>Citysville, State 45678</p>
          <p>Email: info@college.edu</p>
          <p>Phone: (123) 456-7890</p>
        </div>

        <form className="contact-form">
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea placeholder="How can we help?" rows="5" />
          </label>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
