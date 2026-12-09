
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { generateClient } from 'aws-amplify/data'
import type { CommunityRequest } from './types'
import { starterRequests } from './data'

const client = generateClient<any>()

const categories = [
  'All',
  'Education',
  'Basic needs',
  'Digital inclusion',
  'Environment',
  'Healthcare',
  'Community',
]

const emptyForm = {
  title: '',
  description: '',
  category: 'Community',
  location: '',
  skillsNeeded: '',
  contactName: '',
  status: 'Open',
}

function App() {
  const [requests, setRequests] = useState<CommunityRequest[]>(starterRequests)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let active = true

    async function loadRequests() {
      try {
        const result = await client.models.CommunityRequest.list()

        if (active && result.data?.length) {
          setRequests(result.data as CommunityRequest[])
        }
      } catch (error) {
        console.info('Using sample requests until the backend is connected.', error)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadRequests()

    return () => {
      active = false
    }
  }, [])

  const filteredRequests = useMemo(() => {
    const query = search.toLowerCase().trim()

    return requests.filter((request) => {
      const matchesCategory =
        activeCategory === 'All' || request.category === activeCategory

      const searchableText = [
        request.title,
        request.description,
        request.location,
        request.skillsNeeded,
        request.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return matchesCategory && searchableText.includes(query)
    })
  }, [requests, search, activeCategory])

  const openCount = requests.filter((request) => request.status === 'Open').length

  function updateForm(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setNotice('')

    const newRequest: CommunityRequest = {
      id: `local-${Date.now()}`,
      ...form,
      createdAt: new Date().toISOString(),
    }

    try {
      const result = await client.models.CommunityRequest.create({
        title: form.title,
        description: form.description,
        category: form.category,
        location: form.location,
        skillsNeeded: form.skillsNeeded,
        contactName: form.contactName,
        status: 'Open',
      })

      if (result.data) {
        setRequests((current) => [result.data as CommunityRequest, ...current])
        setNotice('Your community request has been published.')
      } else {
        throw new Error('The request could not be saved.')
      }
    } catch (error) {
      console.info('Backend unavailable; adding request to this demo session.', error)
      setRequests((current) => [newRequest, ...current])
      setNotice(
        'Request added to this demo session. Connect your Amplify backend to save it permanently.',
      )
    } finally {
      setForm(emptyForm)
      setShowForm(false)
      setSubmitting(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-mark">✦</span>
          <span>ImpactBridge<span className="brand-ai"> AI</span></span>
        </a>

        <nav className="nav-links">
          <a href="#discover">Discover</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <button className="button button-small" onClick={() => setShowForm(true)}>
          + Post a need
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              COMMUNITY POWERED. IMPACT DRIVEN.
            </div>

            <h1>
              Small acts.
              <br />
              <span>Big change.</span>
            </h1>

            <p className="hero-description">
              Every community has needs. Every person has something to give.
              Bring them together and turn good intentions into meaningful action.
            </p>

            <div className="hero-actions">
              <a className="button" href="#discover">
                Explore community needs <span>→</span>
              </a>
              <button
                className="button button-outline"
                onClick={() => setShowForm(true)}
              >
                Share a need
              </button>
            </div>

            <div className="hero-note">
              <span>✳</span> Real people. Shared resources. Stronger communities.
            </div>
          </div>

          <div className="hero-art" aria-label="Community impact illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="impact-circle">
              <span className="impact-symbol">✦</span>
              <strong>Better</strong>
              <strong>together.</strong>
            </div>
            <div className="floating-card floating-card-one">
              <span className="float-icon">♡</span>
              <span><strong>Give support</strong><small>Share what you can</small></span>
            </div>
            <div className="floating-card floating-card-two">
              <span className="float-icon">✳</span>
              <span><strong>Create impact</strong><small>One action at a time</small></span>
            </div>
            <div className="hero-spark spark-one">✦</div>
            <div className="hero-spark spark-two">✧</div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Community overview">
          <div className="stat">
            <strong>{requests.length}</strong>
            <span>Community requests</span>
          </div>
          <div className="stat">
            <strong>{openCount}</strong>
            <span>Open opportunities</span>
          </div>
          <div className="stat">
            <strong>{categories.length - 1}</strong>
            <span>Impact categories</span>
          </div>
          <div className="stat stat-message">
            <strong>One community</strong>
            <span>Many ways to make a difference</span>
          </div>
        </section>

        <section className="discover-section" id="discover">
          <div className="section-heading">
            <div>
              <div className="eyebrow">FIND YOUR WAY TO HELP</div>
              <h2>Needs worth showing up for.</h2>
              <p>Explore local requests and find where your time, skills, or resources can help.</p>
            </div>
            <button className="button" onClick={() => setShowForm(true)}>
              + Add a community need
            </button>
          </div>

          {notice && (
            <div className="notice" role="status">
              <span>✓</span> {notice}
              <button onClick={() => setNotice('')} aria-label="Dismiss message">×</button>
            </div>
          )}

          <div className="search-bar">
            <span className="search-icon">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by need, skill, or location..."
              aria-label="Search community requests"
            />
          </div>

          <div className="category-list" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-chip ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {loading && <p className="loading-message">Checking for community requests...</p>}

          <div className="request-grid">
            {filteredRequests.map((request) => (
              <article className="request-card" key={request.id}>
                <div className="request-card-top">
                  <span className="request-category">{request.category}</span>
                  <span className={`status-pill ${request.status === 'Open' ? 'status-open' : 'status-progress'}`}>
                    {request.status}
                  </span>
                </div>

                <h3>{request.title}</h3>
                <p className="request-description">{request.description}</p>

                <div className="request-detail">
                  <span>⌖</span> {request.location}
                </div>
                <div className="request-detail">
                  <span>✳</span> {request.skillsNeeded || 'Community support'}
                </div>

                <div className="request-footer">
                  <span>Posted by {request.contactName}</span>
                  <button
                    className="text-button"
                    onClick={() =>
                      setNotice(
                        `To respond to "${request.title}", contact ${request.contactName} through your community's agreed contact channel.`,
                      )
                    }
                  >
                    I can help <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {!loading && filteredRequests.length === 0 && (
            <div className="empty-state">
              <span>✧</span>
              <h3>No matching requests yet</h3>
              <p>Try another search or category, or share a need with the community.</p>
              <button className="button" onClick={() => setShowForm(true)}>
                Post a community need
              </button>
            </div>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <div className="eyebrow">FROM NEED TO ACTION</div>
          <h2>Good things happen when we connect.</h2>
          <div className="how-grid">
            <article className="how-card">
              <span className="how-number">01</span>
              <div className="how-icon">♡</div>
              <h3>Share a need</h3>
              <p>Communities describe the challenges, skills, or resources they need.</p>
            </article>
            <article className="how-card">
              <span className="how-number">02</span>
              <div className="how-icon">✧</div>
              <h3>Find a connection</h3>
              <p>People discover opportunities that match their interests and abilities.</p>
            </article>
            <article className="how-card">
              <span className="how-number">03</span>
              <div className="how-icon">✦</div>
              <h3>Make an impact</h3>
              <p>Small contributions come together to create stronger communities.</p>
            </article>
          </div>
        </section>

        <section className="closing-cta">
          <div>
            <div className="eyebrow">YOUR COMMUNITY NEEDS YOU</div>
            <h2>Have something to give?<br />Start with one action.</h2>
            <p>Share a need, offer your skills, and help build a community where support travels further.</p>
          </div>
          <button className="button button-light" onClick={() => setShowForm(true)}>
            Share a community need →
          </button>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#">
          <span className="brand-mark">✦</span>
          <span>ImpactBridge<span className="brand-ai"> AI</span></span>
        </a>
        <span>Connecting people. Creating possibilities.</span>
        <span>Built for social good.</span>
      </footer>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <section
            className="request-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="form-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <div className="eyebrow">GROW THE IMPACT</div>
                <h2 id="form-title">Share a community need</h2>
                <p>Describe what your community needs. Someone may be able to help.</p>
              </div>
              <button
                className="modal-close"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="request-form">
              <label>
                Request title
                <input
                  name="title"
                  value={form.title}
                  onChange={updateForm}
                  placeholder="What does your community need?"
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={form.description}
                  onChange={updateForm}
                  placeholder="Share a few details about the need..."
                  rows={4}
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  Category
                  <select name="category" value={form.category} onChange={updateForm}>
                    {categories.filter((item) => item !== 'All').map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Location
                  <input
                    name="location"
                    value={form.location}
                    onChange={updateForm}
                    placeholder="Town, city, or area"
                    required
                  />
                </label>
              </div>

              <label>
                Skills or resources needed
                <input
                  name="skillsNeeded"
                  value={form.skillsNeeded}
                  onChange={updateForm}
                  placeholder="e.g. Teaching, transport, supplies"
                />
              </label>

              <label>
                Contact person or group
                <input
                  name="contactName"
                  value={form.contactName}
                  onChange={updateForm}
                  placeholder="Name of the organizer or group"
                  required
                />
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="button" disabled={submitting}>
                  {submitting ? 'Publishing...' : 'Publish request →'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
