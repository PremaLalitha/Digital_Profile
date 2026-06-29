import { useState, useEffect } from 'react'
import { achievements } from '../data/achievements'
import '../assets/styles/components.css'

const Achievements = () => {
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

    const section = document.getElementById('achievements')
    if (section) observer.observe(section)

    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Achievements</h2>
          <p>My accomplishments and recognitions</p>
        </div>
        
        <div className={`achievement-cards ${isVisible ? 'fade-in' : ''}`}>
          {achievements.map((achievement, index) => (
            <div 
              key={achievement.id} 
              className="achievement-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="achievement-header">
                <i className={achievement.icon}></i>
                <span className="badge">{achievement.badge}</span>
              </div>
              <div className="achievement-content">
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>

                {Boolean(achievement.certificateLink) &&
                  achievement.certificateLink !== '#' && (
                    <div className="achievement-actions">
                      <a
                        href={achievement.certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                        style={{ whiteSpace: 'nowrap' }}
                      >
                        <i className="fas fa-external-link-alt"></i> View Certificate
                      </a>
                    </div>
                  )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
