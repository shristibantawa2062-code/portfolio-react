import photo from '../assets/photo.jpeg';

function About() {
  return (
    <section className="page" id="about">

      <div className="about-grid">

        {/* LEFT: Image/Avatar */}
        <div className="about-img-side">
          <div className="about-frame">SR
            <img
              src={photo}
              alt="Shristi Rai"
              className="about-photo"
            />
          </div>
        </div>

        {/* RIGHT: Text content */}
        <div className="about-content">

          <span className="sec-eyebrow">About Me</span>

          <h2 className="sec-title">Who <em>I Am</em></h2>

          <p className="about-intro">
            Software Development Intern passionate about building clean,
            responsive, and user-focused applications. Currently pursuing a
            <strong>BSc (Hons) Computer Science</strong> at Itahari International College, Nepal.
          </p>
          <p className="about-intro">
            Beyond coding, I enjoy exploring new technologies and solving
            real-world problems through software.
          </p>

          <div className="about-chips">
            <span className="chip">🎓 Itahari Int'l College</span>
            <span className="chip">💼 Need Technosoft</span>
            <span className="chip">📍 Itahari, Nepal</span>
          </div>

          <div className="about-info-grid">
            <div className="info-item">
              <div className="info-icon">🎓</div>
              <div>
                <div className="info-label">Degree</div>
                <div className="info-val">Bachelor's IT</div>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">💻</div>
              <div>
                <div className="info-label">Role</div>
                <div className="info-val">Dev Intern</div>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">🌐</div>
              <div>
                <div className="info-label">Focus</div>
                <div className="info-val">Software Development</div>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div>
                <div className="info-label">Location</div>
                <div className="info-val">Itahari, Nepal</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;