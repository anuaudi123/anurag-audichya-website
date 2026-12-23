import { useEffect, useRef, useState } from 'react'
import './App.css'

const projects = [
  {
    number: '01',
    name: 'Chimera Camera HMI',
    type: 'React · Node.js · Electron',
    description: 'Web and desktop tools for configuring and controlling industrial vision cameras.',
    theme: 'project-card--peach',
    mark: 'HMI',
    period: '2020–2025',
    role: 'Full-stack developer and team lead',
    details: [
      'Built a React and TypeScript interface for setting up, deploying, and controlling industrial smart cameras.',
      'Developed Node.js and Express REST APIs, with PostgreSQL and MongoDB for application data.',
      'Implemented JWT authentication, Redux Thunk state management, and Jest/Mocha tests.',
      'Contributed to the desktop application built with Electron and helped lead delivery across the team.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Electron'],
  },
  {
    number: '02',
    name: 'Lucy Personal Assistant',
    type: 'React Native · Node.js · Dialogflow',
    description: 'A voice-enabled assistant for routines, reminders, and medication tracking.',
    theme: 'project-card--blue',
    mark: 'Lucy',
    period: '2018–2020',
    role: 'Full-stack developer',
    details: [
      'Built a React Native mobile app and React web console for a personal assistant.',
      'Created Node.js REST APIs and managed application data with MongoDB.',
      'Integrated Dialogflow for voice interactions and Redux Saga for application state.',
      'Supported deployment and maintenance of the application on Google Cloud.',
    ],
    stack: ['React Native', 'React', 'TypeScript', 'Node.js', 'MongoDB', 'Dialogflow', 'Google Cloud'],
  },
  {
    number: '03',
    name: 'Executive Dashboard',
    type: 'React · Redux · Node.js',
    description: 'A dashboard that turns Jira project data into useful executive views.',
    theme: 'project-card--green',
    mark: 'DATA',
    period: '2018–2020',
    role: 'Full-stack developer',
    details: [
      'Built React dashboard views that summarized Jira program and project data for executives.',
      'Developed Node.js REST APIs and integrated the application with Jira.',
      'Used Redux/Saga for state management and MongoDB for application data.',
      'Implemented OAuth-based access and supported deployment on AWS.',
    ],
    stack: ['React', 'TypeScript', 'Redux Saga', 'Node.js', 'MongoDB', 'Jira', 'AWS'],
  },
]

const posts = [
  {
    category: 'Industrial software',
    title: 'Designing interfaces for industrial vision systems',
    description: 'Lessons from building web and desktop tools for machine-vision cameras.',
  },
  {
    category: 'Mobile and voice',
    title: 'Building a personal assistant for voice and touch',
    description: 'Working across React Native, Dialogflow, and everyday reminder workflows.',
  },
  {
    category: 'Connected products',
    title: 'Making connected-car data useful to drivers',
    description: 'Connecting vehicle data with web and mobile experiences.',
  },
]

const experience = [
  {
    period: 'Jan 2026 – Present',
    company: 'Tech Mahindra',
    role: 'Technical Architect',
  },
  {
    period: 'Jun 2020 – Dec 2025',
    company: 'Zebra Technologies',
    role: 'Senior Software Engineer',
  },
  {
    period: 'May 2018 – Apr 2020',
    company: 'Accion Labs',
    role: 'Software Engineer',
  },
  {
    period: 'Dec 2014 – Apr 2018',
    company: 'IBM India',
    role: 'Associate System Engineer',
  },
]

const skills = [
  'React & React Native',
  'TypeScript & JavaScript',
  'Node.js & Express',
  'Redux',
  'PostgreSQL & MongoDB',
  'AWS & Google Cloud',
  'Jest & Mocha',
]

