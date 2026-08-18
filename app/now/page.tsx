"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const nowSections = [
  {
    title: "BUILDING",
    items: ["Portfolio", "Minesweeper Clone", "Other Side Projects"],
  },
  {
    title: "LEARNING",
    items: ["React.js", "Node.js", "Django", "Animation"],
  },
  {
    title: "ART",
    items: ["Air-dry Clay", "Drawing", "Dancing"],
  },
  {
    title: "CURRENTLY INTO",
    items: ["Law and Order SVU", "Ted Lasso", "Whatever has my attention this week"],
  },
];

export default function Now() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".now-heading",
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".now-subtitle",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      gsap.utils
        .toArray<HTMLElement>(".now-section")
        .forEach((section) => {
          gsap.fromTo(
            section,
            {
              y: 80,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
              },
            }
          );
        });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="now-page">
      <section className="now-content">
        <div className="now-label">
          
        </div>

        <h1 className="now-heading">
          A small snapshot of what I'm up to lately.
        </h1>

        <p className="now-subtitle">
          This will probably change, but that's kind of the point.
        </p>

        <div className="now-sections">
          {nowSections.map((section) => (
            <div key={section.title} className="now-section">
              <h2 className="now-section-title">
                {section.title}
              </h2>

              <div className="now-divider"></div>

              <div className="now-items">
                {section.items.map((item) => (
                  <div key={item} className="now-item">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
