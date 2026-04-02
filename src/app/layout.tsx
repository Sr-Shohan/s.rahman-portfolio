import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shohanur Rahman | QA Engineer & Aspiring Lecturer",
  description:
    "Portfolio of Shohanur Rahman — Certified Scrum Developer, QA Engineer with 4+ years of experience, and aspiring university lecturer passionate about teaching and quality engineering.",
  keywords: [
    "Shohanur Rahman",
    "QA Engineer",
    "Lecturer",
    "Certified Scrum Developer",
    "Software Testing",
    "Portfolio",
  ],
  authors: [{ name: "Shohanur Rahman" }],
  openGraph: {
    title: "Shohanur Rahman | QA Engineer & Aspiring Lecturer",
    description:
      "Portfolio of Shohanur Rahman — Certified Scrum Developer, QA Engineer, and aspiring university lecturer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
