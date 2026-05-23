import { useState } from 'react'
import './App.css'

const navItems = [
  { id: 'landing', label: 'Landing' },
  { id: 'login', label: 'Login/Register' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'profile', label: 'Business Profile' },
  { id: 'network', label: 'Network Directory' },
  { id: 'meetings', label: 'Meeting Scheduler' },
  { id: 'referrals', label: 'Referrals' },
  { id: 'messages', label: 'Messaging' },
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'admin', label: 'Admin Panel' },
]

const stats = [
  { label: 'Connections', value: '248' },
  { label: 'Meetings', value: '12' },
  { label: 'Referrals', value: '34' },
  { label: 'Growth Score', value: '82' },
]

const businesses = [
  { name: 'Apex Logistics', tag: 'Global Shipping', location: 'Dubai' },
  { name: 'Nimbus Tech', tag: 'B2B SaaS', location: 'Singapore' },
  { name: 'Aurora Capital', tag: 'Private Equity', location: 'London' },
]

const referrals = [
  {
    company: 'XYZ Solutions',
    need: 'Software Development Partner',
    budget: '$10,000',
  },
  {
    company: 'BlueWave Foods',
    need: 'Distribution Partner',
    budget: '$25,000',
  },
]

const chats = ['ABC Corp', 'XYZ Industries', 'Global Traders']

const opportunities = [
  {
    title: 'Need Logistics Partner in Chennai',
    author: 'ABC Pvt Ltd',
  },
  {
    title: 'Looking for Digital Marketing Agency',
    author: 'Vertex Media',
  },
]

