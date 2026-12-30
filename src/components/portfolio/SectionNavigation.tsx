"use client";

import { useEffect, useState } from "react";

const sectionIds = ["work", "experience", "about", "contact"] as const;

export function SectionNavigation() {
  const [currentSection, setCurrentSection] = useState<string | null>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (current) setCurrentSection(current.target.id);
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      {sectionIds.map((id) => (
        <a href={`#${id}`} aria-current={currentSection === id ? "location" : undefined} key={id}>
          {id[0].toUpperCase() + id.slice(1)}
        </a>
      ))}
    </nav>
  );
}
