import { ExternalLink } from 'lucide-react'
import { CERTIFICATIONS } from '../data'

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Always Learning</span>
          <h2 className="section-title bordered">
            Certifications <span className="accent">& Courses</span>
          </h2>
          <p className="section-sub">
            Verified coursework backing up the hands-on work.
          </p>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((c) => (
            <article className="cert-card reveal" key={c.title}>
              <span className="cert-blob y" aria-hidden="true" />
              <span className="cert-blob c" aria-hidden="true" />

              <div className="cert-inner">
                <span className="cert-logo">{c.issuer.toLowerCase()}</span>
                <span className="cert-eyebrow2">Certificate of Completion</span>

                <h3 className="cert-name">Khadidja BENSALLAH</h3>
                <span className="cert-sub2">has successfully completed</span>

                <div className="cert-course">{c.title}</div>
                <div className="cert-date">ON {c.date.toUpperCase()}</div>

                <div className="cert-skills">
                  {c.skills.map((s) => (
                    <span className="cert-skill" key={s}>
                      {s}
                    </span>
                  ))}
                </div>

                <span className="cert-issuer-line">
                  <ExternalLink size={13} /> {c.issuer} Learn
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
