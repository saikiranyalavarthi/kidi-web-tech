"use client";

import React, { useState } from "react";
import "./OrbitShowcase.css";

const projects = [
  {
    number: "01",
    title: "Website Development",
    category: "Business Website",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=90",
    href: "/website-development-services",
  },
  {
    number: "02",
    title: "Creative UI/UX",
    category: "Web Design",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200&q=90",
    href: "/services/web-development-company-hyderabad",
  },
  {
    number: "03",
    title: "E-Commerce Experience",
    category: "Online Store",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=90",
    href: "/ecommerce-development-services",
  },
  {
    number: "04",
    title: "Digital Growth",
    category: "SEO & Marketing",
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&q=90",
    href: "/digital-marketing",
  },
  {
    number: "05",
    title: "Future Technology",
    category: "AI & Automation",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=90",
    href: "/ai-automation",
  },
];

export default function OrbitShowcase() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="kw-orbit-section">
      {/* SECTION TITLE */}

      <div className="kw-orbit-heading">
        <span>OUR CREATIVE WORK</span>

        <h2>
          Explore Our <strong>Digital Universe.</strong>
        </h2>

        <p>
          Discover digital experiences, innovative websites and creative
          solutions built by KIDIWEBTECH.
        </p>
      </div>

      {/* ORBIT FRAME */}

      <div
        className={`kw-orbit-frame ${paused ? "is-paused" : ""}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        {/* TOP LABEL */}

        <div className="kw-orbit-top-label">
          <span className="kw-orbit-live-dot" />
          KIDIWEBTECH / DIGITAL SHOWCASE
        </div>

        {/* 3D ORBIT */}

        <div className="kw-orbit-scene">
          <div className="kw-orbit-ring">
            {projects.map((project, index) => (
              <a
                href={project.href}
                key={project.number}
                className="kw-orbit-card"
                style={{
                  "--card-angle": `${index * (360 / projects.length)}deg`,
                  "--card-index": index,
                }}
                aria-label={`Explore ${project.title}`}
              >
                {/* WEBSITE PREVIEW IMAGE */}

                <div className="kw-orbit-image">
                  <img src={project.image} alt={project.title} loading="lazy" />

                  <div className="kw-orbit-image-shade" />

                  <span className="kw-orbit-card-number">{project.number}</span>

                  <div className="kw-orbit-card-content">
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>

                  <span className="kw-orbit-open">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* FRAME BOTTOM */}

        <div className="kw-orbit-frame-bottom">
          <span>Orbit Showcase</span>
          <span className="kw-orbit-counter">3D EXPERIENCE</span>
        </div>
      </div>

      {/* OUTSIDE CAPTION */}

      <div className="kw-orbit-caption">
        <div>
          <h3>Orbit Showcase</h3>
          <p>3D Digital Experiences</p>
        </div>

        <a href="/portfolio">
          View All Projects <span>↗</span>
        </a>
      </div>
    </section>
  );
}
