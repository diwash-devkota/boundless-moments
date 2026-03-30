import { Link } from 'react-router-dom'
import { featuredWork } from '../data/data'

const stats = [
  { value: '500+', label: 'Projects' },
  { value: '7', label: 'Years Experience' },
  { value: '50K+', label: 'Photos Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
]

function Home() {
  const scrollToFeatured = () => {
    const section = document.getElementById('featured-work')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <p className="eyebrow">Professional Photography Studio</p>
          <h1>Every Frame Tells a Story</h1>
          <p className="hero-subtext">
            We capture refined, emotional imagery for modern couples, personal brands,
            and unforgettable events with a luxurious editorial style.
          </p>

          <div className="hero-actions">
            <Link to="/portfolio" className="btn btn-primary">View Our Work</Link>
            <Link to="/contact" className="btn btn-outline">Book a Session</Link>
          </div>
        </div>

        <button className="scroll-indicator" onClick={scrollToFeatured} aria-label="Scroll down">
          <span />
        </button>
      </section>

      <section className="section" id="featured-work">
        <div className="container">
          <div className="section-head">
            <h2>Featured Work</h2>
            <p>A curated look at signature moments from our recent projects.</p>
          </div>

          <div className="featured-grid">
            {featuredWork.map((item, index) => (
              <article
                key={item.id}
                className={`featured-card ${index === 0 ? 'featured-tall' : ''}`}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="image-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">About The Studio</p>
            <h2>Refined Storytelling Through Light And Emotion</h2>
            <p>
              Boundless Moments is a Kathmandu-based studio dedicated to visual storytelling
              with cinematic warmth and timeless detail. Every session is designed to feel
              effortless while preserving the authenticity of your most meaningful moments.
            </p>
            <p>
              From intimate portraits to expansive destination weddings, we direct each frame
              with purpose, elegance, and an artist's eye for atmosphere.
            </p>
          </div>

          <div className="about-image-wrap">
            <img
              src="https://picsum.photos/seed/studio-about/1000/1200"
              alt="Photographer working in studio"
              loading="lazy"
            />
            <div className="award-badge">
              <strong>6 Awards Won</strong>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