function App() {
  const [activeProject, setActiveProject] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activeProject && !dialog.open) {
      dialog.showModal()
    } else if (!activeProject && dialog.open) {
      dialog.close()
    }
  }, [activeProject])

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Anurag Audichya, home">
          anurag<span>audichya</span>.
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#blog">Blog</a>
          <a className="nav-contact" href="#contact">
            Get in touch <span aria-hidden="true">&rarr;</span>
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Technical Architect / Full-stack engineering</p>
            <h1>
              Building
              <br />
              software
              <br />
              that <em>works.</em>
            </h1>
            <p className="hero-intro">
              Hi, I&apos;m <strong>Anurag Audichya</strong>, a Technical
              Architect with a full-stack background building web, desktop,
              and mobile applications with React, Node.js, and TypeScript.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my projects <span aria-hidden="true">&rarr;</span>
              </a>
              <a className="text-link" href="#about">My experience</a>
            </div>
          </div>
          <div className="hero-art" role="img" aria-label="Abstract illustration representing web, mobile, and cloud software">
            <div className="art-sun" />
            <div className="art-orbit" />
            <div className="art-note">
              <span>SOFTWARE ENGINEERING</span>
              <strong>Web.<br />Mobile.<br />Cloud.</strong>
            </div>
            <span className="art-caption">REACT / NODE.JS / TYPESCRIPT</span>
          </div>
          <a className="scroll-cue" href="#work">
            <span className="scroll-line" /> Scroll to explore
          </a>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / Selected work</p>
              <h2>Selected projects</h2>
            </div>
            <p className="section-note">
              Web, mobile, and desktop products across industrial automation,
              personal assistance, and executive reporting.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <button
                  type="button"
                  className={`project-card ${project.theme}`}
                  onClick={() => setActiveProject(project)}
                  aria-haspopup="dialog"
                  aria-label={`View details for ${project.name}`}
                >
                  <span className="project-number">{project.number}</span>
                  <span className="project-mark" aria-hidden="true">{project.mark}</span>
                  <span className="project-arrow" aria-hidden="true">&rarr;</span>
                </button>
                <div className="project-info">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.type}</p>
                  </div>
                  <p className="project-description">{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner section-wrap">
            <p className="eyebrow">02 / About and experience</p>
            <div className="about-content">
              <h2>
                Turning complex
                <br />
                systems into
                <br />
                <em>useful software.</em>
              </h2>
              <div className="about-copy">
                <p>
                  I&apos;m a Technical Architect with 10+ years of experience
                  designing and building web, desktop, and mobile applications.
                  My work spans industrial automation, voice-enabled assistants,
                  connected-car experiences, and cloud applications.
                </p>
                <a className="text-link" href="#contact">
                  Get in touch <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
            <div className="career-heading">
              <p className="eyebrow">Career history</p>
            </div>
            <div className="experience-list">
              {experience.map((job) => (
                <article className="experience-item" key={job.company}>
                  <span className="experience-period">{job.period}</span>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                </article>
              ))}
            </div>
            <div className="education">
              <span>Education</span>
              <p>B.Tech. in Information Technology · MBM Engineering College, Jodhpur · 2010–2013</p>
              <p>Engineering Diploma · B.T.T.I., Pilani · 2007–2010</p>
            </div>
            <div className="values-row">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        </section>

        <section className="blog-section section-wrap" id="blog">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / Blog</p>
              <h2>Ideas to explore</h2>
            </div>
            <p className="section-note">
              Topics inspired by the products and engineering challenges I&apos;ve
              worked on.
            </p>
          </div>
          <div className="post-list">
            {posts.map((post) => (
              <article className="post" key={post.title}>
                <span className="post-category">{post.category}</span>
                <div className="post-main">
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                </div>
                <span className="post-status">Draft idea</span>
              </article>
            ))}
          </div>
          <p className="blog-note">These are suggested topics, not published articles yet.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-wrap">
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s build<br /><em>something useful.</em></h2>
            <a className="button button-light" href="mailto:anurag.audichya@gmail.com">
              anurag.audichya@gmail.com <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#top">anurag<span>audichya</span>.</a>
        <p>&copy; 2026 Anurag Audichya</p>
        <a className="back-top" href="#top">Back to top &uarr;</a>
      </footer>

      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => setActiveProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActiveProject(null)
        }}
      >
        {activeProject && (
          <div className="dialog-content">
            <div className="dialog-header">
              <p className="eyebrow">
                PROJECT {activeProject.number} / {activeProject.period}
              </p>
              <button
                type="button"
                className="dialog-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                &times;
              </button>
            </div>
            <h2 id="project-dialog-title">{activeProject.name}</h2>
            <p className="dialog-role">{activeProject.role}</p>
            <p className="dialog-overview">{activeProject.description}</p>
            <h3 className="dialog-section-heading">What I worked on</h3>
            <ul className="dialog-contributions">
              {activeProject.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            <h3 className="dialog-section-heading">Technology</h3>
            <div className="dialog-tech-stack">
              {activeProject.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}

export default App
