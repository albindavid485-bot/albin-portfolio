
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Code2,
  Layers3,
  Database,
  BriefcaseBusiness,
  ExternalLink
} from 'lucide-react';

import './styles.css';

const skills = [
  {
    title: 'Frontend',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap']
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs']
  },
  {
    title: 'Database',
    items: ['MongoDB', 'MySQL', 'SQL']
  },
  {
    title: 'Tools & concepts',
    items: ['Git & GitHub', 'OOP', 'DSA', 'Debugging']
  }
];

const projects = [
  {
    number: '01',
    name: 'EcoExchange',
    type: 'MERN Stack · Ongoing',
    description:
      'A waste marketplace that connects users with recycling companies. Users can list waste for sale, companies can purchase listings and offer recycled-material products.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    status: 'In development'
  },
  {
    number: '02',
    name: 'AutoFix Hub',
    type: 'Web + Android · Service platform',
    description:
      'A vehicle service platform that helps vehicle owners discover and book maintenance services through a web application and Android app.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Django', 'Flutter', 'MySQL'],
    status: 'Project'
  },
  {
    number: '03',
    name: 'PetroZap',
    type: 'Fuel delivery · Web platform',
    description:
      'A fuel-on-demand platform designed to help customers request fuel delivery at their preferred location, with an admin module and fuel updates.',
    tags: ['React', 'JavaScript', 'Node.js', 'PHP', 'MySQL'],
    status: 'Project'
  }
];

