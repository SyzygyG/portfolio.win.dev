import Image from "next/image";

import type { PortfolioRouteStop } from "@/types/portfolio";

type ProjectRouteMapProps = {
  stops: readonly PortfolioRouteStop[];
  leadImage: string;
  leadImageAlt: string;
};

export function ProjectRouteMap({ stops, leadImage, leadImageAlt }: ProjectRouteMapProps) {
  const [lead, second, third] = stops;

  return (
    <section className="route-map" aria-label="Routes through selected work">
      <svg className="route-map__drawing" viewBox="0 0 1400 470" aria-hidden="true" focusable="false">
        <path className="route-map__line route-map__line--blue" d="M35 329 C176 329 172 186 329 186 S525 329 673 329 S852 190 1018 190 S1180 285 1365 285" />
        <path className="route-map__line route-map__line--pink" d="M329 186 C440 73 577 77 716 80 S954 84 1018 190" />
        <path className="route-map__line route-map__line--cyan" d="M673 329 C825 429 984 414 1110 351 S1284 286 1365 285" />
        <circle className="route-map__dot route-map__dot--blue" cx="329" cy="186" r="12" />
        <circle className="route-map__dot route-map__dot--pink" cx="1018" cy="190" r="12" />
        <circle className="route-map__dot route-map__dot--cyan" cx="673" cy="329" r="12" />
        <circle className="route-map__dot route-map__dot--yellow" cx="1365" cy="285" r="12" />
      </svg>

      <nav className="route-map__stops" aria-label="Work and experience stops">
        {lead && (
          <a className="route-stop route-stop--lead" href={lead.href}>
            <span className="route-stop__meta"><span>{lead.number} / {lead.label}</span><span>START HERE</span></span>
            <span className="route-stop__image">
              <Image src={leadImage} alt={leadImageAlt} fill priority sizes="(max-width: 760px) 88vw, 38vw" />
            </span>
            <strong>{lead.title}</strong>
            <small>{lead.detail}</small>
          </a>
        )}
        {second && (
          <a className={"route-stop route-stop--" + second.color} href={second.href}>
            <span className="route-stop__meta"><span>{second.number} / {second.label}</span><span>TRANSFER</span></span>
            <strong>{second.title}</strong>
            <small>{second.detail}</small>
          </a>
        )}
        {third && (
          <a className={"route-stop route-stop--" + third.color} href={third.href}>
            <span className="route-stop__meta"><span>{third.number} / {third.label}</span><span>TEAM LINE</span></span>
            <strong>{third.title}</strong>
            <small>{third.detail}</small>
          </a>
        )}
      </nav>
    </section>
  );
}
