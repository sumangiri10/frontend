import "../../about-us.css";

function AboutUsPage() {
  return (
    <div className="about-container">
      <section className="about-header">
        <h1 style={{ fontSize: "3rem", fontWeight: 700 }}>About Us</h1>
      </section>
      <section className="about-content">
        <div className="text-section">
          <p className="intro">
            Welcome to our Quiz Website! This platform is designed to engage
            users with an interactive quiz experience. Admins can create and
            manage questions, while users participate in quizzes to test their
            knowledge and skills.
          </p>
        </div>
        <div className="image-section">
          <img src="../../image.png" alt="Suman Giri" className="about-image" />
        </div>
      </section>
      <section className="tech-section">
        <p className="developer-info">
          Developed by Suman Giri with a robust tech stack:
        </p>
        <ul className="tech-stack">
          <li>MongoDB for a scalable database</li>
          <li>React for a dynamic frontend</li>
          <li>JavaScript and TypeScript for versatile development</li>
        </ul>
      </section>
      <section className="mission-section">
        <p className="mission">
          We strive to deliver an enjoyable and educational experience. Thank
          you for joining our community!
        </p>
      </section>
    </div>
  );
}

export default AboutUsPage;
