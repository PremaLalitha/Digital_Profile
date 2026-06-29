import { useState, useEffect } from 'react'
import { education } from '../data/education'
import { skills } from '../data/skills'
import { certifications } from '../data/certifications'
import '../assets/styles/components.css'

const Education = () => {
  const [activeTab, setActiveTab] = useState('education')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 }
    )

    const section = document.getElementById('education')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Education & Skills</h2>
          <p>My academic background and technical proficiencies</p>
        </div>

        <div className="tab-buttons" style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginBottom: '40px'
        }}>
          <button
            className={activeTab === 'education' ? 'btn' : 'btn btn-outline'}
            onClick={() => setActiveTab('education')}
            style={{ padding: '12px 30px' }}
          >
            <i className="fas fa-graduation-cap"></i> Education
          </button>
          <button
            className={activeTab === 'skills' ? 'btn' : 'btn btn-outline'}
            onClick={() => setActiveTab('skills')}
            style={{ padding: '12px 30px' }}
          >
            <i className="fas fa-code"></i> Skills
          </button>
        </div>

        {activeTab === 'education' && (
          <div className={`education-cards ${isVisible ? 'fade-in' : ''}`}>
            <div className="education-card">
              <h3><i className="fas fa-university"></i> Academic Background</h3>
              {education.map((edu, index) => (
                <div key={index} className="education-item">
                  <h4>{edu.degree}</h4>
                  <p><i className="fas fa-building"></i> {edu.institution}</p>
                  <p><i className="fas fa-map-marker-alt"></i> {edu.location}</p>
                </div>
              ))}
            </div>

            <div className="education-card">
              <h3><i className="fas fa-certificate"></i> Certifications</h3>
              {certifications.map((cert) => (
                <div key={cert.id} className="education-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4>{cert.title}</h4>
                      <p>{cert.organization}</p>
                      {cert.status === 'Ongoing' && (
                        <span className="badge" style={{ fontSize: '0.7rem', marginTop: '5px', display: 'inline-block' }}>
                          Ongoing
                        </span>
                      )}
                    </div>
                    {Boolean(cert.link) && cert.link !== '#' && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                        style={{ marginLeft: '10px', whiteSpace: 'nowrap' }}
                      >
                        <i className="fas fa-external-link-alt"></i> View Certificate
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className={`skills-container ${isVisible ? 'fade-in' : ''}`}>
            <div className="education-card">
              <h3><i className="fas fa-laptop-code"></i> Technical Skills</h3>

              <div className="skill-category">
                <h4>Programming Languages</h4>
                <div className="skill-tags">
                  {skills.programming.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill-category">
                <h4>Web Development</h4>
                <div className="skill-tags">
                  {skills.web.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill-category">
                <h4>Data &amp; Machine Learning</h4>
                <div className="skill-tags">
                  {skills.dataml.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill-category">
                <h4>Tools &amp; Technologies</h4>
                <div className="skill-tags">
                  {skills.tools.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="education-card" style={{ marginTop: '30px' }}>
              <h3><i className="fas fa-bullseye"></i> Core Competencies</h3>
              <div className="skill-tags">
                {[
                  'Problem Solving',
                  'Teamwork',
                  'Adaptability',
                  'Communication',
                  'Quick Learner'
                ].map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Education
