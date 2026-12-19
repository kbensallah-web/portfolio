import { useState } from 'react'
import { ExternalLink, Github, Star } from 'lucide-react'
import { PROJECTS, PROJECT_FILTERS } from '../data'

function ProjectCard({ project }) {
  return (
    <article className="project-card glass">
      <div className="project-thumb">
        <span className="project-cat">{project.category}</span>
        {project.featured && (
          <span className="featured-badge">
            <Star size={10} fill="currentColor" /> Featured
          </span>
        )}
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
          />
        ) : (
          <span className="project-mono" aria-hidden="true">
            {project.mono}
          </span>
        )}
      </div>

      <div className="project-body">
        <h3 className="project-title">
          {project.name}
          {project.sub && <span className="sub">{project.sub}</span>}
        </h3>
        <p className="project-tagline">{project.tagline}</p>

        <ul className="project-highlights">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="project-stack">
          {project.stack.map((tech) => (
            <span className="stack-badge" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="project-links">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link live"
            >
              <ExternalLink size={14} /> Live
            </a>
          ) : (
            <span className="project-link live disabled" title="Demo coming soon">
              <ExternalLink size={14} /> Soon
            </span>
          )}
          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link code"
          >
            <Github size={14} /> Code
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const shown =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter)

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">My Work</span>
          <h2 className="section-title bordered">
            My <span className="accent">Projects</span>
          </h2>
          <p className="section-sub">
            Real-world products I've built and shipped end-to-end.
          </p>
        </div>

        <div className="filters">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {shown.map((project) => (
            <ProjectCard project={project} key={project.name} />
          ))}
        </div>
      </div>
    </section>
  )
}
