import { useState, useEffect } from 'react'
import './Projects.css'

import certDevfest from '../assets/Screenshot 2026-11-22 202631.png'
import certStartupChallenge from '../assets/Image 12.jpg'
import certSpotTheScam from '../assets/Image 5.png'
import certScaleup from '../assets/f1306f21-1b0e-4fbd-a925-2d0dc42dbc6a.jpg'
import certNextgenWeb from '../assets/EPCPS (11).png'
import certEsp8266 from '../assets/EPCPS (59).png'
import certPython from '../assets/Image  5_Certificate of Attendance, Python Programming.jpg'
import certSecureByDesign from '../assets/ECERT (2).png'
import certAi296 from '../assets/Screenshot_20260909_224800_com_hihonor_hnoffice_PDFPhoneActivity1_edit_2784845938141988.jpg'
import certArduinoParticipation from '../assets/Screenshot_20260909_224658_com_hihonor_hnoffice_PDFPhoneActivity1_edit_2784812378381792.jpg'
import certArduinoAppearance from '../assets/Screenshot_20260909_224646_com_hihonor_hnoffice_PDFPhoneActivity0_edit_2784784347867845.jpg'

type Tab = 'Projects' | 'Certificates' | 'Achievements' | 'Tech Stack'
const TABS: Tab[] = ['Projects', 'Certificates', 'Achievements', 'Tech Stack']

interface Project {
  title: string; desc: string; tags: string[]; icon: string; featured?: boolean
}

const projects: Project[] = [
  {
    title: 'H₂KNOW: IoT River Catchment Water Monitoring & Analytics System',
    desc: 'Capstone project monitoring river water quality using IoT wireless sensors with an analytics dashboard.',
    tags: ['IoT', 'Wireless Sensor Network', 'Water Monitoring', 'Analytics'],
    icon: '💧', featured: true,
  },
  {
    title: 'Traffic Light Dashboard',
    desc: 'Web-based dashboard to simulate and control traffic light sequences in real time using ESP32 and Firebase.',
    tags: ['ESP32', 'Firebase', 'JavaScript', 'HTML/CSS'],
    icon: '🚦',
  },
  {
    title: 'NBSC Anonymous Feedback System',
    desc: 'Multi-role PHP web app with AES-256-CBC encryption, anonymous reactions, and role-based workflows.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'AES-256'],
    icon: '📋', featured: true,
  },
  {
    title: 'Weather Station Dashboard',
    desc: 'Real-time temperature and humidity monitoring powered by DHT11 on ESP32 and Firebase, with live charts.',
    tags: ['ESP32', 'Firebase', 'Chart.js', 'DHT11'],
    icon: '🌡️',
  },
  {
    title: 'Line-Following Robotic Car',
    desc: 'Autonomous Arduino Uno robot that follows a line and avoids obstacles using IR and HC-SR04 sensors.',
    tags: ['Arduino', 'C++', 'HC-SR04', 'L298N'],
    icon: '🤖',
  },
  {
    title: 'Multiple LED Control Dashboard',
    desc: 'Firebase-powered UI for remote real-time control of multiple LEDs via an ESP32 hardware setup.',
    tags: ['ESP32', 'Firebase', 'JavaScript', 'HTML/CSS'],
    icon: '💡',
  },
  {
    title: 'Orbital Sentinel',
    desc: 'Crisis-monitoring web dashboard using Leaflet.js to display conflict zones, typhoon data, and earthquake alerts.',
    tags: ['Leaflet.js', 'JavaScript', 'Geolocation'],
    icon: '🛰️', featured: true,
  },
  {
    title: 'Pineapple Heritage Hotel Booking',
    desc: 'Java booking platform with database-backed room management, customer records, and admin controls.',
    tags: ['Java', 'MySQL', 'JDBC', 'Swing'],
    icon: '🍍',
  },
]

interface Certificate {
  title: string
  issuer: string
  date: string
  type: 'Participation' | 'Attendance' | 'Appearance'
  image: string
  color: string
}

