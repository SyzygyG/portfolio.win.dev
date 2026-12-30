import { FooterYear } from "@/components/layout/FooterYear";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";
import { ProjectRouteMap } from "@/components/portfolio/ProjectRouteMap";
import { SectionNavigation } from "@/components/portfolio/SectionNavigation";
import { portfolio } from "@/data/portfolio";
import Image from "next/image";

export default function Page() {
  const lead = portfolio.projects[0];

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Erwin Gamalong, home">
          <span className="wordmark__seal" aria-hidden="true">EG</span>
          <span>ERWIN GAMALONG</span>
        </a>
        <SectionNavigation />
        <a className="resume-link" href={portfolio.resume}>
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
              leadPreview={lead.preview}
            />
          </div>

          <div className="hero-foot">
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
                  <a className="project-link" href={project.href}>
                    {project.linkLabel}
                  </a>
                </div>
                <a
                  className="project-stop__preview-link"
                  href={project.href}
                  aria-label={project.linkLabel}
                >
                  <ProjectPreview
                    className="project-stop__preview"
                    kind={project.preview}
                  />
                </a>
              </article>
            ))}
          </div>

          <aside className="evidence-strip" aria-label="Project evidence">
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
                <div className="capability-route__groups">
                  {group.groups.map((subgroup) => (
                    <div className="capability-route__group" key={subgroup.name}>
                      <h4>{subgroup.name}</h4>
                      <ul>{subgroup.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  ))}
                </div>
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
          <figure className="about-art">
            {/* User-provided artwork cropped to a silhouette; commercial use and no attribution are confirmed. */}
            <Image
              src="/images/personal-miku-silhouette.png"
              alt={portfolio.copy.personalLabel}
              width={790}
              height={330}
              sizes="(max-width: 760px) 220px, 270px"
              unoptimized
            />
          </figure>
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
                <a href={social.href} key={social.label}>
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
