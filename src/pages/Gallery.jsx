import { useMemo, useState } from 'react'
import { galleryImages } from '../data/data'

const filters = ['All', 'Portrait', 'Wedding', 'Landscape', 'Events']

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredImages = useMemo(() => {
    if (activeFilter === 'All') {
      return galleryImages
    }
    return galleryImages.filter((image) => image.tag === activeFilter)
  }, [activeFilter])

  return (
    <section className="section page-top-space">
      <div className="container">
        <div className="section-head page-heading">
          <h1>Gallery</h1>
          <p>An atmospheric collection of portraits, vows, wild landscapes, and celebrations.</p>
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

        <div className="masonry-grid">
          {filteredImages.map((image) => (
            <article key={image.id} className="masonry-item">
              <span className="tag-badge">{image.tag}</span>
              <img src={image.image} alt={`${image.tag} gallery item ${image.id}`} loading="lazy" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
