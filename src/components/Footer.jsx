import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Boundless Moments</h3>
          <p>
            Luxury photography studio crafting timeless stories through cinematic portraits,
            destination weddings, and evocative landscape frames.
          </p>
        </div>

        <div>
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/experience">Experience</Link></li>
          </ul>
        </div>

        <div>
          <h3>Services</h3>
          <ul>
            <li>Wedding Photography</li>
            <li>Portrait Sessions</li>
            <li>Event Coverage</li>
            <li>Landscape Prints</li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul>
            <li>Thamel, Kathmandu</li>
            <li>+977 9812345678</li>
            <li>hello@boundlessmoments.com</li>
            <li>Mon - Sat: 9:00 AM - 6:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Copyright © {new Date().getFullYear()} Boundless Moments. All rights reserved.
        </p>
        <p>Photography Studio Assignment Project</p>
      </div>
    </footer>
  )
}

export default Footer
