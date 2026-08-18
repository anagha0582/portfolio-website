"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "XAI-Enabled Multimodal Violence Detection",
    category: "AI / Machine Learning",
    year: "2026",
    link: "https://github.com/anagha0582/XAI-Audio-Visual",
  },
  {
    number: "02",
    title: "Multimodal Action Recognition",
    category: "AI / Machine Learning",
    year: "2025",
    link: "https://github.com/anagha0582/Multi-Modal-Action-Recognition",
  },
  {
    number: "03",
    title: "SafeHer",
    category: "Web / Full Stack",
    year: "2025",
    link: "https://safe-her-ivory.vercel.app/",
  },
  {
    number: "04",
    title: "Memory Tiles",
    category: "Game",
    year: "2025",
    link: "https://mem-game-pi.vercel.app/",
  },
  {
    number: "05",
    title: "Landsat Data Portal",
    category: "Web / Full Stack",
    year: "2024",
    link: "https://github.com/anagha0582/landsat_nasa",
  },
];

export default function Projects() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".projects-page-heading",
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".projects-page-heading",
            start: "top 80%",
          },
        }
      );

      gsap.utils
        .toArray<HTMLElement>(".project-item")
        .forEach((project, index) => {
          gsap.fromTo(
            project,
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
                trigger: project,
                start: "top 80%",
              },
            }
          );
        });

      gsap.utils
        .toArray<HTMLElement>(".project-number")
        .forEach((number) => {
          gsap.fromTo(
            number,
            {
              opacity: 0,
            },
            {
              opacity: 1,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: number,
                start: "top 80%",
              },
            }
          );
        });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="projects-page">

      {/* =========================
          PAGE HEADING
      ========================= */}

      <section className="projects-page-header">

        <div className="projects-page-heading">
          <h1>
            Projects
          </h1>
        </div>

      </section>


      {/* =========================
          PROJECT LIST
      ========================= */}

      <section className="projects-section">

        <div className="projects-list">

          {projects.map((project) => (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-item"
              key={project.number}
            >

              <div className="project-number" style={{ opacity: 0 }}>
                {project.number}
              </div>

              <div className="project-info">

                <h2 className="project-title">
                  {project.title}
                </h2>

                <div className="project-meta">

                  <span>
                    {project.category}
                  </span>

                  <span>
                    {project.year}
                  </span>

                </div>

              </div>

              <div className="project-arrow">
                ↗
              </div>

            </a>
          ))}

        </div>

      </section>

    </main>
  );
}