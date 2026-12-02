import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
});

const title = "Shyam Sreedher K | Python Full Stack Developer";
const description =
  "Portfolio of Shyam Sreedher K, a Python Full Stack Developer building responsive, scalable web applications with Django, React, Next.js and TypeScript.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Shyam Sreedher K",
    "Python Full Stack Developer",
    "Django",
    "React",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "web developer portfolio",
  ],
  authors: [{ name: "Shyam Sreedher K" }],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${plex.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