function App() {
  return (
    <>
      <header className="header">
        <a className="brand" href="#home">
          <span className="brand-mark">A</span> ALBIN
          <span className="brand-dot">.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </nav>

        <a className="nav-contact" href="#contact">
          Let's talk <ArrowUpRight size={16} />
        </a>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" />
              OPEN TO OPPORTUNITIES
            </div>

            <p className="eyebrow">MERN STACK DEVELOPER</p>

            <h1>
              Building useful
              <br />
              things for the <span>web.</span>
            </h1>

            <p className="hero-text">
              I'm Albin David, a full-stack developer focused on creating
              responsive interfaces and reliable web applications with modern
              JavaScript technologies.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="button secondary" href="#contact">
                Get in touch
              </a>
            </div>

            <div className="hero-location">
              <MapPin size={15} />
              Alappuzha, Kerala, India
              <span className="location-separator">/</span>
              Open to relocating
            </div>
          </div>

          <div className="hero-visual" aria-label="Developer-themed illustration">
            <div className="orb orb-one" />
            <div className="orb orb-two" />

            <div className="code-window">
              <div className="window-bar">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>developer.js</span>
                <span className="window-status">●</span>
              </div>

              <div className="code-content">
                <div>
                  <span className="line-no">01</span>
                  <span className="syntax-purple">const</span>{' '}
                  <span className="syntax-blue">developer</span> = {'{'}
                </div>

                <div>
                  <span className="line-no">02</span>
                  &nbsp;name: <span className="syntax-green">"Albin David"</span>,
                </div>

                <div>
                  <span className="line-no">03</span>
                  &nbsp;role:{' '}
                  <span className="syntax-green">"MERN Developer"</span>,
                </div>

                <div>
                  <span className="line-no">04</span>
                  &nbsp;stack: [<span className="syntax-green">"React"</span>,
                </div>

                <div>
                  <span className="line-no">05</span>
                  &nbsp;&nbsp; <span className="syntax-green">"Node.js"</span>,{' '}
                  <span className="syntax-green">"MongoDB"</span>],
                </div>

                <div>
                  <span className="line-no">06</span>
                  &nbsp;build:{' '}
                  <span className="syntax-orange">(ideas) =&gt;</span> projects
                </div>

                <div>
                  <span className="line-no">07</span> {'}'}
                </div>

                <div className="code-cursor">
                  <span className="line-no">08</span>
                  <span className="cursor" />
                </div>
              </div>

              <div className="window-footer">
                <span>
                  <span className="green-dot" /> JavaScript
                </span>
                <span>UTF-8</span>
              </div>
            </div>

            <div className="floating-card card-stack">
              <Code2 size={18} />
              <div>
                <strong>Full-stack</strong>
                <small>Frontend + Backend</small>
              </div>
            </div>

            <div className="floating-card card-db">
              <Database size={18} />
              <div>
                <strong>MongoDB</strong>
                <small>Data & APIs</small>
              </div>
            </div>

            <div className="hero-index">
              01 <span>/ 04</span>
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section className="section-wrap about-section" id="about">
          <div className="section-label">
            <span>01</span> ABOUT ME
          </div>

          <div className="about-grid">
            <h2>
              Curious by nature.
              <br />
              <span>Developer by choice.</span>
            </h2>

            <div className="about-body">
              <p>
                I'm a Bachelor of Computer Applications graduate with hands-on
                experience building web applications using the MERN stack. I
                enjoy turning ideas into clean, practical digital experiences.
              </p>

              <p>
                During my internship at SMEC Technologies, I worked with React
                components, REST APIs, backend functionality and MongoDB. I'm
                eager to keep learning, contribute to a development team and
                grow as a full-stack engineer.
              </p>

              <div className="about-highlights">
                <div>
                  <strong>2023–2026</strong>
                  <small>BCA studies</small>
                </div>

                <div>
                  <strong>SMEC</strong>
                  <small>MERN internship</small>
                </div>

                <div>
                  <strong>Full-stack</strong>
                  <small>Career focus</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section-wrap skills-section" id="skills">
          <div className="section-label">
            <span>02</span> SKILLS & TECHNOLOGIES
          </div>

          <div className="section-heading">
            <h2>Tools I work with.</h2>
            <p>Technologies I've used in projects and development practice.</p>
          </div>

          <div className="skills-grid">
            {skills.map((group, i) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-icon">
                    {i === 0 ? (
                      <Layers3 size={20} />
                    ) : i === 1 ? (
                      <Code2 size={20} />
                    ) : i === 2 ? (
                      <Database size={20} />
                    ) : (
                      <BriefcaseBusiness size={20} />
                    )}
                  </span>

                  <span className="skill-number">0{i + 1}</span>
                </div>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section-wrap projects-section" id="projects">
          <div className="section-label">
            <span>03</span> SELECTED PROJECTS
          </div>

          <div className="section-heading project-heading">
            <h2>
              Ideas turned into
              <br />
              <span>applications.</span>
            </h2>

            <p>
              A selection of projects I've built or am currently developing.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-row" key={project.name}>
                <div className="project-number">{project.number}</div>

                <div className="project-main">
                  <div className="project-meta">{project.type}</div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="project-side">
                  <span className="project-status">{project.status}</span>

                  <span className="project-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section-wrap experience-section" id="experience">
          <div className="section-label">
            <span>04</span> EXPERIENCE & EDUCATION
          </div>

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-date">INTERNSHIP</div>

              <div className="timeline-content">
                <span className="timeline-marker" />

                <h3>MERN Stack Developer Intern</h3>

                <div className="timeline-company">SMEC Technologies</div>

                <p>
                  Contributed to full-stack web application development,
                  created reusable React UI components, integrated REST APIs,
                  worked with MongoDB and participated in debugging and
                  testing.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-date">2023 — 2026</div>

              <div className="timeline-content">
                <span className="timeline-marker" />

                <h3>Bachelor of Computer Applications</h3>

                <div className="timeline-company">
                  SNGM Arts and Science College, Thuravoor
                </div>

                <p>
                  Built a foundation in programming, software development and
                  computer science concepts.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="section-label">
              <span>05</span> CONTACT
            </div>

            <div className="contact-content">
              <p className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</p>

              <h2>
                Let's build something
                <br />
                <span>worthwhile.</span>
              </h2>

              <p className="contact-text">
                I'm interested in full-stack developer opportunities and ready
                to join. Feel free to reach out.
              </p>

              <a
                className="button primary contact-button"
                href="mailto:albindavid485@gmail.com"
              >
                Send me an email <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-details">
              <a href="mailto:albindavid485@gmail.com">
                <Mail size={17} />
                albindavid485@gmail.com
              </a>

              <a href="tel:+917356656761">
                <Phone size={17} />
                +91 7356656761
              </a>

              <a
  href="https://www.linkedin.com/in/albin-david4455"
  target="_blank"
  rel="noreferrer"
>
  <ExternalLink size={17} />
  LinkedIn
  <ExternalLink size={13} />
</a>

              <a
                href="https://github.com/albindavid485-bot"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={17} />
                GitHub
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">A</span> ALBIN
          <span className="brand-dot">.</span>
        </a>

        <p>Designed & built by Albin David</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
