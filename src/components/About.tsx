import { useRef, useEffect } from 'react'
import profileImg from '../assets/profile-new.jpg'
import './About.css'

const EMOJI = '😎'
const EMOJIS = ['😎', '🤖', '🦸', '🕷️', '🔥', '🚀']

export default function About() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const emojiRef = useRef<HTMLSpanElement>(null)
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })
  const isTrackingRef = useRef(false)
  const emojiIndexRef = useRef(0)
  const touchTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    let animId: number

    const animate = () => {
      if (isTrackingRef.current && emojiRef.current) {
        const dx = targetRef.current.x - currentRef.current.x
        const dy = targetRef.current.y - currentRef.current.y

        currentRef.current.x += dx * 0.2
        currentRef.current.y += dy * 0.2

        emojiRef.current.style.transform = `translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0) translate(-50%, -50%)`
      }
      animId = requestAnimationFrame(animate)
    }

    animId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animId)
      if (touchTimeoutRef.current !== null) {
        clearTimeout(touchTimeoutRef.current)
        touchTimeoutRef.current = null
      }
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!wrapRef.current) return
    const rect = wrapRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    targetRef.current = { x, y }

    if (!isTrackingRef.current) {
      currentRef.current = { x, y }
      if (emojiRef.current) {
        emojiRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }
      isTrackingRef.current = true
    }
  }

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') {
      emojiRef.current?.classList.add('visible')
      wrapRef.current?.classList.add('revealed')
    }
  }

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    isTrackingRef.current = false
    emojiRef.current?.classList.remove('visible')
    wrapRef.current?.classList.remove('revealed')
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      if (touchTimeoutRef.current !== null) {
        clearTimeout(touchTimeoutRef.current)
        touchTimeoutRef.current = null
      }
      const wrap = wrapRef.current
      if (wrap) {
        const rect = wrap.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        targetRef.current = { x, y }
        currentRef.current = { x, y }
        if (emojiRef.current) {
          emojiRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
          emojiRef.current.classList.add('visible')
        }
        wrap.classList.add('revealed')
        isTrackingRef.current = true
      }
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      if (touchTimeoutRef.current !== null) {
        clearTimeout(touchTimeoutRef.current)
      }
      touchTimeoutRef.current = window.setTimeout(() => {
        emojiRef.current?.classList.remove('visible')
        wrapRef.current?.classList.remove('revealed')
        touchTimeoutRef.current = null
      }, 600)
    }
  }

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      if (touchTimeoutRef.current !== null) {
        clearTimeout(touchTimeoutRef.current)
      }
      touchTimeoutRef.current = window.setTimeout(() => {
        emojiRef.current?.classList.remove('visible')
        wrapRef.current?.classList.remove('revealed')
        touchTimeoutRef.current = null
      }, 600)
    }
  }

  const handleClick = () => {
    emojiIndexRef.current = (emojiIndexRef.current + 1) % EMOJIS.length
    if (emojiRef.current) {
      emojiRef.current.textContent = EMOJIS[emojiIndexRef.current]
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!prefersReducedMotion) {
        emojiRef.current.classList.remove('pop')
        void emojiRef.current.offsetWidth
        emojiRef.current.classList.add('pop')
      }
    }
  }

  return (
    <div className="about-wrap section-wrap section-pad">
      {/* Header */}
      <p className="sec-label reveal">About Me</p>
      <h2 className="sec-title reveal">Know Who I Am</h2>
      <div className="sec-rule reveal" />

      {/* Two-column hero */}
      <div className="about-hero reveal">
        {/* Left: greeting + name + bio */}
        <div className="about-left">
          <p className="about-hi">Hi, I'm</p>
          <h3 className="about-name">Erick James <span className="about-name-blue">Rubin</span></h3>
          <p className="about-role-line">Full-Stack Developer &amp; IoT Engineer</p>
          <p className="about-bio">
            I'm a BSIT student at <strong>Northern Bukidnon State College</strong> focused on building
            practical software and connected system experiences.
          </p>
          <p className="about-bio">
            My work spans <strong>React &amp; TypeScript interfaces</strong>, <strong>PHP &amp; MySQL solutions</strong>,
            and <strong>ESP32 / Arduino IoT projects</strong>. I approach development with a product mindset:
            clarify the problem, design the flow, implement the interface, and keep the system maintainable.
          </p>
          <p className="about-bio">
            Outside coursework, I build projects that combine real-time data, dashboards, hardware integration,
            and user-centered design.
          </p>
          <a href="#contact" className="btn-blue about-cta" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Contact Me
          </a>
        </div>

        {/* Center: photo */}
        <div className="about-photo-col">
          <div className="about-photo-glow" />
          <div className="about-photo-ring">
            <div
              className="photo-reveal"
              ref={wrapRef}
              onClick={handleClick}
              onPointerMove={handlePointerMove}
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
            >
              <img src={profileImg} alt="Erick James Rubin" className="about-photo" />
              <span
                className="photo-emoji"
                ref={emojiRef}
                aria-hidden="true"
                onAnimationEnd={() => emojiRef.current?.classList.remove('pop')}
              >
                {EMOJI}
              </span>
            </div>
          </div>
        </div>

        {/* Right: details + view projects */}
        <div className="about-right">
          <div className="about-detail-quote glass">
            "I turn technical requirements into polished interfaces and reliable solutions."
          </div>
          <div className="about-detail-list">
            {[
              { icon: '🎓', label: 'Education', value: 'BSIT — NBSC, Bukidnon' },
              { icon: '📍', label: 'Location', value: 'Manolo Fortich, Philippines' },
              { icon: '🎯', label: 'Focus', value: 'Full-Stack & IoT Systems' },
              { icon: '🐙', label: 'GitHub', value: 'ErickJamesRubin' },
            ].map((d) => (
              <div key={d.label} className="about-detail-row">
                <span className="about-detail-icon">{d.icon}</span>
                <div>
                  <div className="about-detail-label">{d.label}</div>
                  <div className="about-detail-val">{d.value}</div>
                </div>
              </div>
            ))}
          </div>
          <a href="#portfolio" className="btn-outline about-cta" onClick={(e) => { e.preventDefault(); document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View Projects
          </a>
        </div>
      </div>

      {/* Education + Experience cards */}
      <div className="about-cards-row">
        <div className="glass about-glass-card reveal">
          <div className="about-card-icon">🎓</div>
          <h4 className="about-card-heading">Education</h4>
          <div className="about-card-rule" />
          <div className="about-card-item">
            <div className="about-card-label">Bachelor of Science in Information Technology</div>
            <div className="about-card-sub">Northern Bukidnon State College · Manolo Fortich</div>
            <div className="about-card-meta">2022 – Present · BSIT</div>
          </div>
          <div className="about-card-item">
            <div className="about-card-label">Senior High School — ICT Strand</div>
            <div className="about-card-sub">Northern Bukidnon State College</div>
            <div className="about-card-meta">Completed</div>
          </div>
        </div>

        <div className="glass about-glass-card reveal">
          <div className="about-card-icon">💼</div>
          <h4 className="about-card-heading">Experience</h4>
          <div className="about-card-rule" />
          <div className="about-card-item">
            <div className="about-card-label">Capstone Researcher &amp; Developer</div>
            <div className="about-card-sub">H₂KNOW IoT Water Monitoring System</div>
            <div className="about-card-meta">2024 – Present · Full-Stack + Hardware</div>
          </div>
          <div className="about-card-item">
            <div className="about-card-label">Freelance / Personal Projects</div>
            <div className="about-card-sub">Web Apps, IoT Dashboards, Robotics</div>
            <div className="about-card-meta">2022 – Present · Self-Directed</div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="about-stats-row">
        {[
          { icon: '🗂️', value: '8+', label: 'Projects' },
          { icon: '🏅', value: '6+', label: 'Certificates' },
          { icon: '🏆', value: '1+',  label: 'Awards' },
        ].map((s) => (
          <div key={s.label} className="glass about-stat reveal">
            <span className="about-stat-icon">{s.icon}</span>
            <span className="about-stat-val">{s.value}</span>
            <span className="about-stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