function App() {
  const [active, setActive] = useState('landing')

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">
          <span className="logo-mark">BI</span>
          <div>
            <p className="logo-title">BI-Nexus</p>
            <p className="logo-subtitle">Connecting Businesses Globally</p>
          </div>
        </div>
        <nav className="top-actions">
          <button className="button ghost">Book Demo</button>
          <button className="button primary">Join Community</button>
        </nav>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <p className="sidebar-title">Navigation</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${active === item.id ? 'active' : ''}`}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </button>
          ))}
          <div className="sidebar-card">
            <p className="chip">AI Matchmaking</p>
            <p className="sidebar-card-title">Smart Recommendations</p>
            <p className="muted">Get high-intent partners curated weekly.</p>
          </div>
        </aside>

        <main className="content">
          {active === 'landing' && (
            <section className="screen fade-in">
              <div className="hero">
                <div>
                  <p className="eyebrow">BI-Nexus Platform</p>
                  <h1>Grow globally through trusted business networking.</h1>
                  <p className="subhead">
                    A modern B2B collaboration hub where businesses connect,
                    schedule meetings, and unlock referral growth.
                  </p>
                  <div className="cta-row">
                    <button className="button primary">Join Community</button>
                    <button className="button ghost">Book Demo</button>
                  </div>
                  <div className="trust-row">
                    <span>Global Networking</span>
                    <span>Weekly Meetings</span>
                    <span>Referral Growth</span>
                    <span>Verified Partners</span>
                  </div>
                </div>
                <div className="hero-card">
                  <p className="card-title">Live Connection Map</p>
                  <div className="map">
                    <div className="pulse"></div>
                    <div className="pulse two"></div>
                    <div className="pulse three"></div>
                  </div>
                  <p className="muted">142 active business routes today</p>
                </div>
              </div>

              <div className="section">
                <div className="section-title">
                  <h2>Trusted Business Community</h2>
                  <p className="muted">
                    Connect with verified companies across industries.
                  </p>
                </div>
                <div className="feature-grid">
                  {[
                    'Curated networking circles',
                    'Weekly referral opportunities',
                    'AI-powered partnership fit',
                    'Global collaboration marketplace',
                  ].map((item) => (
                    <div className="feature-card" key={item}>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section">
                <div className="section-title">
                  <h2>Featured Businesses</h2>
                  <p className="muted">High-growth firms from 18 countries.</p>
                </div>
                <div className="card-row">
                  {businesses.map((biz) => (
                    <div className="business-card" key={biz.name}>
                      <div className="avatar"></div>
                      <div>
                        <p className="card-title">{biz.name}</p>
                        <p className="muted">
                          {biz.tag} · {biz.location}
                        </p>
                      </div>
                      <button className="button tiny">Connect</button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section how">
                <h2>How It Works</h2>
                <div className="steps">
                  {['Join', 'Connect', 'Collaborate', 'Grow'].map((step, i) => (
                    <div className="step" key={step}>
                      <span className="step-index">0{i + 1}</span>
                      <p className="card-title">{step}</p>
                      <p className="muted">
                        Build your presence and unlock new partnership
                        pipelines.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {active === 'login' && (
            <section className="screen fade-in">
              <div className="auth">
                <div>
                  <h2>Welcome to BI-Nexus</h2>
                  <p className="muted">
                    Create a business profile or sign in to continue.
                  </p>
                  <div className="stat-strip">
                    <div>
                      <p className="card-title">1,200+</p>
                      <p className="muted">Verified companies</p>
                    </div>
                    <div>
                      <p className="card-title">$4.6M</p>
                      <p className="muted">Referrals shared</p>
                    </div>
                  </div>
                </div>
                <div className="auth-card">
                  <label>
                    Business Email
                    <input type="email" placeholder="name@company.com" />
                  </label>
                  <label>
                    Password
                    <input type="password" placeholder="••••••••" />
                  </label>
                  <button className="button primary full">Sign In</button>
                  <button className="button ghost full">Register</button>
                </div>
              </div>
            </section>
          )}

          {active === 'dashboard' && (
            <section className="screen fade-in">
              <div className="section-title">
                <h2>Welcome back, Nikhil</h2>
                <p className="muted">Here is your activity snapshot.</p>
              </div>
              <div className="stats-grid">
                {stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <p className="stat-value">{stat.value}</p>
                    <p className="muted">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="dashboard-grid">
                <div className="panel">
                  <p className="card-title">Upcoming Meetings</p>
                  <div className="list">
                    <div>
                      <p className="card-title">ABC Corp</p>
                      <p className="muted">Tomorrow · 5:00 PM IST</p>
                    </div>
                    <button className="button tiny">Join</button>
                  </div>
                  <div className="list">
                    <div>
                      <p className="card-title">Nimbus Tech</p>
                      <p className="muted">Friday · 11:30 AM GST</p>
                    </div>
                    <button className="button tiny ghost">Reschedule</button>
                  </div>
                </div>
                <div className="panel">
                  <p className="card-title">Recommended Businesses</p>
                  {businesses.map((biz) => (
                    <div className="list" key={biz.name}>
                      <div>
                        <p className="card-title">{biz.name}</p>
                        <p className="muted">{biz.tag}</p>
                      </div>
                      <button className="button tiny">Connect</button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="panel">
                <p className="card-title">Referral Opportunities</p>
                {referrals.map((ref) => (
                  <div className="list" key={ref.company}>
                    <div>
                      <p className="card-title">{ref.company}</p>
                      <p className="muted">
                        {ref.need} · {ref.budget}
                      </p>
                    </div>
                    <button className="button tiny">Send Referral</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {active === 'profile' && (
            <section className="screen fade-in">
              <div className="profile-banner">
                <div className="profile-logo"></div>
                <div>
                  <h2>Nexus Holdings</h2>
                  <p className="muted">Fintech · Mumbai · Verified</p>
                  <div className="cta-row">
                    <button className="button primary">Connect</button>
                    <button className="button ghost">Message</button>
                    <button className="button ghost">Schedule Meeting</button>
                  </div>
                </div>
              </div>
              <div className="profile-grid">
                <div className="panel">
                  <p className="card-title">About Company</p>
                  <p className="muted">
                    Global payments infrastructure for enterprise businesses.
                  </p>
                </div>
                <div className="panel">
                  <p className="card-title">Services Offered</p>
                  <div className="tag-row">
                    <span className="chip">Payments</span>
                    <span className="chip">Risk</span>
                    <span className="chip">Compliance</span>
                  </div>
                </div>
                <div className="panel">
                  <p className="card-title">Industries Served</p>
                  <div className="tag-row">
                    <span className="chip">Banking</span>
                    <span className="chip">SaaS</span>
                    <span className="chip">Retail</span>
                  </div>
                </div>
              </div>
              <div className="panel">
                <p className="card-title">Reviews & Ratings</p>
                <p className="muted">4.8 average rating across 41 reviews.</p>
              </div>
            </section>
          )}

          {active === 'network' && (
            <section className="screen fade-in">
              <div className="section-title">
                <h2>Networking Directory</h2>
                <p className="muted">
                  Discover verified businesses by industry and region.
                </p>
              </div>
              <div className="search-bar">
                <input placeholder="Search companies, industries, locations" />
                <button className="button primary">Search</button>
              </div>
              <div className="card-row">
                {businesses.map((biz) => (
                  <div className="business-card" key={biz.name}>
                    <div>
                      <p className="card-title">{biz.name}</p>
                      <p className="muted">{biz.tag}</p>
                    </div>
                    <button className="button tiny">View</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {active === 'meetings' && (
            <section className="screen fade-in">
              <div className="section-title">
                <h2>Schedule Meeting</h2>
                <p className="muted">Syncs with Google Calendar & Zoom.</p>
              </div>
              <div className="form-grid">
                <label>
                  Select Date
                  <input type="date" />
                </label>
                <label>
                  Select Time
                  <input type="time" />
                </label>
                <label>
                  Meeting Type
                  <select>
                    <option>Online</option>
                    <option>In-Person</option>
                  </select>
                </label>
                <label className="full">
                  Notes / Purpose
                  <textarea rows="4" placeholder="Discuss partnership scope" />
                </label>
              </div>
              <button className="button primary">Confirm Meeting</button>
            </section>
          )}

          {active === 'referrals' && (
            <section className="screen fade-in">
              <div className="section-title">
                <h2>Referral Opportunities</h2>
                <p className="muted">Track leads from intro to close.</p>
              </div>
              <div className="panel">
                {referrals.map((ref) => (
                  <div className="list" key={ref.company}>
                    <div>
                      <p className="card-title">{ref.company}</p>
                      <p className="muted">
                        Looking for {ref.need} · {ref.budget}
                      </p>
                    </div>
                    <div className="button-row">
                      <button className="button tiny">Send Referral</button>
                      <button className="button tiny ghost">Connect</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pipeline">
                {['New', 'Contacted', 'Proposal', 'Closed'].map((stage) => (
                  <div className="pipeline-card" key={stage}>
                    <p className="card-title">{stage}</p>
                    <p className="muted">3 deals</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {active === 'messages' && (
            <section className="screen fade-in">
              <div className="chat">
                <div className="chat-list">
                  <p className="card-title">Contacts</p>
                  {chats.map((chat) => (
                    <button key={chat} className="chat-item" type="button">
                      {chat}
                    </button>
                  ))}
                </div>
                <div className="chat-window">
                  <div>
                    <p className="card-title">ABC Corp</p>
                    <p className="muted">Let us discuss collaboration.</p>
                  </div>
                  <div className="chat-bubble">
                    Hello, let us discuss partnership opportunities.
                  </div>
                  <div className="chat-input">
                    <input placeholder="Type message..." />
                    <button className="button primary">Send</button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {active === 'marketplace' && (
            <section className="screen fade-in">
              <div className="section-title">
                <h2>Marketplace</h2>
                <p className="muted">Browse partnerships and opportunities.</p>
              </div>
              <div className="search-bar">
                <input placeholder="Search opportunities" />
                <button className="button primary">Search</button>
              </div>
              <div className="panel">
                {opportunities.map((item) => (
                  <div className="list" key={item.title}>
                    <div>
                      <p className="card-title">{item.title}</p>
                      <p className="muted">Posted by {item.author}</p>
                    </div>
                    <div className="button-row">
                      <button className="button tiny">Apply</button>
                      <button className="button tiny ghost">Connect</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {active === 'admin' && (
            <section className="screen fade-in">
              <div className="section-title">
                <h2>Admin Panel</h2>
                <p className="muted">
                  Review onboarding, approvals, and platform health.
                </p>
              </div>
              <div className="stats-grid">
                <div className="stat">
                  <p className="stat-value">28</p>
                  <p className="muted">Pending approvals</p>
                </div>
                <div className="stat">
                  <p className="stat-value">4</p>
                  <p className="muted">Flagged profiles</p>
                </div>
                <div className="stat">
                  <p className="stat-value">96%</p>
                  <p className="muted">Match quality</p>
                </div>
              </div>
              <div className="panel">
                <p className="card-title">Recent Activity</p>
                <div className="list">
                  <div>
                    <p className="card-title">Aurora Capital verified</p>
                    <p className="muted">2 hours ago</p>
                  </div>
                  <button className="button tiny ghost">View</button>
                </div>
                <div className="list">
                  <div>
                    <p className="card-title">Nimbus Tech upgraded</p>
                    <p className="muted">Yesterday</p>
                  </div>
                  <button className="button tiny ghost">View</button>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      <nav className="mobile-nav">
        {['Home', 'Network', 'Meetings', 'Chat', 'Profile'].map((item) => (
          <button key={item} type="button">
            {item}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default App
