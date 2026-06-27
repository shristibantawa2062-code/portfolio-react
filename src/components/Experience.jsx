function Experience() {
  return (
    <section className="page" id="experience">

      <div className="sec-header-center">
        <span className="sec-eyebrow">Work History</span>
        <h2 className="sec-title">My <em>Experience</em></h2>
        <p className="sec-sub">My professional journey — turning academic knowledge into real-world impact.</p>
      </div>

      <div className="timeline">

        <div className="exp-item">
          <div className="exp-dot"></div>
          <div className="exp-card">

            <div className="exp-header">
              <div>
                <div className="exp-title">Software Developer Intern</div>
                <div className="exp-company">🏢 Need Technosoft Pvt. Ltd.</div>
              </div>
              <span className="exp-date">2026 – Present</span>
            </div>

            <p className="exp-desc">
              Working as a software developer intern, contributing to real-world
              web application development and collaborating with the development team.
            </p>

            <div className="exp-tags">
              <span className="exp-tag">Software Development</span>
              <span className="exp-tag">Team Collaboration</span>
              <span className="exp-tag">Production Code</span>
            </div>

          </div>
        </div>
        {/* Repeat .exp-item for more entries */}

      </div>
    </section>
  );
}

export default Experience;