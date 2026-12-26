import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import {
  ArrowDown, ArrowUpRight, Github, Mail, Menu, X, Code2,
  Database, BrainCircuit, Globe2, ExternalLink, MapPin,
  GraduationCap, BriefcaseBusiness, Award, Terminal, Sparkles,
  Download, Send, LoaderCircle, CircleCheck, CircleAlert
} from 'lucide-react'

const github = 'https://github.com/Venkat-Chandu-Palacharla'

const projects = [
  {
    number: '01',
    title: 'TeleMedicine AI',
    category: 'FULL STACK · AI / ML',
    description: 'A healthcare decision-support platform with patient, doctor and administrator workflows. Includes machine-learning model evaluation and SHAP-based explainability.',
    stack: ['Python', 'React', 'TypeScript', 'Node.js', 'Express', 'Scikit-learn', 'XGBoost', 'SHAP'],
    github: `${github}/telemedicine-ai-decision-support`,
    demo: '',
    visual: 'medical',
    note: 'Educational decision-support project; not a clinically validated diagnostic system.'
  },
  {
    number: '02',
    title: 'Deep Learning-Based Gait Recognition',
    category: 'COMPUTER VISION · DEEP LEARNING',
    description: 'A gait-recognition pipeline that extracts 33 body landmarks from walking videos, creates temporal sequences and classifies gait using a CNN-LSTM model.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'TensorFlow', 'Keras', 'Streamlit'],
    github: `${github}/Gait-Recognition`,
    demo: '',
    visual: 'gait',
    note: ''
  },
  {
    number: '03',
    title: 'Gene Insight Engine',
    category: 'FRONTEND · DATA VISUALIZATION',
    description: 'An interactive genomics dashboard for gene-expression exploration, RNA-seq workflow visualization, patient comparison and pathway analysis.',
    stack: ['React', 'TypeScript', 'RNA-seq', 'GSEA', 'Data Visualization'],
    github: `${github}/gene-insight-engine`,
    demo: 'https://gene-insight-engine.netlify.app/',
    visual: 'gene',
    note: ''
  }
]

