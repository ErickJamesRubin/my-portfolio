import { useState, useEffect } from 'react'
import { useScrollReveal } from './useScrollReveal'
import './Certifications.css'

import devfestImg from '../assets/certs/devfest.png'
import startupChallengeImg from '../assets/certs/startup-challenge.jpg'
import spotTheScamImg from '../assets/certs/spot-the-scam.png'
import scaleupBd108Img from '../assets/certs/scaleup-bd108.jpg'
import nextgenWebImg from '../assets/certs/nextgen-web.png'
import esp8266Img from '../assets/certs/esp8266.png'
import pythonImg from '../assets/certs/python.jpg'
import secureByDesignImg from '../assets/certs/secure-by-design.png'
import ai296Img from '../assets/certs/ai296.jpg'
import arduinoParticipationImg from '../assets/certs/arduino-participation.jpg'
import arduinoAppearanceImg from '../assets/certs/arduino-appearance.jpg'

interface Certificate {
  title: string
  issuer: string
  date: string
  type: string
  image: string
}

const certificates: Certificate[] = [
  {
    title: 'DevFest 2026',
    issuer: 'Google Developer Group Cagayan de Oro',
    date: 'Nov 21, 2026',
    type: 'Participation',
    image: devfestImg,
  },
  {
    title: 'Philippine Startup Challenge: Northern Mindanao Regional Pitching Competition',
    issuer: 'DICT X',
    date: 'Oct 22, 2026',
    type: 'Participation',
    image: startupChallengeImg,
  },
  {
    title: 'Spot the Scam (Cyber Hygiene Fridays)',
    issuer: 'DICT-NIR and ILCDB',
    date: 'Oct 9, 2026',
    type: 'Attendance',
    image: spotTheScamImg,
  },
  {
    title: 'Business Development 108: The Fundamentals of Business Development',
    issuer: 'ScaleUp Training and Development',
    date: 'Sep 19, 2026',
    type: 'Participation',
    image: scaleupBd108Img,
  },
  {
    title: 'Next Generation Web Development Tools and Technologies',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Sep 11, 2026',
    type: 'Participation',
    image: nextgenWebImg,
  },
  {
    title: 'ESP8266: Power-Up, Turning Ideas Into Smart Projects',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Sep 9, 2026',
    type: 'Participation',
    image: esp8266Img,
  },
  {
    title: 'Python Programming',
    issuer: 'Project Tuklas Teknolohiya',
    date: 'Aug 29, 2026',
    type: 'Attendance',
    image: pythonImg,
  },
  {
    title: 'Secure by Design: UI and UX for Cybersecurity and IoT',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Aug 19, 2026',
    type: 'Participation',
    image: secureByDesignImg,
  },
  {
    title: 'AI 296 Graduate Seminar 2026: IntelliNext 2026',
    issuer: 'University of the Philippines Diliman',
    date: 'Mar 27, 2026',
    type: 'Participation',
    image: ai296Img,
  },
  {
    title: 'Arduino Day Mindanao 2026',
    issuer: 'University of Southeastern Philippines',
    date: 'Mar 25, 2026',
    type: 'Participation',
    image: arduinoParticipationImg,
  },
  {
    title: 'Arduino Day Mindanao 2026',
    issuer: 'University of Southeastern Philippines',
    date: 'Mar 25, 2026',
    type: 'Appearance',
    image: arduinoAppearanceImg,
  },
]

export default function Certifications() {
  const ref = useScrollReveal()
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)

  useEffect(() => {
    if (!selectedCert) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedCert])

  return (
    <main className="section certs-page" ref={ref}>
      <h2 className="section-title fade-in">Certifications</h2>
      <p className="section-subtitle fade-in">Learning milestones and continuing education</p>
      <div className="section-divider fade-in" />

      <div className="certs-grid">
        {certificates.map((c, i) => (
          <article
            key={i}
            className="cert-card fade-in"
            style={{
              transitionDelay: `${i * 60}ms`,
              animationDelay: `${i * 60}ms`,
            }}
            onClick={() => setSelectedCert(c)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelectedCert(c)
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View ${c.title} certificate`}
          >
            <div className="cert-img-box">
              <img
                src={c.image}
                alt={c.title}
                loading="lazy"
                className="cert-card-img"
              />
            </div>

            <div className="cert-info">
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

      {selectedCert && (
        <div
          className="cert-lightbox-overlay"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="cert-lightbox-close"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedCert(null)
            }}
            aria-label="Close"
          >
            ✕
          </button>
          <div className="cert-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="cert-lightbox-img"
            />
          </div>
        </div>
      )}
    </main>
  )
}
