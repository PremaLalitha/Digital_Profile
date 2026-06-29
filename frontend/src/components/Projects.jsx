import { useState, useEffect } from 'react'
import { projects } from '../data/project'
import '../assets/styles/components.css'

const Projects = () => {
  const [visibleProjects, setVisibleProjects] = useState([])

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisibleProjects(projects)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  const handleViewCode = (githubUrl) => {
    window.open(githubUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Projects</h2>
          <p>Academic and personal projects showcasing my skills</p>
        </div>

        <div className="project-cards">
          {visibleProjects.map((project, index) => (
            <div
              key={project.id}
              className="project-card fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="project-header">
                <i className={project.icon}></i>
              </div>
              <div className="project-content">
                {project.status && (
                  <span className="project-status">
                    <span className="status-dot"></span>
                    {project.status}
                  </span>
                )}
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.viewproject && project.viewproject !== "#" && (
                    <a
                      href={project.viewproject}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm"
                      aria-label={`View ${project.title} live project`}
                    >
                      <i className="fas fa-external-link-alt"></i>
                      View Project
                    </a>
                  )}
                  {project.github && project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      aria-label={`View ${project.title} code on GitHub`}
                    >
                      <i className="fab fa-github"></i>
                      View Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <a
            href="https://github.com/PremaLalitha"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ padding: '15px 40px' }}
          >
            <i className="fab fa-github"></i>
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects