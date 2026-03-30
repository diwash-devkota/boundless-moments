import { useMemo, useState } from 'react'
import { portfolioProjects } from '../data/data'

const filters = ['All', 'Wedding', 'Portrait', 'Landscape', 'Events']

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return portfolioProjects
    }
    return portfolioProjects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  return (
    <section className="section page-top-space">
      <div className="container">
        <div className="section-head page-heading">
          <h1>Portfolio</h1>
          <p>Selected commissions showcasing elegant visual storytelling across styles.</p>
        </div>

        <div className="filter-row">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="portfolio-card">
              <img src={project.image} alt={project.title} loading="lazy" />
              <div className="image-overlay slide-overlay">
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
