import { useEffect, useRef, useState } from 'react'
import {
  BrainCircuit,
  Layers,
  LayoutDashboard,
  Server,
  Database,
  Wrench,
  Cpu,
} from 'lucide-react'
import { SKILL_GROUPS } from '../data'

const ICONS = { BrainCircuit, Layers, LayoutDashboard, Server, Database, Wrench, Cpu }

const ACCENTS = {
  cyan: 'var(--acc-cyan)',
  green: 'var(--acc-green)',
  blue: 'var(--acc-blue)',
  violet: 'var(--acc-violet)',
  orange: 'var(--acc-orange)',
  pink: 'var(--acc-pink)',
  teal: 'var(--acc-teal)',
}

// Flat list of every skill for the marquee.
const MARQUEE = SKILL_GROUPS.flatMap((g) => [
  ...g.bars.map((b) => b.name),
  ...g.chips,
])

export default function Skills() {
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
      { threshold: 0.15 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">My Toolkit</span>
          <h2 className="section-title bordered">
            Tech <span className="accent">Skills</span>
          </h2>
          <p className="section-sub">My technical toolkit across the full stack.</p>
        </div>

        <div className="marquee">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((s, i) => (
              <span className="marquee-chip" key={i}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="skills-grid" ref={ref}>
          {SKILL_GROUPS.map((group) => {
            const Icon = ICONS[group.icon]
            const count = group.bars.length + group.chips.length
            return (
              <div
                className="skill-card glass reveal"
                key={group.title}
                style={{ '--acc': ACCENTS[group.accent] }}
              >
                <div className="skill-head">
                  <span className="skill-icon">
                    {Icon && <Icon size={20} />}
                  </span>
                  <span className="skill-title">{group.title}</span>
                  <span className="skill-count">
                    {String(count).padStart(2, '0')}
                  </span>
                </div>

                {group.bars.map((b) => (
                  <div className="skill-bar" key={b.name}>
                    <div className="skill-bar-top">
                      <span className="nm">{b.name}</span>
                      <span className="lv">{b.level}</span>
                    </div>
                    <div className="meter">
                      <div
                        className="meter-fill"
                        style={{ width: lit ? `${b.value}%` : 0 }}
                      />
                    </div>
                  </div>
                ))}

                <div className="skill-chips">
                  {group.chips.map((c) => (
                    <span className="skill-chip" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
