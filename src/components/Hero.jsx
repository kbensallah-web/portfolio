import { useEffect, useState } from 'react'
import { ArrowDown, FolderGit2, Download } from 'lucide-react'

const ROLES = [
  'AI Enthusiast',
  'Full-Stack Developer',
  'ML Systems Builder',
  'Problem Solver',
]

const TYPE_SPEED = 70
const DELETE_SPEED = 35
const HOLD = 1400

export default function Hero() {
  const [text, setText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) {
      setText(ROLES[0])
      return
    }

    const full = ROLES[roleIdx]
    let timer

    if (!deleting && text === full) {
      timer = setTimeout(() => setDeleting(true), HOLD)
    } else if (deleting && text === '') {
      setDeleting(false)
      setRoleIdx((i) => (i + 1) % ROLES.length)
    } else {
      timer = setTimeout(
        () => {
          setText(
            deleting
              ? full.slice(0, text.length - 1)
              : full.slice(0, text.length + 1),
          )
        },
        deleting ? DELETE_SPEED : TYPE_SPEED,
      )
    }

    return () => clearTimeout(timer)
  }, [text, deleting, roleIdx])

  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-badge">
          <span className="status-dot" />
          Available for work
        </div>

        <h1 className="hero-name">
          <span className="first">Khadidja</span>{' '}
          <span className="last">Bensallah</span>
        </h1>

        <p className="hero-role">
          <span className="typed">{text}</span>
          <span className="cursor" aria-hidden="true" />
        </p>

        <p className="hero-desc">
          I build <span className="accent">AI systems</span> that solve real
          problems — from triage classifiers to fire-risk engines — and ship
          them end-to-end across the full stack.
        </p>

        <div className="hero-ctas">
          <a href="#projects" className="btn btn-primary">
            <FolderGit2 size={18} /> View My Work
          </a>
          <a
            href="/khadidja-bensallah-cv.pdf"
            download="Khadidja-Bensalah-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <Download size={18} /> Download CV
          </a>
        </div>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll to about">
        Scroll
        <ArrowDown size={15} />
      </a>
    </section>
  )
}
