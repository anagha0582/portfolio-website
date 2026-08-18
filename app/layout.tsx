"use client";

import { useLayoutEffect, useRef } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import gsap from "gsap";
import Footer from "./components/Footer";
import "./globals.css";

// export const metadata: Metadata = {
//   title: "Anagha S Menon",
//   description: "Software Engineer | Occasional Dancer",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nav-link",
        {
          scale: 0.8,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.1,
        }
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <html lang="en">
      <body>
        <nav className="navbar" ref={navRef}>
          <Link href="/" className="nav-logo">
            Made by Anagha
          </Link>

          <div className="nav-divider"></div>

          <div className="nav-links">
            <Link href="/projects" className="nav-link">
              Projects
            </Link>

            <Link href="/about" className="nav-link">
              About
            </Link>

            <Link href="/now" className="nav-link">
              Now
            </Link>
          </div>
        </nav>

        {children}

        <Footer />
      </body>
    </html>
  );
}