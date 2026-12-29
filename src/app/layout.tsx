import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Erwin Gamalong | Full-stack development, technical writing & IT support",
  description:
    "Explore Erwin Gamalong's project work across full-stack development, CMS workflows, technical writing, and hands-on IT support.",
  keywords: [
    "Erwin Gamalong",
    "Full-stack development",
    "Technical writing",
    "IT support",
    "Laravel",
    "Angular",
    "React",
  ],
  openGraph: {
    title: "Erwin Gamalong | Selected work",
    description: "Full-stack development, technical writing, and hands-on IT support.",
    type: "website",
    siteName: "Erwin Gamalong",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erwin Gamalong | Selected work",
    description: "Full-stack development, technical writing, and hands-on IT support.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
