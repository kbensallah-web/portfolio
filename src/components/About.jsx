import { useEffect, useRef, useState } from 'react'
import {
  MapPin,
  Mail,
  Phone,
  Github,
  Globe2,
  GraduationCap,
  Sparkles,
} from 'lucide-react'
import { CONTACT, LANGUAGES, STATS, EDUCATION, COMPETENCIES } from '../data'

const MINI = [
  { icon: MapPin, label: 'Location', value: CONTACT.location, href: null },
  { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
  { icon: Github, label: 'GitHub', value: CONTACT.githubHandle, href: CONTACT.github },
]

export default function About() {
  const [lit, setLit] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLit(true)
          obs.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Who I Am</span>
          <h2 className="section-title bordered">
            About <span className="accent">Me</span>
          </h2>
        </div>

        <div className="about-grid" ref={ref}>
          {/* Left column */}
          <div className="reveal">
            <p className="about-bio">
              I'm a Computer Science student at <strong>ESTIN</strong> (3rd year
              completed — Bachelor's equivalent), specializing in Artificial
              Intelligence. I work across the entire
              stack — frontend, backend, and ML pipelines — and I've shipped
              clinical triage systems, fire-risk engines, and cultural
              marketplaces. <strong>Fast adapter, calm under pressure</strong>,
              and usually the team's go-to technical reference.
            </p>

            <div className="contact-mini-grid">
              {MINI.map(({ icon: Icon, label, value, href }) => {
                const Tag = href ? 'a' : 'div'
                const props = href
                  ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noopener noreferrer' }
                  : {}
                return (
                  <Tag className="contact-mini" key={label} {...props}>
                    <span className="mini-icon">
                      <Icon size={18} />
                    </span>
                    <span className="mini-text">
                      <span className="mini-label">{label}</span>
                      <span className="mini-value">{value}</span>
                    </span>
                  </Tag>
                )
              })}
            </div>

            <div className="block-label">
              <Globe2 size={14} /> Languages
            </div>
            {LANGUAGES.map((l) => (
              <div className="lang-row" key={l.name}>
                <div className="lang-top">
                  <span className="name">{l.name}</span>
                  <span className="lvl">{l.level}</span>
                </div>
                <div className="meter">
                  <div
                    className="meter-fill"
                    style={{ width: lit ? `${l.value}%` : 0 }}
                  />
                </div>
              </div>
            ))}

            <div className="stats-row">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column card */}
          <div className="glass about-card reveal">
            <div className="block-label">
              <GraduationCap size={14} /> Education Timeline
            </div>
            <div className="timeline">
              {EDUCATION.map((e) => (
                <div
                  className={`tl-item ${e.current ? 'current' : ''}`}
                  key={e.school + e.period}
                >
                  <div className="tl-head">
                    <span className="tl-school">{e.school}</span>
                    {e.current && <span className="tl-badge">CURRENT</span>}
                  </div>
                  <div className="tl-track">{e.track}</div>
                  <div className="tl-period">{e.period}</div>
                </div>
              ))}
            </div>

            <div className="card-divider" />

            <div className="block-label">
              <Sparkles size={14} /> Core Competencies
            </div>
            <div className="comp-tags">
              {COMPETENCIES.map((c) => (
                <span className="comp-tag" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
