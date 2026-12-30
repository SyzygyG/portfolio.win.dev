export type PortfolioRouteStop = {
  number: string;
  label: string;
  title: string;
  detail: string;
  href: string;
  color: "blue" | "pink" | "cyan";
};

export type ProjectPreviewKind = "hytec-tour" | "qcu-journals";

export type PortfolioCapabilityGroup = {
  name: string;
  groups: readonly {
    name: string;
    items: readonly string[];
  }[];
};

export type PortfolioPageCopy = {
  heroAction: string;
  routeContinue: string;
  workTitle: string;
  workLead: string;
  experienceTitle: string;
  experienceLead: string;
  capabilitiesTitle: string;
  aboutTitle: string;
  education: string;
  personalLabel: string;
  contactTitle: string;
  contactLead: string;
};
