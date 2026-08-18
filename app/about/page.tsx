"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-label",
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
        ".about-text h1",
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

      gsap.utils
        .toArray<HTMLElement>(".about-text p")
        .forEach((paragraph) => {
          gsap.fromTo(
            paragraph,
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
                trigger: paragraph,
                start: "top 80%",
              },
            }
          );
        });

      gsap.fromTo(
        ".about-image",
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
            trigger: ".about-image",
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="about-page">

      <section className="about-content">

        <div className="about-label">
          
        </div>

        <div className="about-main">

          <div className="about-text">

            <h1>
              The human behind the scenes
            </h1>

            <p>
              Hi, I'm Anagha. I'm a Malayali and I like making things, whether that's something on a screen or something I can hold in my hands. 
              I spend most of my time somewhere between software, AI/ML, and little ideas that 
              I couldn't leave alone. I also dance, make things out of air-dry clay, and occasionally start something just because I wondered if I could.
            </p>

            <p>
              I like the feeling of taking something from "this could be cool" to "oh I actually made this." Some things turn into proper projects, some stay as tiny experiments, and some probably deserve to be left in the folder where they currently live. I like all of them for different reasons.
            </p>

            <p>
              This website is a little collection of those things, the projects I've worked on, the things I've learned, and the pieces that felt worth keeping. It's also a record of the things I've been interested in at different points, which means it will probably change quite a bit over time.
            </p>

            <p>
              I'm still figuring out what I want to build next, which is probably the fun part. For now, this is a place to keep track of what I've made, what I'm learning, and whatever I decide to make next. And if you find something here interesting, feel free to stick around. There might be something new the next time you visit.
            </p>

          </div>

          <div className="about-image">
            <img src="/anuu.jpeg" alt="The person behind the code" />
            <figcaption>Fig. 1 - The human behind the scenes</figcaption>
          </div>

        </div>

      </section>

    </main>
  );
}