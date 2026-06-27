function Projects() {
  return (
    <section className="page page-alt" id="projects">

      <div className="sec-header-center">
        <span className="sec-eyebrow">My Work</span>
        <h2 className="sec-title">Featured <em>Projects</em></h2>
        <p className="sec-sub">A selection of projects I've built — from full-stack web apps to tools.</p>
      </div>

      <div className="proj-grid">
        <div className="proj-card">
          <div className="proj-top">
            <div className="proj-num">01</div>
            <div className="proj-arrow">↗</div>
          </div>
          <div className="proj-body">
            <h3 className="proj-title">Shoe Management System</h3>
            <p className="proj-desc">A full-stack web app to manage student records, attendance, and grades.</p>
            <div className="proj-tags">
              <span className="proj-tag">MySQL</span>
              <span className="proj-tag">JavaScript</span>
            </div>
          </div>
        </div>
        {/* Add more .proj-card for 02, 03 */}
      </div>

    </section>
  );
}

export default Projects;