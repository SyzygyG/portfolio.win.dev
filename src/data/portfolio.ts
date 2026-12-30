import type { PortfolioCapabilityGroup, PortfolioPageCopy, PortfolioRouteStop } from "@/types/portfolio";

export const portfolio = {
  name: "Erwin Gamalong",
  location: "Caloocan City, Philippines",
  title: "Full-stack development, technical writing, and practical IT support.",
  introduction:
    "I build useful web systems, document how they work, and help people through the parts that get in the way.",
  copy: {
    heroAction: "Start at the first stop",
    routeSummary: "Three routes through the same work",
    routeContinue: "Continue to selected projects",
    workTitle: "The work, with the useful details attached.",
    workLead: "What shipped, what I owned, and the systems around the interface.",
    evidenceTitle: "Proof points / in context",
    experienceTitle: "Different stops. Connected responsibilities.",
    experienceLead: "Development, documentation, and hands-on support have been parts of the same job.",
    capabilitiesTitle: "A toolkit that travels with the work.",
    aboutTitle: "Good work is a team sport.",
    education: "B.S. Information Technology / Quezon City University /\u00a02026",
    personalLabel: "Hatsune Miku fan",
    contactTitle: "Let's make the next part work better.",
    contactLead: "For software, IT support, technical writing, or coordination work.",
  } satisfies PortfolioPageCopy,
  email: "gamalonggamalielerwin@gmail.com",
  phone: "+63 950 827 0857",
  phoneHref: "tel:+639508270857",
  resume: "/documents/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/SyzygyG" },
    { label: "LinkedIn", href: "https://linkedin.com/in/gamalongerwin" },
  ],
  routeStops: [
    {
      number: "01",
      label: "HYTEC POWER",
      title: "Virtual tour + CMS",
      detail: "Development and documentation",
      href: "#project-hytec",
      color: "blue",
    },
    {
      number: "02",
      label: "QCU JOURNALS",
      title: "Publishing workflows",
      detail: "Journal software, documentation, and search",
      href: "#project-qcu",
      color: "pink",
    },
    {
      number: "03",
      label: "STUDENT PROJECTS",
      title: "Coordination + delivery",
      detail: "Five-plus teams across four years",
      href: "#experience-student-projects",
      color: "cyan",
    },
  ] satisfies readonly PortfolioRouteStop[],
  proof: [
    { value: "About 100", label: "rooms planned for the initial Hytec tour" },
    { value: "39K+", label: "Google Search impressions in six months" },
    { value: "5+", label: "student teams across four academic years" },
  ],
  projects: [
    {
      id: "project-hytec",
      name: "Hytec Power virtual tour + CMS",
      kind: "Full-stack development / technical writing",
      description:
        "An extensible 3D tour and content management system planned around roughly 100 initial rooms, with branch, leaf, scene, point-of-interest, and model management. I documented the workflows and helped users troubleshoot issues day to day.",
      stack: ["Laravel", "Angular", "Photo Sphere Viewer", "3D models"],
      image: "/images/projects/hytec-virtual-tour.png",
      imageAlt: "A classroom scene inside the Hytec Power interactive virtual tour",
      href: "https://virtual-tour.e-hytec.dev/tour",
      linkLabel: "Open the virtual tour",
    },
    {
      id: "project-qcu",
      name: "QCU Journals",
      kind: "Publishing workflow / technical assistance",
      description:
        "Configured Open Journal Systems workflows for submissions, peer review, publication, and digital object identifier (DOI) and indexing workflows. Search Console work contributed to more than 39,000 impressions across 30+ countries within six months.",
      stack: ["PKP Open Journal Systems", "Google Search Console", "Workflow documentation"],
      image: "/images/projects/qcu-journals-preview.png",
      imageAlt: "Preview of the Quezon City University Journals website",
      href: "https://qcujournals.com/",
      linkLabel: "Visit QCU Journals",
    },
  ],
  experience: [
    {
      id: "experience-hytec",
      date: "MAR - JUL 2026",
      role: "Independent Full-Stack Developer & Technical\u00a0Writer",
      org: "Hytec Power Inc.",
      description:
        "Built the initial virtual-tour and content management system structure, wrote technical references and workflow diagrams, and handled daily first-line support through calls and chat.",
    },
    {
      id: "experience-hytec-corporate",
      date: "MAR - MAY 2026",
      role: "Full-Stack Developer",
      org: "Hytec Power Inc. / Corporate site & CMS",
      description:
        "Developed reusable UI and responsive layouts; documented component structure, data handling, and content management workflows.",
    },
    {
      id: "experience-qcu",
      date: "SEP - OCT 2025",
      role: "Developer & Technical Assistant",
      org: "Quezon City University",
      description:
        "Supported Open Journal Systems setup and publishing workflows, automated email templates and notifications, and assisted with search indexing and email support.",
    },
    {
      id: "experience-student-projects",
      date: "2022 - 2026",
      role: "Project Lead & Technical Documentation",
      org: "Student software projects",
      description:
        "Led 5+ student teams over four academic years through requirements, delegation, programming, integration, documentation, and keeping projects on track.",
    },
  ],
  capabilities: [
    {
      name: "Build",
      groups: [
        { name: "Web interface", items: ["React", "Angular", "HTML and CSS"] },
        { name: "Application", items: ["Node.js", "PHP and Laravel", "Python"] },
        { name: "Integration", items: ["Web APIs (REST)"] },
      ],
    },
    {
      name: "Data & delivery",
      groups: [
        { name: "Data", items: ["MySQL", "MongoDB", "Firebase"] },
        { name: "Version control", items: ["Git / GitHub"] },
        { name: "Hosting", items: ["Vercel", "Railway", "Render"] },
      ],
    },
    {
      name: "Systems & teams",
      groups: [
        { name: "Documentation", items: ["Technical documentation", "Workflow diagrams"] },
        { name: "IT support", items: ["Hardware and software support", "Troubleshooting"] },
        { name: "Project work", items: ["Requirements coordination"] },
      ],
    },
  ] satisfies readonly PortfolioCapabilityGroup[],
  about:
    "I like work where the technical pieces and the human handoffs both matter. I have built web features, explained systems in diagrams and guides, and helped people get unstuck when hardware or software gets in the way.",
} as const;