const skillGroups = [
  { icon: Code2, title: 'Programming', items: ['Python', 'Java', 'C', 'JavaScript', 'SQL'] },
  { icon: Globe2, title: 'Frontend', items: ['HTML5', 'CSS3', 'React.js', 'TypeScript', 'Vite'] },
  { icon: Terminal, title: 'Backend', items: ['Flask', 'Node.js', 'Express.js', 'REST APIs'] },
  { icon: Database, title: 'Databases & Tools', items: ['MySQL', 'PostgreSQL', 'Git', 'GitHub', 'VS Code'] },
  { icon: BrainCircuit, title: 'AI / ML & Vision', items: ['XGBoost', 'SHAP', 'MediaPipe', 'OpenCV', 'TensorFlow', 'Scikit-learn'] },
  { icon: Sparkles, title: 'Algorithms & GIS', items: ['Data Structures', 'Algorithms', 'Dijkstra', 'A*', 'Leaflet.js', 'OpenStreetMap'] }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [formErrorMessage, setFormErrorMessage] = useState('')
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      '.section-heading, .about-grid, .skill-card, .project-card, .timeline-item, .contact-grid'
    )
    elements.forEach(element => element.classList.add('reveal-on-scroll'))

    if (!('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const errors: Record<string, string> = {}
    if (!formData.name.trim()) errors.name = 'Please enter your full name.'
    if (!formData.email.trim()) errors.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = 'Please enter a valid email address.'
    if (!formData.subject.trim()) errors.subject = 'Please enter a subject.'
    if (!formData.message.trim()) errors.message = 'Please enter a message.'
    setFormErrors(errors)
    if (Object.keys(errors).length) return

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) {
      setFormStatus('error')
      setFormErrorMessage('Email service is not configured yet. Please email chandupalacharla4@gmail.com directly.')
      return
    }

    setFormStatus('loading')
    setFormErrorMessage('')
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'chandupalacharla4@gmail.com'
        },
        { publicKey }
      )
      setFormStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setFormErrors({})
    } catch {
      setFormStatus('error')
      setFormErrorMessage('Your message could not be sent. Please try again or email chandupalacharla4@gmail.com directly.')
    }
  }

  const nav = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
    ['Journey', '#journey'], ['Contact', '#contact']
  ]

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">C.</span><span>CHANDU<span className="brand-muted"> / PORTFOLIO</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
            <p className="hero-kicker">HI, I'M</p>
            <h1>Palacharla<br /><span>Venkat Chandu.</span></h1>
            <h2>I'm a <em>Full Stack Developer</em></h2>
            <p className="hero-description">I enjoy turning thoughtful ideas into useful digital experiences with Python, modern web technologies, and an applied AI/ML mindset.</p>
            <div className="hero-location"><MapPin size={16} /> Hyderabad, Telangana, India</div>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View projects <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Contact me</a>
              <a className="button button-resume" href="/resume.pdf" download="Palacharla_Venkat_Chandu_Resume.pdf"><Download size={16} /> Download resume</a>
            </div>
            <div className="hero-socials">
              <span className="social-label">FIND ME ON</span>
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a>
              <a href="mailto:chandupalacharla4@gmail.com" aria-label="Email Chandu"><Mail size={17} /></a>
              <span className="hero-tagline">Thoughtful code. Useful things for people.</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Portrait of Palacharla Venkat Chandu">
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <img src="/profile.png" alt="Palacharla Venkat Chandu" />
              <div className="portrait-caption"><span>CHANDU</span><small>SOFTWARE DEVELOPER · AIML</small></div>
            </div>
            <div className="float-chip chip-one"><Code2 size={16} /> PYTHON</div>
            <div className="float-chip chip-two"><BrainCircuit size={16} /> AI / ML</div>
            <div className="hero-index">SCROLL TO EXPLORE <ArrowDown size={13} /></div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL DOWN</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading"><span className="section-index">A LITTLE ABOUT ME</span><h2>Curiosity into <em>capability.</em></h2><p>An engineering foundation and a growing passion for building with technology.</p></div>
          <div className="about-grid">
            <div className="about-lead"><div className="about-monogram">C<span>.</span></div><p>I’m a Computer Science and Engineering graduate specializing in Artificial Intelligence and Machine Learning. My interests span full-stack development, backend systems, and applied machine learning.</p><p>I enjoy learning by building, breaking a problem into smaller pieces, and finding clear, practical ways forward. I bring curiosity, a problem-solving mindset, and a genuine excitement for what I can create next.</p><div className="about-note"><Sparkles size={16} /> Currently growing my craft in full-stack development.</div><div className="about-links"><a className="text-link" href={github} target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={16} /></a><a className="button button-resume about-resume" href="/resume.pdf" download="Palacharla_Venkat_Chandu_Resume.pdf"><Download size={16} /> Download resume</a></div></div>
            <div className="about-facts">
              <div className="fact"><MapPin size={19} /><div><span>BASED IN</span><strong>Hyderabad, India</strong></div></div>
              <div className="fact"><GraduationCap size={19} /><div><span>EDUCATION</span><strong>B.Tech, CSE (AIML)</strong></div></div>
              <div className="fact"><Code2 size={19} /><div><span>AREAS OF INTEREST</span><strong>Python · Full Stack · AI/ML</strong></div></div>
              <div className="fact"><Award size={19} /><div><span>ACADEMIC SCORE</span><strong>CGPA 8.2 / 10</strong></div></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading"><span className="section-index">MY TOOLKIT</span><h2>Skills I work <em>with.</em></h2><p>A practical toolkit I’m building through education, projects, and continuous learning.</p></div>
          <div className="skills-grid">
            {skillGroups.map(({ icon: Icon, title, items }, index) => <article className="skill-card" key={title}><div className="skill-card-head"><Icon size={20} /><span className="skill-index">{String(index + 1).padStart(2, '0')}</span></div><h3>{title}</h3><div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}
            <article className="skill-card skill-note"><Sparkles size={20} /><p>Learning is part of the toolkit.<strong> Always adding another tool.</strong></p></article>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading heading-row"><div><span className="section-index">SELECTED WORK</span><h2>Projects with <em>purpose.</em></h2><p>A few ways I’ve explored ideas, solved problems, and put my skills into practice.</p></div><a className="text-link" href={github} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={16} /></a></div>
          <div className="projects-list">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className={`project-visual ${project.visual}`}>
                <div className="visual-grid" />
                {project.visual === 'medical' && <div className="visual-ui medical-ui"><div className="ui-top"><span>Care / AI</span><span>●●●</span></div><div className="ui-title">Patient overview</div><div className="ui-bars"><i /><i /><i /></div><div className="ui-chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="ui-pill">MODEL INSIGHTS ↗</div></div>}
                {project.visual === 'gait' && <div className="skeleton-art"><div className="skeleton-person person-one">✳</div><div className="skeleton-person person-two">✳</div><div className="skeleton-label">POSE LANDMARKS · 33 KEYPOINTS</div></div>}
                {project.visual === 'gene' && <div className="gene-art"><div className="gene-orb">DNA</div><div className="gene-node n1" /><div className="gene-node n2" /><div className="gene-node n3" /><div className="gene-node n4" /><div className="gene-label">GENE EXPRESSION / PATHWAY MAP</div></div>}
                <span className="project-number">{project.number}</span>
              </div>
              <div className="project-content"><div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list project-tags">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>{project.note && <p className="project-note">{project.note}</p>}<div className="project-actions"><a className="button button-outline" href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source code <ArrowUpRight size={15} /></a>{project.demo && <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15} /></a>}</div></div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <div className="section-heading"><span className="section-index">THE JOURNEY SO FAR</span><h2>Learning, building, <em>growing.</em></h2><p>The experiences and milestones that have shaped my path in technology.</p></div>
          <div className="timeline">
            <article className="timeline-item"><div className="timeline-date">2022 — 2026</div><div className="timeline-marker"><GraduationCap size={18} /></div><div className="timeline-body"><span className="timeline-type">EDUCATION</span><h3>B.Tech — Computer Science & Engineering (AIML)</h3><h4>Kalasalingam Academy of Research and Education</h4><p>CGPA: 8.2 / 10.0</p></div></article>
            <article className="timeline-item"><div className="timeline-date">DEC 2025 — APR 2026</div><div className="timeline-marker"><BriefcaseBusiness size={17} /></div><div className="timeline-body"><span className="timeline-type">INTERNSHIP</span><h3>Python with Machine Learning</h3><h4>Vision Computers</h4><p>Gained practical exposure to Python, data preparation, and machine-learning workflows.</p></div></article>
            <article className="timeline-item"><div className="timeline-date">CERTIFICATIONS</div><div className="timeline-marker"><Award size={17} /></div><div className="timeline-body"><span className="timeline-type">CONTINUOUS LEARNING</span><h3>Certifications & achievements</h3><ul><li>Python Certification — HackerRank</li><li>Build Website with HTML, JavaScript, AngularJS and React — Coursera / Board Infinity</li><li>Forest and Their Management — NPTEL (95%)</li></ul></div></article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-index">SAY HELLO</span>
            <div className="contact-grid">
              <div className="contact-copy">
                <p className="contact-kicker">HAVE A ROLE OR IDEA IN MIND?</p>
                <h2>Let's make<br /><em>something matter.</em></h2>
                <a className="contact-email" href="mailto:chandupalacharla4@gmail.com">chandupalacharla4@gmail.com <ArrowUpRight /></a>
              </div>
              <form className="contact-form" onSubmit={handleFormSubmit} noValidate>
                <div className="form-row">
                  <label htmlFor="name">Full Name
                    <input id="name" name="name" type="text" value={formData.name} aria-invalid={!!formErrors.name} onChange={event => setFormData({ ...formData, name: event.target.value })} placeholder="Your full name" />
                    {formErrors.name && <span className="field-error">{formErrors.name}</span>}
                  </label>
                  <label htmlFor="email">Email Address
                    <input id="email" name="email" type="email" value={formData.email} aria-invalid={!!formErrors.email} onChange={event => setFormData({ ...formData, email: event.target.value })} placeholder="you@example.com" />
                    {formErrors.email && <span className="field-error">{formErrors.email}</span>}
                  </label>
                </div>
                <label htmlFor="subject">Subject
                  <input id="subject" name="subject" type="text" value={formData.subject} aria-invalid={!!formErrors.subject} onChange={event => setFormData({ ...formData, subject: event.target.value })} placeholder="What would you like to discuss?" />
                  {formErrors.subject && <span className="field-error">{formErrors.subject}</span>}
                </label>
                <label htmlFor="message">Message
                  <textarea id="message" name="message" rows={5} value={formData.message} aria-invalid={!!formErrors.message} onChange={event => setFormData({ ...formData, message: event.target.value })} placeholder="Tell me about your project or opportunity..." />
                  {formErrors.message && <span className="field-error">{formErrors.message}</span>}
                </label>
                {formStatus === 'success' && <div className="form-status success" role="status"><CircleCheck size={18} /> Your message was sent successfully.</div>}
                {formStatus === 'error' && <div className="form-status error" role="alert"><CircleAlert size={18} /> {formErrorMessage}</div>}
                <button className="button button-primary submit-button" type="submit" disabled={formStatus === 'loading'}>
                  {formStatus === 'loading' ? <><LoaderCircle className="spin" size={17} /> Sending...</> : <>Submit Message <Send size={16} /></>}
                </button>
              </form>
            </div>
            <div className="contact-bottom"><div><span>BASED IN</span><strong>Hyderabad, India</strong></div><div className="contact-socials"><a href={github} target="_blank" rel="noreferrer"><Github /> GitHub</a><a href="mailto:chandupalacharla4@gmail.com"><Mail /> Email</a></div></div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="footer-main"><a className="footer-monogram" href="#home">C<span>.</span></a><p>Thoughtful code.<br />Useful things for people.</p></div><nav className="footer-nav" aria-label="Footer navigation"><span>EXPLORE</span>{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav><div className="footer-social"><span>ELSEWHERE</span><a href={github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={13} /></a><a href="mailto:chandupalacharla4@gmail.com"><Mail size={15} /> Email <ArrowUpRight size={13} /></a></div><a className="footer-top" href="#home" aria-label="Back to top">↑</a><div className="footer-bottom"><span>© {new Date().getFullYear()} Palacharla Venkat Chandu</span><span>Designed & built with care ✳</span><span>Hyderabad, India</span></div></footer>
    </div>
  )
}

export default App
