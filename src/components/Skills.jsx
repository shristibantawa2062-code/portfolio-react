function Skills() {
  return (
    <section className="page" id="skills">

      <div className="sec-header-center">
        <span className="sec-eyebrow">Tech Stack</span>
        <h2 className="sec-title">My <em>Skills</em></h2>
        <p className="sec-sub">I specialize in web development using modern tools and technologies.</p>
      </div>

      <div className="skills-wrap">

        <div className="tech-grid">
          <div className="tech-card"><div className="tech-emoji">🌐</div><div className="tech-name">HTML</div></div>
          <div className="tech-card"><div className="tech-emoji">🎨</div><div className="tech-name">CSS</div></div>
          <div className="tech-card"><div className="tech-emoji">⚡</div><div className="tech-name">JavaScript</div></div>
          <div className="tech-card"><div className="tech-emoji">⚛️</div><div className="tech-name">React</div></div>
          <div className="tech-card"><div className="tech-emoji">🐍</div><div className="tech-name">Python</div></div>
          <div className="tech-card"><div className="tech-emoji">☕</div><div className="tech-name">Java</div></div>
          <div className="tech-card"><div className="tech-emoji">🗄️</div><div className="tech-name">MySQL</div></div>
          <div className="tech-card"><div className="tech-emoji">🌿</div><div className="tech-name">MongoDB</div></div>
          <div className="tech-card"><div className="tech-emoji">🐱</div><div className="tech-name">Git</div></div>
        </div>

        <div className="do-grid">
          <div className="do-card">
            <div className="do-icon">🖥️</div>
            <div className="do-title">Frontend Development</div>
            <div className="do-desc">Building modern, responsive UIs using HTML, CSS, JavaScript, and React.</div>
          </div>
          <div className="do-card">
            <div className="do-icon">⚙️</div>
            <div className="do-title">Backend Development</div>
            <div className="do-desc">Developing server-side logic using Python, PHP, Node.js, and RESTful APIs.</div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;