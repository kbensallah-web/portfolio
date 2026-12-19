import { useEffect, useState } from 'react'
import { Home, User, Briefcase, GraduationCap, Award, Mail } from 'lucide-react'
import { NAV_ITEMS } from '../data'

const ICONS = { Home, User, Briefcase, GraduationCap, Award, Mail }

export default function Nav() {
  const [active, setActive] = useState('top')

  // Scroll-aware active section
  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      Boolean,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="nav">
      <nav className="nav-pill" aria-label="Primary">
        <a href="#top" className="nav-mark" aria-label="Khadidja Bensallah — home">
          KB
        </a>
        <span className="nav-divider" aria-hidden="true" />
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon]
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              className={`nav-btn ${active === item.id ? 'active' : ''}`}
            >
              <Icon size={19} />
              <span className="nav-tip">{item.label}</span>
            </a>
          )
        })}
      </nav>
    </header>
  )
}
