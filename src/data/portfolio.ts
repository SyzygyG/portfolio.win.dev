export const portfolio = {
  email: "gamalonggamalielerwin@gmail.com",
  proof: [
    { value: "≈100", label: "rooms in the initial Hytec tour" },
    { value: "39K+", label: "Google Search impressions in six months" },
    { value: "5+", label: "student teams across four academic years" },
  ],
  projects: [
    {
      name: "Hytec Power virtual tour + CMS",
      kind: "Full-stack development / technical writing",
      description: "An extensible 3D tour and content system planned around roughly 100 initial rooms, with branch, leaf, scene, point-of-interest, and model management. I also documented the workflows and provided day-to-day first-line support.",
      stack: ["Laravel", "Angular", "Photo Sphere Viewer", "3D models"],
      image: "/images/projects/hytec-virtual-tour.png",
      imageAlt: "A classroom scene inside the Hytec Power interactive virtual tour",
      href: "https://virtual-tour.e-hytec.dev/tour",
    },
    {
      name: "QCU Journals",
      kind: "Publishing workflow / technical assistance",
      description: "Configured Open Journal Systems workflows for submissions, peer review, publication, and DOI/indexing. Search Console work contributed to more than 39,000 impressions across 30+ countries within six months.",
      stack: ["PKP Open Journal Systems", "Google Search Console", "Workflow documentation"],
      image: "/images/projects/qcu-journals-preview.png",
      imageAlt: "Preview of the Quezon City University Journals website",
      href: "https://qcujournals.com/",
    },
  ],
  experience: [
    {
      date: "MAR — JUL 2026",
      role: "Independent Full-Stack Developer & Technical Writer",
      org: "Hytec Power Inc.",
      description: "Built the initial virtual-tour and CMS structure, wrote technical references and workflow diagrams, and handled daily L1 support through calls and chat.",
    },
    {
      date: "MAR — MAY 2026",
      role: "Full-Stack Developer",
      org: "Hytec Power Inc. / Corporate site & CMS",
      description: "Developed reusable UI and responsive layouts; documented component structure, data handling, CMS workflows, and content updates.",
    },
    {
      date: "SEP — OCT 2025",
      role: "Developer & Technical Assistant",
      org: "Quezon City University",
      description: "Supported OJS setup and publishing workflows, automated email templates and notifications, and assisted with search indexing and email support.",
    },
    {
      date: "2022 — 2026",
      role: "Project Lead & Technical Documentation",
      org: "Student software projects",
      description: "Led 5+ student teams over four academic years through requirements, delegation, programming, integration, documentation, and progress tracking.",
    },
  ],
  capabilities: [
    { name: "Build", items: ["React", "Angular", "Node.js", "PHP / Laravel", "Python", "HTML / CSS", "REST APIs"] },
    { name: "Data & delivery", items: ["MySQL", "MongoDB", "Firebase", "Git / GitHub", "Vercel", "Railway", "Render"] },
    { name: "Systems & teams", items: ["Technical documentation", "Workflow diagrams", "Hardware / software support", "Troubleshooting", "Requirements coordination"] },
  ],
  about: "I like work where the technical pieces and the human handoffs both matter. I’ve built web features, explained systems in diagrams and guides, and helped people get unstuck when hardware or software gets in the way. Outside work, I’m a Hatsune Miku fan; she earns one small place in the page, not the whole stage.",
} as const;
