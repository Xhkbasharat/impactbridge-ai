
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { generateClient } from 'aws-amplify/data'
import {
  HeartHandshake,
  MapPin,
  Search,
  Plus,
  Users,
  HandHeart,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Laptop,
  Package,
  X,
  LoaderCircle,
  CheckCircle2,
} from 'lucide-react'
import type { Schema } from '../amplify/data/resource'
import type { CommunityRequest } from './types'
import { starterRequests } from './data'

const client = generateClient<Schema>()

const categories = [
  'Education',
  'Basic needs',
  'Digital inclusion',
  'Environment',
  'Healthcare',
  'Community support',
]

const categoryIcons: Record<string, typeof BookOpen> = {
  Education: BookOpen,
  'Basic needs': Package,
  'Digital inclusion': Laptop,
  Environment: Sparkles,
  Healthcare: HandHeart,
  'Community support': Users,
}

const initialForm = {
  title: '',
  description: '',
  category: 'Community support',
  location: '',
  skillsNeeded: '',
  contactName: '',
}

function App() {
  const [requests, setRequests] = useState<CommunityRequest[]>(starterRequests)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true

    async function loadRequests() {
      try {
        const result = await client.models.CommunityRequest.list()

        if (!active) return

        const remoteRequests = result.data.map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          category: item.category,
          location: item.location,
          skillsNeeded: item.skillsNeeded ?? '',
          contactName: item.contactName,
          status: item.status,
          createdAt: item.createdAt ?? new Date().toISOString(),
        }))

        setRequests(remoteRequests)
      } catch (error) {
        console.error('Could not load community requests:', error)
        if (active) {
          setNotice('Showing sample requests. Connect the Amplify backend to load live requests.')
        }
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
    const term = search.trim().toLowerCase()

    return requests.filter((request) => {
      const matchesSearch =
        !term ||
        request.title.toLowerCase().includes(term) ||
        request.description.toLowerCase().includes(term) ||
        request.location.toLowerCase().includes(term) ||
        request.category.toLowerCase().includes(term)

      const matchesCategory =
        selectedCategory === 'All' || request.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [requests, search, selectedCategory])

  const openCount = requests.filter((request) => request.status === 'Open').length

  function updateForm(
    field: keyof typeof initialForm,
    value: string,
  ) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setNotice('')

    try {
      const result = await client.models.CommunityRequest.create({
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        location: form.location.trim(),
        skillsNeeded: form.skillsNeeded.trim(),
        contactName: form.contactName.trim(),
        status: 'Open',
      })

      if (result.errors?.length) {
        throw new Error(result.errors.map((error) => error.message).join(', '))
      }

      if (!result.data) {
        throw new Error('The request could not be saved.')
      }

      const newRequest: CommunityRequest = {
        id: result.data.id,
        title: result.data.title,
        description: result.data.description,
        category: result.data.category,
        location: result.data.location,
        skillsNeeded: result.data.skillsNeeded ?? '',
        contactName: result.data.contactName,
        status: result.data.status,
        createdAt: result.data.createdAt ?? new Date().toISOString(),
      }

      setRequests((current) => [newRequest, ...current])
      setForm(initialForm)
      setShowForm(false)
      setNotice('Your community request has been published.')
    } catch (error) {
      console.error('Could not publish request:', error)
      setNotice(
        'Could not publish your request. Check that the Amplify backend is deployed and configured.',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="ImpactBridge AI home">
          <span className="brand-mark">
            <HeartHandshake size={24} />
          </span>
          <span>
            <strong>ImpactBridge</strong>
            <small>COMMUNITY, CONNECTED</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#discover">Discover</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <button
          className="button button-primary header-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={17} />
          Post a need
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} />
              SMALL ACTIONS. MEANINGFUL CHANGE.
            </div>

            <h1>
              Turn community
              <br />
              needs into <span>real impact.</span>
            </h1>

            <p className="hero-description">
              A bridge between people who need support and people who can
              make a difference. Discover local needs, share your skills,
              and build stronger communities together.
            </p>

            <div className="hero-actions">
              <a href="#discover" className="button button-primary">
                Explore community needs
                <ArrowUpRight size={17} />
              </a>
              <button
                className="button button-secondary"
                onClick={() => setShowForm(true)}
              >
                Share a community need
              </button>
            </div>

            <div className="hero-note">
              <span className="online-dot" />
              Built for people who want to make a difference
            </div>
          </div>

          <div className="hero-art" aria-label="Community impact illustration">
            <div className="art-circle art-circle-one" />
            <div className="art-circle art-circle-two" />
            <div className="art-card art-card-main">
              <div className="art-icon">
                <HandHeart size={34} />
              </div>
              <span className="art-kicker">COMMUNITY IMPACT</span>
              <strong>Every helping hand matters.</strong>
              <div className="art-people">
                <span>✦</span>
                <span>♥</span>
                <span>✳</span>
                <span>+</span>
              </div>
            </div>
            <div className="floating-note floating-note-top">
              <span className="floating-icon"><Users size={17} /></span>
              People helping people
            </div>
            <div className="floating-note floating-note-bottom">
              <CheckCircle2 size={18} />
              A little help goes a long way
            </div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Community overview">
          <div className="stat-item">
            <span className="stat-icon"><HandHeart size={21} /></span>
            <div>
              <strong>{requests.length}</strong>
              <span>Community requests</span>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-icon"><Users size={21} /></span>
            <div>
              <strong>{openCount}</strong>
              <span>Open opportunities</span>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-icon"><HeartHandshake size={21} /></span>
            <div>
              <strong>One goal</strong>
              <span>Stronger communities</span>
            </div>
          </div>
        </section>

        <section className="discover-section" id="discover">
          <div className="section-heading">
            <div>
              <div className="eyebrow">FIND YOUR WAY TO HELP</div>
              <h2>Community needs</h2>
              <p>
                Explore requests from communities and find where your time,
                knowledge, or resources can make a difference.
              </p>
            </div>
            <button
              className="button button-primary"
              onClick={() => setShowForm(true)}
            >
              <Plus size={17} />
              Post a need
            </button>
          </div>

          <div className="search-bar">
            <Search size={19} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by need, skill, category, or location..."
              aria-label="Search community requests"
            />
          </div>

          <div className="category-filters">
            {['All', ...categories].map((category) => (
              <button
                key={category}
                className={`category-chip ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {notice && (
            <div className="notice" role="status">
              {notice}
              <button
                aria-label="Dismiss message"
                onClick={() => setNotice('')}
              >
                <X size={16} />
              </button>
            </div>
          )}

          {loading ? (
            <div className="loading-state">
              <LoaderCircle className="spin" size={28} />
              <p>Loading community requests...</p>
            </div>
          ) : filteredRequests.length > 0 ? (
            <div className="request-grid">
              {filteredRequests.map((request) => {
                const CategoryIcon =
                  categoryIcons[request.category] ?? HandHeart

                return (
                  <article className="request-card" key={request.id}>
                    <div className="request-card-top">
                      <span className="request-category">
                        <CategoryIcon size={15} />
                        {request.category}
                      </span>
                      <span className={`status-pill ${
                        request.status === 'Open' ? 'status-open' : 'status-progress'
                      }`}>
                        {request.status}
                      </span>
                    </div>

                    <h3>{request.title}</h3>
                    <p className="request-description">
                      {request.description}
                    </p>

                    <div className="request-meta">
                      <span><MapPin size={15} />{request.location}</span>
                      {request.skillsNeeded && (
                        <span><Sparkles size={15} />{request.skillsNeeded}</span>
                      )}
                    </div>

                    <div className="request-card-footer">
                      <div className="request-contact">
                        <span className="contact-avatar">
                          {request.contactName.charAt(0).toUpperCase()}
                        </span>
                        <span>
                          <small>Posted by</small>
                          <strong>{request.contactName}</strong>
                        </span>
                      </div>
                      <span className="request-arrow" aria-hidden="true">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={30} />
              <h3>No matching requests found</h3>
              <p>Try another search or select a different category.</p>
              <button
                className="button button-secondary"
                onClick={() => {
                  setSearch('')
                  setSelectedCategory('All')
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <div className="eyebrow">HOW IMPACTBRIDGE WORKS</div>
          <h2>Three steps. One stronger community.</h2>
          <p className="how-intro">
            Making a difference should be simple. Start with a need, connect
            with people, and turn good intentions into action.
          </p>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon"><Search size={25} /></div>
              <h3>Discover a need</h3>
              <p>Explore community requests and find an opportunity that matters to you.</p>
            </article>
            <article className="step-card">
              <span className="step-number">02</span>
              <div className="step-icon"><HeartHandshake size={25} /></div>
              <h3>Connect and contribute</h3>
              <p>Bring your skills, time, ideas, or resources to support a real need.</p>
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon"><Sparkles size={25} /></div>
              <h3>Create an impact</h3>
              <p>Work together and help create positive change in your community.</p>
            </article>
          </div>
        </section>

        <section className="closing-banner">
          <div>
            <div className="eyebrow">YOUR COMMUNITY. YOUR IMPACT.</div>
            <h2>Have a need? Have a way to help?</h2>
            <p>Bring them together. Start with one small action today.</p>
          </div>
          <button
            className="button button-light"
            onClick={() => setShowForm(true)}
          >
            Share a community need
            <ArrowUpRight size={17} />
          </button>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#">
          <span className="brand-mark"><HeartHandshake size={21} /></span>
          <span>
            <strong>ImpactBridge</strong>
            <small>COMMUNITY, CONNECTED</small>
          </span>
        </a>
        <p>Connecting needs with people who care.</p>
        <span>Built for social good.</span>
      </footer>

      {showForm && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowForm(false)
          }}
        >
          <section
            className="request-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="modal-heading">
              <div>
                <div className="eyebrow">MAKE A DIFFERENCE</div>
                <h2 id="modal-title">Share a community need</h2>
                <p>Tell the community what support would make a difference.</p>
              </div>
              <button
                className="modal-close"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={submitRequest}>
              <label>
                Request title
                <input
                  required
                  maxLength={100}
                  value={form.title}
                  onChange={(event) => updateForm('title', event.target.value)}
                  placeholder="What support is needed?"
                />
              </label>

              <label>
                Description
                <textarea
                  required
                  rows={4}
                  maxLength={1000}
                  value={form.description}
                  onChange={(event) => updateForm('description', event.target.value)}
                  placeholder="Describe the need and how people can help..."
                />
              </label>

              <div className="form-row">
                <label>
                  Category
                  <select
                    value={form.category}
                    onChange={(event) => updateForm('category', event.target.value)}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Location
                  <input
                    required
                    value={form.location}
                    onChange={(event) => updateForm('location', event.target.value)}
                    placeholder="Town, district, or area"
                  />
                </label>
              </div>

              <label>
                Skills or resources needed
                <input
                  value={form.skillsNeeded}
                  onChange={(event) => updateForm('skillsNeeded', event.target.value)}
                  placeholder="e.g. Teaching, transport, supplies"
                />
              </label>

              <label>
                Contact name or organization
                <input
                  required
                  value={form.contactName}
                  onChange={(event) => updateForm('contactName', event.target.value)}
                  placeholder="Who is coordinating this request?"
                />
              </label>

              <button
                className="button button-primary submit-button"
                type="submit"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <LoaderCircle className="spin" size={18} />
                    Publishing...
                  </>
                ) : (
                  <>
                    Publish community request
                    <ArrowUpRight size={17} />
                  </>
                )}
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
