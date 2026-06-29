import '../assets/styles/components.css'
import CircularIcon from './CircularIcon'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-visual">
        <div className="bg-grid-overlay"></div>
        <div className="bg-gradient-orb"></div>
      </div>

      <div className="container">
        <div className="hero-split">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <br />
              <span className="gradient-text">Prema Lalitha B</span>
            </h1>
            <h2 className="hero-subtitle">Turning data into insights and ideas into solutions.</h2>
            <p className="hero-description">
              I am a Computer Science student interested in <strong>Business Intelligence</strong>. I enjoy working with data, understanding problems, and building simple projects while learning new technologies.
            </p>

            <div className="social-icons">

              <CircularIcon
                icon="fab fa-github"
                href="https://github.com/PremaLalitha"
                title="GitHub Profile"
              />
              <CircularIcon
                icon="fab fa-linkedin"
                href="https://www.linkedin.com/in/prema-lalitha-b-630a53289/"
                title="LinkedIn Profile"
              />
              <CircularIcon
  icon="fas fa-file-alt"
  href="https://drive.google.com/file/d/1Pvvn_KYOL2Fu8q1iW8BZxMOR0OB7inhV/view?usp=drive_link"
  title="View Resume"
/>

            </div>

            <div className="hero-cta">
              <a href="#projects" className="btn">Explore My Projects</a>
              <a href="#contact" className="btn btn-outline">Start a Conversation</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
