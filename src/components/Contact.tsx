import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import {
  ArrowUpRight, CircleAlert, CircleCheck, Github, LoaderCircle, Mail, Send
} from 'lucide-react'

const contactEmail = 'chandupalacharla4@gmail.com'
const initialForm = { from_name: '', reply_to: '', subject: '', message: '' }
type ContactField = keyof typeof initialForm
type ContactErrors = Partial<Record<ContactField, string>>
type SendStatus = 'idle' | 'loading' | 'success' | 'error'

type ContactProps = {
  githubUrl: string
}

function Contact({ githubUrl }: ContactProps) {
  const [formData, setFormData] = useState(initialForm)
  const [formErrors, setFormErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<SendStatus>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const isSending = useRef(false)

  const updateField = (field: ContactField, value: string) => {
    setFormData(current => ({ ...current, [field]: value }))
    setFormErrors(current => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSending.current) return

    const errors: ContactErrors = {}
    if (!formData.from_name.trim()) errors.from_name = 'Please enter your full name.'
    if (!formData.reply_to.trim()) errors.reply_to = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.reply_to.trim())) {
      errors.reply_to = 'Please enter a valid email address.'
    }
    if (!formData.subject.trim()) errors.subject = 'Please enter a subject.'
    if (!formData.message.trim()) errors.message = 'Please enter a message.'

    setFormErrors(errors)
    if (Object.keys(errors).length > 0) {
      setStatus('idle')
      setStatusMessage('')
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) {
      setStatus('error')
      setStatusMessage('EmailJS is not configured for this deployment. Add the service ID, template ID, and public key, then redeploy. You can use the email draft below in the meantime.')
      return
    }

    isSending.current = true
    setStatus('loading')
    setStatusMessage('')
    try {
      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.from_name.trim(),
          reply_to: formData.reply_to.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim()
        },
        { publicKey }
      )

      if (response.status !== 200) {
        throw new Error(`Unexpected EmailJS response status: ${response.status}`)
      }

      setFormData(initialForm)
      setFormErrors({})
      setStatus('success')
      setStatusMessage('EmailJS accepted your message. You can check delivery details in your EmailJS activity.')
    } catch (error) {
      console.error('EmailJS contact submission failed:', error)
      setStatus('error')
      setStatusMessage('EmailJS could not send your message. Check the service, template, public key, and recipient settings, or use the email draft below.')
    } finally {
      isSending.current = false
    }
  }

  const emailDraftUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.from_name}\nEmail: ${formData.reply_to}\n\n${formData.message}`)}`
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
                  disabled={status === 'loading'}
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
                  disabled={status === 'loading'}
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
                disabled={status === 'loading'}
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
                disabled={status === 'loading'}
              />
              {formErrors.message && <span className="field-error" id="contact-message-error">{formErrors.message}</span>}
            </label>
            {status === 'success' && <div className="form-status success" role="status"><CircleCheck size={18} /> {statusMessage}</div>}
            {status === 'error' && <>
              <div className="form-status error" role="alert"><CircleAlert size={18} /> {statusMessage}</div>
              <a className="button button-outline draft-button" href={emailDraftUrl}><Mail size={16} /> Open email draft <ArrowUpRight size={14} /></a>
            </>}
            <button className="button button-primary submit-button" type="submit" disabled={status === 'loading'} aria-busy={status === 'loading'}>
              {status === 'loading' ? <><LoaderCircle className="spin" size={17} /> Sending...</> : <>Send Message <Send size={16} /></>}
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
