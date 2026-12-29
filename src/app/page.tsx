import Image from "next/image";

import { portfolio } from "@/data/portfolio";
import { FooterYear } from "@/components/layout/FooterYear";

export default function Page() {
  const lead = portfolio.projects[0];

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Erwin Gamalong, home">EG<span> / </span>WORKS</a>
        <nav aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="instrument-label"><span className="status-light" /> Caloocan City, Philippines <span className="label-divider">/</span> Open to opportunities</p>
            <h1 id="hero-title">I build useful<br /><span>things that work.</span></h1>
            <p className="hero-intro">I’m Erwin Gamalong — a full-stack developer and technical support practitioner who turns messy workflows into tools people can actually use.</p>
            <div className="hero-links">
              <a className="signal-button" href="#work">Explore the work <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="/documents/resume.pdf" target="_blank" rel="noreferrer">Resume <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-note"><span className="note-mark" aria-hidden="true"><i /><i /></span> Off the clock: Hatsune Miku fan.</p>
          </div>
          <a className="lead-project" href={lead.href} target="_blank" rel="noreferrer" aria-label="Open Hytec Power virtual tour">
            <div className="lead-project__top"><span>FIELD NOTE 001</span><span>HYTEC POWER INC. <b>↗</b></span></div>
            <div className="lead-project__image-wrap">
              <Image src={lead.image} alt={lead.imageAlt} fill priority sizes="(max-width: 850px) 100vw, 56vw" />
              <span className="image-index">3D / CMS</span>
            </div>
            <div className="lead-project__caption"><span>Virtual tour + content system</span><span>Open project ↗</span></div>
          </a>
          <div className="proof-strip" aria-label="Selected project experience">
            {portfolio.proof.map((item) => <div className="proof-item" key={item.value}><strong>{item.value}</strong><span>{item.label}</span></div>)}
          </div>
        </section>

        <section className="work-section section-frame" id="work" aria-labelledby="work-title">
          <div className="section-heading"><p className="instrument-label">Selected work / 2025—26</p><h2 id="work-title">Built for real workflows.</h2><p>Interfaces are only part of the job. I care about the content, handoffs, and systems that make them hold up.</p></div>
          <div className="work-list">
            {portfolio.projects.map((project, index) => (
              <article className="work-row" key={project.name}>
                <span className="work-index">0{index + 1}</span>
                <div><p className="work-kind">{project.kind}</p><h3>{project.name}</h3><p className="work-description">{project.description}</p><div className="work-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
                <div className="work-thumb"><Image src={project.image} alt="" fill sizes="(max-width: 760px) 0px, 16vw" /></div>
                <a className="row-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section" id="experience" aria-labelledby="experience-title">
          <div className="section-frame experience-layout">
            <div className="section-heading"><p className="instrument-label">Experience / in practice</p><h2 id="experience-title">From requirements<br />to the last detail.</h2><p>Development, documentation, and hands-on support have been parts of the same job.</p></div>
            <div className="timeline">
              {portfolio.experience.map((item) => <article className="timeline-item" key={`${item.org}-${item.role}`}><p className="timeline-date">{item.date}</p><div><h3>{item.role}</h3><p className="timeline-org">{item.org}</p><p className="timeline-copy">{item.description}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="capabilities-section section-frame" aria-labelledby="capabilities-title">
          <div className="section-heading"><p className="instrument-label">Working range</p><h2 id="capabilities-title">A practical toolkit.</h2></div>
          <div className="capability-list">{portfolio.capabilities.map((group) => <div className="capability-row" key={group.name}><h3>{group.name}</h3><p>{group.items.join("  /  ")}</p></div>)}</div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="section-frame about-layout"><p className="instrument-label">A little context</p><div><h2 id="about-title">Good work is a team sport.</h2><p>{portfolio.about}</p><p className="about-school">B.S. Information Technology <span>/</span> Quezon City University <span>/</span> 2026</p></div></div>
        </section>

        <section className="contact-section section-frame" id="contact" aria-labelledby="contact-title">
          <p className="instrument-label">End of the line / start a conversation</p><h2 id="contact-title">Have a real problem<br />to solve?</h2><a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email} <span aria-hidden="true">↗</span></a>
          <div className="contact-socials"><a href="https://github.com/SyzygyG" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/gamalongerwin" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="tel:+639508270857">+63 950 827 0857</a></div>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark" href="#top">EG<span> / </span>WORKS</a><p>© <FooterYear /> Erwin Gamalong. Made with care in the Philippines.</p><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
