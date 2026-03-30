import { useEffect, useState } from 'react'
import { awards, equipmentList, skills, timelineEntries } from '../data/data'

function Experience() {
  const [animateBars, setAnimateBars] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimateBars(true), 120)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="section page-top-space">
      <div className="container">
        <div className="section-head page-heading">
          <h1>Experience & Skills</h1>
          <p>Decade-shaped expertise built across editorial portraits, landscapes, and events.</p>
        </div>

        <div className="experience-grid">
          <div>
            <h2>Career Timeline</h2>
            <div className="timeline">
              {timelineEntries.map((item) => (
                <article key={item.period} className="timeline-item">
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.title}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2>Core Skills</h2>
            <div className="skills-wrap">
              {skills.map((skill) => (
                <div key={skill.name} className="skill-row">
                  <div className="skill-meta">
                    <span>{skill.name}</span>
                    <span>{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar">
                    <span
                      style={{ width: animateBars ? `${skill.percentage}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="equipment-box">
              <h3>Equipment</h3>
              <ul>
                {equipmentList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="awards-grid">
          {awards.map((award) => (
            <article key={award.title} className="award-card">
              <span>{award.icon}</span>
              <h3>{award.title}</h3>
              <p>{award.org}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
