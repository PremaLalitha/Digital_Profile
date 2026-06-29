import '../assets/styles/components.css'

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container" style={{ padding: '0 40px' }}>
        <div className="section-title">
          <h2>About Me</h2>
          <p>A glimpse into my professional journey and aspirations</p>
        </div>

        <div className="about-content">
          <div className="about-text-container" style={{ maxWidth: '100%' }}>
            <p>
              I am an aspiring Computer Science and Engineering student with a strong interest in Business Analysis. As a fresher, I enjoy understanding real-world problems, analyzing data, and building small projects that provide practical and efficient solutions.
            </p>
            <p>
              I am a quick learner, self-motivated, and eager to improve my technical and analytical skills. I am currently exploring tools and technologies related to data analysis, software development. My goal is to gain hands-on experience and grow into a skilled professional in the tech industry.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About