import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Erwin Gamalong — Full-stack developer & technical support",
  description: "Selected full-stack development, technical writing, and IT support work by Erwin Gamalong, based in the Philippines.",
  keywords: ["Erwin Gamalong", "Full-stack developer", "Technical support", "Laravel", "Angular", "React"],
  openGraph: {
    title: "Erwin Gamalong — Selected work",
    description: "Full-stack development, technical writing, and hands-on IT support.",
    type: "website",
    siteName: "Erwin Gamalong",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erwin Gamalong — Selected work",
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
