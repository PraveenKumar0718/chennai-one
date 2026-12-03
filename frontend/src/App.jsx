import { useEffect, useState } from 'react'
import { MapPin, Bus, Train, Building2, Search, Menu } from 'lucide-react'
import { supabase } from './supabaseClient'

const services = [
  { title: 'Bus information', detail: 'Find routes and service updates', icon: Bus },
  { title: 'Metro information', detail: 'Explore metro stations and routes', icon: Train },
  { title: 'City places', detail: 'Discover useful places around Chennai', icon: MapPin },
  { title: 'Public services', detail: 'Access civic information in one place', icon: Building2 },
]

export default function App() {
  const [apiStatus, setApiStatus] = useState('Checking backend...')
  const [places, setPlaces] = useState([])

  useEffect(() => {
    const api = import.meta.env.VITE_API_URL || 'http://localhost:5000'
    fetch(`${api}/api/health`)
      .then(r => r.json())
      .then(data => setApiStatus(data.message || 'Backend connected'))
      .catch(() => setApiStatus('Backend not connected yet'))

    if (supabase) {
      supabase.from('places').select('id,name,category,description').limit(6)
        .then(({ data, error }) => {
          if (!error && data) setPlaces(data)
        })
    }
  }, [])

  return (
    <main>
      <nav className="nav">
        <div className="brand"><span className="brand-mark">C</span><span>Chennai One</span></div>
        <div className="nav-links"><a href="#services">Services</a><a href="#places">Places</a><a href="#about">About</a></div>
        <button className="menu" aria-label="Menu"><Menu /></button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">YOUR CITY, CONNECTED</span>
          <h1>Discover a simpler way to experience <em>Chennai.</em></h1>
          <p>One place for city information, useful services, transport updates and places around you.</p>
          <a className="primary" href="#services">Explore services <span>→</span></a>
        </div>
        <div className="hero-art" aria-label="Chennai city illustration">
          <div className="sun"></div><div className="skyline">சென்னை</div>
          <div className="building b1"></div><div className="building b2"></div><div className="building b3"></div>
          <div className="road"></div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="section-heading"><div><span className="eyebrow">MADE FOR EVERYDAY LIFE</span><h2>Explore city services</h2></div><p>Helpful information, all in one place.</p></div>
        <div className="service-grid">
          {services.map(({ title, detail, icon: Icon }) => <article className="service-card" key={title}><div className="icon"><Icon /></div><h3>{title}</h3><p>{detail}</p><span className="arrow">↗</span></article>)}
        </div>
      </section>

      <section className="places" id="places">
        <div className="section-heading"><div><span className="eyebrow">EXPLORE YOUR CITY</span><h2>Popular places</h2></div><div className="search"><Search size={18}/><span>Search places (coming soon)</span></div></div>
        {places.length ? <div className="place-grid">{places.map(p => <article className="place-card" key={p.id}><span>{p.category || 'Chennai'}</span><h3>{p.name}</h3><p>{p.description}</p></article>)}</div> : <div className="empty"><MapPin size={24}/><p>Places from your Supabase database will appear here after you add records.</p></div>}
      </section>

      <footer id="about"><div><strong>Chennai One</strong><p>A student capstone project to bring useful city information together.</p></div><div className="status">API status: {apiStatus}</div><small>© 2026 Chennai One • Academic project</small></footer>
    </main>
  )
}
