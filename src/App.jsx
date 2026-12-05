import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import AmbientSpace from './components/AmbientSpace.jsx'
import OrbScene from './components/OrbScene.jsx'
import ProjectArt from './components/ProjectArt.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import TiltCard from './components/TiltCard.jsx'
import {
  ABOUT_PILLARS,
  CERTIFICATIONS,
  FOCUS_AREAS,
  NAV_LINKS,
  PROFILE,
  PROJECTS,
  SKILLS,
  TIMELINE,
} from './data/portfolioData.js'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

function SectionHeading({ eyebrow, title, note }) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </motion.div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 })

  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'skills', 'journey', 'contact']
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-28% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <div className="site-shell">
      <AmbientSpace />
      <div className="noise" aria-hidden="true" />
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <header className="topbar-wrap">
        <div className="topbar">
          <a className="wordmark" href="#home" onClick={closeMenu}>
            {PROFILE.initials}
            <span>.</span>
          </a>

          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary">
            {NAV_LINKS.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className={activeSection === href ? 'active' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          <a className="top-cta" href={`mailto:${PROFILE.email}`}>
            Let’s talk <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div
              className="availability"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
            >
              <span className="status-dot" />
              OPEN TO OPPORTUNITIES
            </motion.div>

            <motion.p
              className="hero-kicker"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.22 }}
            >
              HELLO, I’M {PROFILE.name.toUpperCase()}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Curious mind.
              <br />
              <span>Clear insights.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              I’m a Computer Science student focused on data analytics and applied AI — turning
              complex data into simple, useful decisions.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a
                className="button button-ghost"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Download size={15} /> Resume
              </a>
              <a
                className="text-link"
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub
              </a>
              <a
                className="text-link"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn
              </a>
            </motion.div>

            <motion.div
              className="hero-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.78 }}
            >
              <span>{PROFILE.location}</span>
              <span className="meta-line" />
              <span>DATA · CODE · CURIOSITY</span>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="visual-glow" aria-hidden="true" />
            <OrbScene />
            <div className="visual-caption">
              <span>FIG. 01 · DRAG TO ORBIT</span>
              <span>Ideas in motion</span>
            </div>
            <div className="floating-label label-top">
              <span className="label-icon">
                <BrainCircuit size={15} />
              </span>
              APPLIED AI
            </div>
            <div className="floating-label label-bottom">
              <span className="label-icon">
                <BarChart3 size={15} />
              </span>
              DATA THINKING
            </div>
          </motion.div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
        </section>

        <section className="intro-band" id="about">
          <div className="section-wrap intro-grid">
            <div className="intro-aside">
              <SectionHeading
                eyebrow="A LITTLE ABOUT ME"
                title={
                  <>
                    Building with
                    <br />
                    <em>curiosity.</em>
                  </>
                }
              />
              <TiltCard className="portrait-card" maxTilt={6}>
                <div className="portrait-frame">
                  <img
                    className="portrait-img"
                    src={PROFILE.portraitUrl}
                    alt="Eshanth Donikena"
                    loading="lazy"
                  />
                </div>
                <div className="portrait-caption">
                  <span>{PROFILE.name.toUpperCase()}</span>
                  <span>B.TECH CS &amp; AI</span>
                </div>
              </TiltCard>
              <div className="focus-strip" aria-label="Focus areas">
                {FOCUS_AREAS.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
            </div>

            <motion.div
              className="intro-text"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="large-copy">
                I enjoy finding the story hidden inside data and building practical solutions
                around it.
              </p>
              <p>
                I’m pursuing my B.Tech in Computer Science with an Artificial Intelligence
                specialization. My interests sit at the intersection of analytics, problem-solving
                and technology. I like learning by building — from dashboards that explain business
                performance to ML projects that explore real-world patterns.
              </p>

              <div className="intro-facts">
                {ABOUT_PILLARS.map((pillar) => (
                  <TiltCard key={pillar.index} className="pillar-card" maxTilt={6}>
                    <strong>{pillar.index}</strong>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.detail}</p>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <SectionHeading
            eyebrow="SELECTED WORK · 2025—26"
            title="Projects with purpose."
            note="Interactive case studies of things I’ve explored, analysed and built. Select a card to inspect its workflow."
          />

          <div className="project-grid">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.1, duration: 0.55 }}
              >
                <TiltCard as="article" className="project-card" maxTilt={7}>
                  <div className="project-top">
                    <span>{project.number} / 03</span>
                    <span className="project-type">{project.type}</span>
                  </div>

                  <ProjectArt type={project.artType} Icon={project.icon} />

                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.stack.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="project-inspect"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Layers size={14} /> Inspect details
                      </button>
                      <a
                        className="project-link"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="MY TOOLKIT"
              title="Tools I think with."
              note="A growing toolkit for exploring data and building useful things."
            />

            <div className="skills-grid">
              {SKILLS.map((group, i) => {
                const GroupIcon = group.icon
                return (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <TiltCard className="skill-card" maxTilt={6}>
                      <div className="skill-card-head">
                        <span className="skill-index">{group.index}</span>
                        <span className="skill-icon-badge">
                          <GroupIcon size={16} />
                        </span>
                      </div>
                      <h3>{group.title}</h3>
                      <p className="skill-subtitle">{group.subtitle}</p>
                      <div className="skill-tags">
                        {group.items.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="journey-section section-wrap" id="journey">
          <SectionHeading eyebrow="THE JOURNEY SO FAR" title="Learning by doing." />

          <div className="journey-grid">
            <motion.div
              className="journey-main"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {TIMELINE.map((item) => (
                <div className="timeline-item" key={item.title}>
                  <span className="timeline-mark">
                    {item.kind === 'education' ? (
                      <GraduationCap size={18} />
                    ) : (
                      <Award size={18} />
                    )}
                  </span>
                  <div>
                    <span className="timeline-date">{item.date}</span>
                    <h3>{item.title}</h3>
                    <p>{item.org}</p>
                    <small>{item.detail}</small>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <TiltCard className="credential-panel" maxTilt={5}>
                <span className="eyebrow">CERTIFICATIONS</span>
                <ul>
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.num}>
                      <a
                        className="cert-link"
                        href={cert.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="cert-num">{cert.num}</span>
                        <div>
                          <strong>{cert.name}</strong>
                          <small>{cert.issuer}</small>
                        </div>
                        <ArrowUpRight size={14} className="cert-arrow" />
                      </a>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.aside>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="eyebrow">HAVE A GOOD PROJECT IN MIND?</span>
              <h2>
                Let’s make
                <br />
                <em>something matter.</em>
              </h2>
              <p>
                I’m open to entry-level opportunities, internships and conversations around data,
                analytics and technology.
              </p>

              <div className="contact-cta-row">
                <a
                  className="button button-primary contact-button"
                  href={`mailto:${PROFILE.email}`}
                >
                  Get in touch <ArrowUpRight size={17} />
                </a>
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? (
                    <>
                      <Check size={15} /> Email copied
                    </>
                  ) : (
                    <>
                      <Copy size={15} /> Copy email
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`}>
                <Mail size={17} />
                <span>{PROFILE.email}</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} />
                <span>LinkedIn</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                <Github size={17} />
                <span>GitHub · Eshanth1727</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
                <Download size={17} />
                <span>Resume (PDF)</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home">
          {PROFILE.initials}
          <span>.</span>
        </a>
        <span>DESIGNED &amp; BUILT WITH CURIOSITY</span>
        <span>© {new Date().getFullYear()} {PROFILE.name.toUpperCase()}</span>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
