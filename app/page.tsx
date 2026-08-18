"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // =========================
      // HERO ENTRANCE
      // =========================

      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-greeting",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
        }
      )
        .fromTo(
          ".hero-name",
          {
            y: 50,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .fromTo(
          ".hero-role",
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .fromTo(
          ".hero-bottom",
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.4,
          },
          "-=0.15"
        );

      // =========================
      // INTRO REVEAL
      // =========================

      gsap.fromTo(
        ".intro-text",
        {
          y: 80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".intro-section",
            start: "top 75%",
          },
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main>
      {/* =========================
          HERO
      ========================= */}

      <section className="hero" ref={heroRef}>
        <div className="hero-content">
          <p className="hero-greeting">
            Hello, I'm
          </p>

          <h1 className="hero-name">
            Anagha S Menon
          </h1>

          <p className="hero-role">
            Software Engineer <span>|</span> Occasional Dancer
          </p>
        </div>

        <div className="hero-bottom">
          <span></span>
          <span>↓</span>
        </div>
      </section>

      {/* =========================
          INTRO
      ========================= */}

      <section className="intro-section">
        <div className="intro-text">
          <p>
            Things I've made, played around with, or kept working on until
            they became real, with the
            occasional disappearance to dance.
          </p>
        </div>
      </section>
    </main>
  );
}