const certificates: Certificate[] = [
  {
    title: 'DevFest 2026',
    issuer: 'Google Developer Group Cagayan de Oro',
    date: 'Nov 21, 2026',
    type: 'Participation',
    image: certDevfest,
    color: '#2f6bff',
  },
  {
    title: 'Philippine Startup Challenge: Northern Mindanao Regional Pitching Competition',
    issuer: 'DICT X',
    date: 'Oct 22, 2026',
    type: 'Participation',
    image: certStartupChallenge,
    color: '#0ea5e9',
  },
  {
    title: 'Spot the Scam (Cyber Hygiene Fridays)',
    issuer: 'DICT-NIR and ILCDB',
    date: 'Oct 9, 2026',
    type: 'Attendance',
    image: certSpotTheScam,
    color: '#22c55e',
  },
  {
    title: 'Business Development 108: The Fundamentals of Business Development',
    issuer: 'ScaleUp Training and Development',
    date: 'Sep 19, 2026',
    type: 'Participation',
    image: certScaleup,
    color: '#f59e0b',
  },
  {
    title: 'Next Generation Web Development Tools and Technologies',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Sep 11, 2026',
    type: 'Participation',
    image: certNextgenWeb,
    color: '#8b5cf6',
  },
  {
    title: 'ESP8266: Power-Up, Turning Ideas Into Smart Projects',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Sep 9, 2026',
    type: 'Participation',
    image: certEsp8266,
    color: '#10b981',
  },
  {
    title: 'Python Programming',
    issuer: 'Project Tuklas Teknolohiya',
    date: 'Aug 29, 2026',
    type: 'Attendance',
    image: certPython,
    color: '#3b82f6',
  },
  {
    title: 'Secure by Design: UI and UX for Cybersecurity and IoT',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Aug 19, 2026',
    type: 'Participation',
    image: certSecureByDesign,
    color: '#ec4899',
  },
  {
    title: 'AI 296 Graduate Seminar 2026: IntelliNext 2026',
    issuer: 'University of the Philippines Diliman',
    date: 'Mar 27, 2026',
    type: 'Participation',
    image: certAi296,
    color: '#6366f1',
  },
  {
    title: 'Arduino Day Mindanao 2026',
    issuer: 'University of Southeastern Philippines',
    date: 'Mar 25, 2026',
    type: 'Participation',
    image: certArduinoParticipation,
    color: '#14b8a6',
  },
  {
    title: 'Arduino Day Mindanao 2026',
    issuer: 'University of Southeastern Philippines',
    date: 'Mar 25, 2026',
    type: 'Appearance',
    image: certArduinoAppearance,
    color: '#f97316',
  },
]

const techStack = [
  { name: 'React',       icon: '⚛️' },
  { name: 'TypeScript',  icon: '🔷' },
  { name: 'JavaScript',  icon: '⚡' },
  { name: 'HTML5',       icon: '🏗️' },
  { name: 'CSS3',        icon: '🎨' },
  { name: 'PHP',         icon: '🐘' },
  { name: 'MySQL',       icon: '🗄️' },
  { name: 'Firebase',    icon: '🔥' },
  { name: 'Arduino',     icon: '🔌' },
  { name: 'ESP32',       icon: '📡' },
  { name: 'Git',         icon: '🌿' },
  { name: 'GitHub',      icon: '🐙' },
  { name: 'Vite',        icon: '⚡' },
]

export default function Projects() {
  const [tab, setTab] = useState<Tab>('Projects')
  const [activeCert, setActiveCert] = useState<Certificate | null>(null)

  useEffect(() => {
    if (!activeCert) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeCert])

  return (
    <div className="portfolio-wrap section-wrap section-pad">
      <p className="sec-label reveal">My Work</p>
      <h2 className="sec-title reveal">Portfolio</h2>
      <div className="sec-rule reveal" />

      {/* Tab switcher */}
      <div className="port-tabs reveal">
        {TABS.map((t) => (
          <button
            key={t}
            className={`port-tab ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Projects */}
      {tab === 'Projects' && (
        <div className="port-grid">
          {projects.map((p) => (
            <article key={p.title} className={`glass port-card ${p.featured ? 'featured' : ''}`}>
              {p.featured && <div className="port-badge">Featured</div>}
              <div className="port-card-header">
                <span className="port-icon">{p.icon}</span>
                <h3 className="port-title">{p.title}</h3>
              </div>
              <p className="port-desc">{p.desc}</p>
              <div className="port-tags">
                {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <div className="port-card-footer">
                <a href="https://github.com/ErickJamesRubin" target="_blank" rel="noreferrer" className="btn-outline port-btn">
                  Details
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Certificates */}
      {tab === 'Certificates' && (
        <div className="port-grid">
          {certificates.map((c, i) => (
            <article
              key={i}
              className="glass port-card cert-card"
              style={{
                '--cc': c.color,
                animationDelay: `${i * 60}ms`,
              } as React.CSSProperties}
              onClick={() => setActiveCert(c)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveCert(c)
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View ${c.title} certificate`}
            >
              <div className="cert-top-bar" />
              <div className="cert-img-box">
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="cert-img"
                />
              </div>
              <div className="cert-body">
                <h3 className="cert-title">{c.title}</h3>
                <p className="cert-issuer">{c.issuer}</p>
                <div className="cert-meta-row">
                  <span className="cert-date">{c.date}</span>
                  <span className="cert-badge">{c.type}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Achievements — hidden if empty */}
      {tab === 'Achievements' && (
        <div className="port-empty glass">
          <span className="port-empty-icon">🏆</span>
          <p>Achievements will appear here once added.</p>
        </div>
      )}

      {/* Tech Stack */}
      {tab === 'Tech Stack' && (
        <div className="tech-grid">
          {techStack.map((t) => (
            <div key={t.name} className="glass tech-tile">
              <span className="tech-icon">{t.icon}</span>
              <span className="tech-name">{t.name}</span>
            </div>
          ))}
        </div>
      )}

      {/* Certificate Lightbox */}
      {activeCert && (
        <div
          className="cert-lightbox-overlay"
          onClick={() => setActiveCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="cert-lightbox-close"
            onClick={(e) => {
              e.stopPropagation()
              setActiveCert(null)
            }}
            aria-label="Close"
          >
            ✕
          </button>
          <div className="cert-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeCert.image}
              alt={activeCert.title}
              className="cert-lightbox-img"
            />
          </div>
        </div>
      )}
    </div>
  )
}
