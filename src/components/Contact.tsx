import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { ArrowUpRight, Github, Mail } from 'lucide-react'

const contactEmail = 'chandupalacharla4@gmail.com'
const initialForm = { from_name: '', reply_to: '', subject: '', message: '' }
type ContactField = keyof typeof initialForm
type ContactErrors = Partial<Record<ContactField, string>>

type ContactProps = {
  githubUrl: string
}

function Contact({ githubUrl }: ContactProps) {
  const [formData, setFormData] = useState(initialForm)
  const [formErrors, setFormErrors] = useState<ContactErrors>({})

  const updateField = (field: ContactField, value: string) => {
    setFormData(current => ({ ...current, [field]: value }))
    setFormErrors(current => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const errors: ContactErrors = {}
    if (!formData.from_name.trim()) errors.from_name = 'Please enter your full name.'
    if (!formData.reply_to.trim()) errors.reply_to = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.reply_to.trim())) {
      errors.reply_to = 'Please enter a valid email address.'
    }
    if (!formData.subject.trim()) errors.subject = 'Please enter a subject.'
    if (!formData.message.trim()) errors.message = 'Please enter a message.'

    setFormErrors(errors)
    if (Object.keys(errors).length > 0) return

    const body = `Name: ${formData.from_name.trim()}\nEmail: ${formData.reply_to.trim()}\n\n${formData.message.trim()}`
    const emailDraftUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(formData.subject.trim())}&body=${encodeURIComponent(body)}`
    window.location.href = emailDraftUrl
  }

  const fieldChange = (field: ContactField) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    updateField(field, event.target.value)
  }

  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <span className="section-index">SAY HELLO</span>
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="contact-kicker">HAVE A ROLE OR IDEA IN MIND?</p>
            <h2>Let's make<br /><em>something matter.</em></h2>
            <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail} <ArrowUpRight /></a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label htmlFor="contact-name">Full Name
                <input
                  id="contact-name"
                  name="from_name"
                  type="text"
                  autoComplete="name"
                  value={formData.from_name}
                  aria-invalid={!!formErrors.from_name}
                  aria-describedby={formErrors.from_name ? 'contact-name-error' : undefined}
                  onChange={fieldChange('from_name')}
                  placeholder="Your full name"
                  required
                />
                {formErrors.from_name && <span className="field-error" id="contact-name-error">{formErrors.from_name}</span>}
              </label>
              <label htmlFor="contact-email">Email Address
                <input
                  id="contact-email"
                  name="reply_to"
                  type="email"
                  autoComplete="email"
                  value={formData.reply_to}
                  aria-invalid={!!formErrors.reply_to}
                  aria-describedby={formErrors.reply_to ? 'contact-email-error' : undefined}
                  onChange={fieldChange('reply_to')}
                  placeholder="you@example.com"
                  required
                />
                {formErrors.reply_to && <span className="field-error" id="contact-email-error">{formErrors.reply_to}</span>}
              </label>
            </div>
            <label htmlFor="contact-subject">Subject
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                aria-invalid={!!formErrors.subject}
                aria-describedby={formErrors.subject ? 'contact-subject-error' : undefined}
                onChange={fieldChange('subject')}
                placeholder="What would you like to discuss?"
                required
              />
              {formErrors.subject && <span className="field-error" id="contact-subject-error">{formErrors.subject}</span>}
            </label>
            <label htmlFor="contact-message">Message
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                aria-invalid={!!formErrors.message}
                aria-describedby={formErrors.message ? 'contact-message-error' : undefined}
                onChange={fieldChange('message')}
                placeholder="Tell me about your project or opportunity..."
                required
              />
              {formErrors.message && <span className="field-error" id="contact-message-error">{formErrors.message}</span>}
            </label>
            <p className="form-note" id="contact-email-note">Clicking Send Mail opens your email app with the message filled in. Review it and press Send there.</p>
            <button className="button button-primary submit-button" type="submit" aria-describedby="contact-email-note">
              Send Mail <Mail size={16} />
            </button>
          </form>
        </div>
        <div className="contact-bottom">
          <div><span>BASED IN</span><strong>Hyderabad, India</strong></div>
          <div className="contact-socials">
            <a href={githubUrl} target="_blank" rel="noreferrer"><Github /> GitHub</a>
            <a href={`mailto:${contactEmail}`}><Mail /> Email</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
