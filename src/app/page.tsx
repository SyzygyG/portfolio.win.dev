import Image from "next/image";

import { FooterYear } from "@/components/layout/FooterYear";
import { ProjectRouteMap } from "@/components/portfolio/ProjectRouteMap";
import { portfolio } from "@/data/portfolio";

export default function Page() {
  const lead = portfolio.projects[0];

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Erwin Gamalong, home">
          <span className="wordmark__seal" aria-hidden="true">EG</span>
          <span>ERWIN GAMALONG</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="resume-link" href={portfolio.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="location-label">{portfolio.location}</p>
              <h1 id="hero-title">Erwin<br /><span>Gamalong</span></h1>
              <p className="hero-role">{portfolio.title}</p>
              <p className="hero-intro">{portfolio.introduction}</p>
              <a className="route-action" href="#work">
                <span className="route-action__marker" aria-hidden="true" />
                {portfolio.copy.heroAction}
              </a>
            </div>

            <ProjectRouteMap
              stops={portfolio.routeStops}
              leadImage={lead.image}
              leadImageAlt={lead.imageAlt}
            />
          </div>

          <div className="hero-foot">
            <span>{portfolio.copy.routeSummary}</span>
            <a href="#work">{portfolio.copy.routeContinue}</a>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-lead">
            <h2 id="work-title">{portfolio.copy.workTitle}</h2>
            <p>{portfolio.copy.workLead}</p>
          </div>

          <div className="project-route">
            {portfolio.projects.map((project, index) => (
              <article
                className={"project-stop project-stop--" + (index === 0 ? "lead" : "second")}
                id={project.id}
                key={project.id}
              >
                <div className="project-stop__index" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i />
                </div>
                <div className="project-stop__copy">
                  <p className="project-stop__kind">{project.kind}</p>
                  <h3>{project.name}</h3>
                  <p className="project-stop__description">{project.description}</p>
                  <ul className="project-stack" aria-label={project.name + " tools and methods"}>
                    {project.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                    {project.linkLabel}
                  </a>
                </div>
                <a
                  className="project-stop__image"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={project.linkLabel + " (opens in a new tab)"}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 760px) 92vw, 51vw"
                  />
                  <span className="image-caption">{project.kind}</span>
                </a>
              </article>
            ))}
          </div>

          <aside className="evidence-strip" aria-label="Project evidence">
            <p className="evidence-strip__title">{portfolio.copy.evidenceTitle}</p>
            {portfolio.proof.map((item) => (
              <div className="evidence-point" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </aside>
        </section>

        <section className="experience-section" id="experience" aria-labelledby="experience-title">
          <div className="experience-heading">
            <h2 id="experience-title">{portfolio.copy.experienceTitle}</h2>
            <p>{portfolio.copy.experienceLead}</p>
          </div>
          <div className="experience-route">
            {portfolio.experience.map((item) => (
              <article className="experience-stop" id={item.id} key={item.id}>
                <div className="experience-stop__marker" aria-hidden="true"><span /></div>
                <p className="experience-stop__date">{item.date}</p>
                <div className="experience-stop__copy">
                  <h3>{item.role}</h3>
                  <p className="experience-stop__org">{item.org}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="capabilities-section" aria-labelledby="capabilities-title">
          <div className="capabilities-heading">
            <h2 id="capabilities-title">{portfolio.copy.capabilitiesTitle}</h2>
          </div>
          <div className="capability-routes">
            {portfolio.capabilities.map((group, index) => (
              <div className={"capability-route capability-route--" + (index + 1)} key={group.name}>
                <h3>{group.name}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-copy">
            <h2 id="about-title">{portfolio.copy.aboutTitle}</h2>
            <p>{portfolio.about}</p>
            <p className="education-line">{portfolio.copy.education}</p>
          </div>
          <div className="about-ticket" aria-label="Personal note">
            <span>OFF THE ROUTE</span>
            <strong>{portfolio.copy.personalLabel}</strong>
            <small>{portfolio.copy.personalDetail}</small>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <h2 id="contact-title">{portfolio.copy.contactTitle}</h2>
            <p>{portfolio.copy.contactLead}</p>
          </div>
          <div className="contact-actions">
            <a className="contact-email" href={"mailto:" + portfolio.email}>{portfolio.email}</a>
            <a className="contact-phone" href={portfolio.phoneHref}>{portfolio.phone}</a>
            <div className="contact-socials">
              {portfolio.socials.map((social) => (
                <a href={social.href} key={social.label} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top">
          <span className="wordmark__seal" aria-hidden="true">EG</span>
          <span>ERWIN GAMALONG</span>
        </a>
        <p><span>&copy;</span> <FooterYear /> Made with care in the Philippines.</p>
        <a href="#top">Back to the start</a>
      </footer>
    </>
  );
}
