function Contact() {
  return (
    <section className="page" id="contact">
      <div className="contact-wrap">

        {/* LEFT: Info */}
        <div className="contact-left">
          <span className="sec-eyebrow">Get In Touch</span>
          <h2 className="contact-tagline">Let's build something <em>great</em> together.</h2>
          <p className="contact-blurb">Have a project in mind or want to say hello? I'd love to hear from you!</p>

          <div className="contact-links">
            <a href="mailto:shristi@email.com" className="c-link">
              <div className="c-icon">✉️</div>
              <div>
                <div className="c-info-label">Email</div>
                <div className="c-info-val">shristi@email.com</div>
              </div>
            </a>
            <a href="https://github.com/shristirai" className="c-link" target="_blank">
              <div className="c-icon">🐙</div>
              <div>
                <div className="c-info-label">GitHub</div>
                <div className="c-info-val">github.com/shristirai</div>
              </div>
            </a>
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="contact-right">
          <div className="contact-form">
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input className="form-input" type="text" placeholder="Shristi Rai" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="shristibantawa.2062@gmail.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" placeholder="Tell me about your project…"></textarea>
            </div>
            <button className="form-submit">Send Message →</button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;