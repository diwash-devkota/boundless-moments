import { useMemo, useState } from 'react'
import { adminMessages, galleryImages, portfolioProjects } from '../data/data'

const tabs = ['Messages', 'Portfolio', 'Gallery']
const SESSION_KEY = 'boundless_admin_auth'
const ADMIN_USERNAME = import.meta.env.VITE_ADMIN_USERNAME || 'admin'
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123'

function Admin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isAuthed, setIsAuthed] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }
    return window.sessionStorage.getItem(SESSION_KEY) === 'true'
  })
  const [activeTab, setActiveTab] = useState('Messages')

  const stats = useMemo(
    () => [
      { label: 'Total Projects', value: portfolioProjects.length },
      { label: 'Total Messages', value: adminMessages.length },
      { label: 'Bookings', value: 2 },
      { label: 'Gallery Images', value: galleryImages.length },
    ],
    [],
  )

  const onLogin = (event) => {
    event.preventDefault()
    if (username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsAuthed(true)
      setError('')
      window.sessionStorage.setItem(SESSION_KEY, 'true')
      return
    }
    setError('Invalid username or password. Please try again.')
  }

  const onLogout = () => {
    setIsAuthed(false)
    setUsername('')
    setPassword('')
    setError('')
    setActiveTab('Messages')
    window.sessionStorage.removeItem(SESSION_KEY)
  }

  if (!isAuthed) {
    return (
      <section className="admin-wrap admin-login-wrap">
        <form className="admin-card" onSubmit={onLogin}>
          <h1>Admin Panel</h1>
          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          <p className="admin-hint">
            Use your admin username and password to sign in.
          </p>
          {error && <p className="error-msg">{error}</p>}
          <button type="submit" className="btn btn-primary">Login</button>
        </form>
      </section>
    )
  }

  return (
    <section className="admin-wrap page-top-space">
      <div className="container">
        <div className="admin-topbar">
          <h2>Boundless Admin</h2>
          <button type="button" className="btn btn-outline" onClick={onLogout}>Logout</button>
        </div>

        <div className="admin-stats">
          {stats.map((stat) => (
            <article key={stat.label} className="admin-stat-card">
              <p>{stat.label}</p>
              <h3>{stat.value}</h3>
            </article>
          ))}
        </div>

        <div className="tab-row">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Messages' && (
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {adminMessages.map((message) => (
                  <tr key={message.id}>
                    <td data-label="Name">{message.name}</td>
                    <td data-label="Email">{message.email}</td>
                    <td data-label="Subject">{message.subject}</td>
                    <td data-label="Date">{message.date}</td>
                    <td data-label="Status">
                      <span className={`status-badge ${message.status.toLowerCase()}`}>
                        {message.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Portfolio' && (
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Year</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {portfolioProjects.map((project) => (
                  <tr key={project.id}>
                    <td data-label="Title">{project.title}</td>
                    <td data-label="Category">{project.category}</td>
                    <td data-label="Year">{project.year}</td>
                    <td data-label="Action"><button type="button" className="table-btn">Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Gallery' && (
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tag</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {galleryImages.map((image) => (
                  <tr key={image.id}>
                    <td data-label="ID">{image.id}</td>
                    <td data-label="Tag">{image.tag}</td>
                    <td data-label="Action"><button type="button" className="table-btn danger">Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default Admin
