import { useState } from 'react'
import {
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  Send,
} from 'lucide-react'
import { CONTACT } from '../data'

const INFO = [
  { icon: MapPin, label: 'Location', value: CONTACT.location, href: null },
  { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
  { icon: Github, label: 'GitHub', value: CONTACT.githubHandle, href: CONTACT.github },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  // status: idle | sending | sent | error
  const [status, setStatus] = useState('idle')

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // FormSubmit delivers the message straight to CONTACT.email — no backend needed.
      const res = await fetch(
        `https://formsubmit.co/ajax/${CONTACT.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: `Portfolio message from ${form.name}`,
            _template: 'table',
          }),
        },
      )
      const data = await res.json()
      if (res.ok && (data.success === 'true' || data.success === true)) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title bordered">
            Get In <span className="accent">Touch</span>
          </h2>
        </div>

        <div className="contact-grid">
          <div className="reveal">
            <p className="contact-intro">
              I'm always open to new opportunities, collaborations, and
              interesting problems. Feel free to reach out — I'll get back to you
              quickly.
            </p>

            <div className="contact-list">
              {INFO.map(({ icon: Icon, label, value, href }) => {
                const Tag = href ? 'a' : 'div'
                const props = href
                  ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noopener noreferrer' }
                  : {}
                return (
                  <Tag className="contact-item" key={label} {...props}>
                    <span className="mini-icon">
                      <Icon size={20} />
                    </span>
                    <span className="mini-text">
                      <span className="mini-label">{label}</span>
                      <span className="mini-value">{value}</span>
                    </span>
                  </Tag>
                )
              })}
            </div>

            <div className="social-row">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="GitHub"
              >
                <Github size={19} />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <Linkedin size={19} />
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="social-icon"
                aria-label="Email"
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

          <form className="glass contact-form reveal" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={onChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Your Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={onChange}
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === 'sending'}
            >
              <Send size={17} />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'sent' && (
              <p className="form-note">
                Message sent — thanks for reaching out! I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="form-note error">
                Something went wrong. Please email me directly at {CONTACT.email}.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
