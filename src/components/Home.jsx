import photo from '../assets/photo.jpeg';

function Home() {
  return (
    <section id="home">

      <div className="home-bg"></div>
      <div className="home-noise"></div>
      <div className="home-deco home-deco-1"></div>
      <div className="home-deco home-deco-2"></div>

      <div className="home-inner">

        <div className="home-text">

          <div className="home-badge">Available for opportunities</div>

          <p className="home-sub">Hi there, I'm</p>

          <h1 className="home-name">Shristi<br /><em>Rai</em></h1>

          <p className="home-role">Aspiring Software Development Intern</p>

          <p className="home-desc">
            Software Development Intern passionate about building clean,
            responsive, and user-focused applications
            Currently pursuing a
            <strong>BSc (Hons) Computer Science</strong> at Itahari International
            College, Nepal, while gaining hands-on industry experience and
            continuously expanding technical expertise through real-world projects
            and modern development practices.
          </p>

          <div className="home-btns">
            <a href="#projects" className="btn-primary">View My Projects</a>
            <a href="#contact" className="btn-outline">Let's Connect</a>
          </div>

        </div>

        <div className="home-visual">
          <div className="avatar-frame">
            <img
              src={photo}
              alt="Shristi Rai"
              className="avatar-photo"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;