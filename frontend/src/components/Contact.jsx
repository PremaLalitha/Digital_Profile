import '../assets/styles/components.css'
import '../assets/styles/contact-recruiter.css'

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Contact Me</h2>
          <p>Looking for entry-level opportunities in software development</p>
        </div>

        <div className="contact-content">
          <div className="contact-grid contact-grid-recruiter">
            {/* Left side: contact info */}
            <div className="contact-info recruiter-left">
              <h3>Get In Touch</h3>

              <div className="contact-item contact-card-hover">
                <div className="contact-icon">
                  <i className="fas fa-envelope" aria-hidden="true"></i>
                </div>
                <div>
                  <h4>Email</h4>
                  <p>
                    <a className="contact-link" href="mailto:premalalitha08@gmail.com">
                      premalalitha08@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item contact-card-hover">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Thoothukudi, India</p>
                </div>
              </div>

              <div className="contact-social-section">
                <div className="contact-social-label">Connect with me on</div>

                <div className="contact-social-icons" role="list">
                  <a
                    className="contact-social-btn"
                    href="https://github.com/PremaLalitha"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    role="listitem"
                  >
                    <i className="fab fa-github" aria-hidden="true"></i>
                  </a>

                  <a
                    className="contact-social-btn"
                    href="https://www.linkedin.com/in/prema-lalitha-b-630a53289/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    role="listitem"
                  >
                    <i className="fab fa-linkedin" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Right side: illustration + message */}
            <div className="contact-illustration recruiter-right contact-card-hover">
              <h3 className="connect-heading">Let’s Connect!</h3>
              <p className="connect-text">
                Feel free to reach out via email for internships, collaborations, or software development opportunities.
              </p>

              <div className="connect-graphic" aria-hidden="true">
                <svg viewBox="0 0 520 420" xmlns="http://www.w3.org/2000/svg" className="connect-svg">
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#7c3aed" />
                      <stop offset="1" stopColor="#2563eb" />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0" stopColor="#60a5fa" stopOpacity="0.25" />
                      <stop offset="1" stopColor="#a78bfa" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>

                  {/* background blobs */}
                  <circle cx="120" cy="100" r="70" fill="url(#g2)" />
                  <circle cx="420" cy="110" r="90" fill="url(#g2)" />
                  <circle cx="340" cy="330" r="120" fill="url(#g2)" />

                  {/* envelope */}
                  <g transform="translate(90 90)">
                    <rect
                      x="0"
                      y="0"
                      width="340"
                      height="240"
                      rx="18"
                      fill="rgba(255,255,255,0.55)"
                      stroke="rgba(124,58,237,0.25)"
                    />
                    <path
                      d="M15 35 L170 145 L325 35"
                      fill="none"
                      stroke="url(#g1)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20 40 V200 H320 V40"
                      fill="none"
                      stroke="rgba(37,99,235,0.25)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* paper lines */}
                    <path
                      d="M70 95 H270"
                      stroke="rgba(124,58,237,0.35)"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M70 130 H240"
                      stroke="rgba(37,99,235,0.25)"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />

                    {/* small icon spark */}
                    <circle cx="295" cy="72" r="10" fill="#7c3aed" opacity="0.9" />
                    <path d="M315 60 L340 52" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
                    <path d="M325 78 L350 90" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
                  </g>

                  {/* floating nodes */}
                  <g opacity="0.9">
                    <circle cx="70" cy="310" r="6" fill="#7c3aed" />
                    <circle cx="110" cy="350" r="4" fill="#2563eb" />
                    <circle cx="440" cy="260" r="6" fill="#7c3aed" />
                    <circle cx="470" cy="320" r="4" fill="#2563eb" />
                  </g>
                </svg>
              </div>

              <a className="btn btn-outline contact-cta" href="mailto:premalalitha08@gmail.com">
                Email Me
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}


export default Contact

