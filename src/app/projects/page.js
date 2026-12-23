"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, Globe2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectsPage() {
  const [flippedCards, setFlippedCards] = useState({});

  const handleCardFlip = (slug) => {
    if (window.matchMedia("(hover: none)").matches) {
      setFlippedCards((prev) => ({
        ...prev,
        [slug]: !prev[slug],
      }));
    }
  };

  const projects = [
    {
      title: "AIFA Solutions Website",
      slug: "aifa-solutions-website",
      image: "/image6.jpg",
      link: "https://www.aifa.co.in/",
      category: "AI Film And Animation Company",
      tools: ["React JS", "Tailwind CSS", "Node JS", "MongoDB"],
      description:
        "A modern AI film and animation company website designed with a responsive interface, engaging visual sections, and a premium digital experience.",
      seoTitle: "AIFA Solutions Website Development | AI Film & Animation",
      seoDescription:
        "KIDIWEBTECH developed a modern responsive website for AIFA Solutions, an AI film and animation company, using React JS, Tailwind CSS, Node JS and MongoDB.",
      keywords:
        "AIFA Solutions website, AI film company website, animation company website, React website development",
    },

    {
      title: "Open Plots and Villas Website",
      slug: "open-plots-and-villas-website",
      image: "/image6.png",
      link: "https://www.openplotsandvillas.com/",
      category: "Real Estate Website",
      tools: ["Next.js", "React JS", "Tailwind CSS", "Supabase"],
      description:
        "A modern real estate website showcasing open plots, villas, and property investment opportunities with a responsive interface, property listings, and an intuitive user experience.",
      seoTitle:
        "Open Plots and Villas Website Development | Real Estate Website",
      seoDescription:
        "KIDIWEBTECH developed a modern, responsive real estate website for Open Plots and Villas, featuring property listings, open plots, villas, and an intuitive user experience.",
      keywords:
        "Open Plots and Villas website, real estate website development, open plots website, villas website, property listing website, Next.js website development",
    },

    {
      title: "Arka Aqua Tech",
      slug: "arka-aqua-tech",
      image: "/image7.jpg",
      link: "https://www.arkaquatech.com/",
      category: "Aquaculture Company",
      tools: ["Next JS", "Tailwind CSS", "MongoDB"],
      description:
        "Professional aquaculture company website featuring modern layouts, responsive design, product-focused sections, and a user-friendly digital experience.",
      seoTitle: "Arka Aqua Tech Website Development | Aquaculture Website",
      seoDescription:
        "KIDIWEBTECH developed a professional responsive website for Arka Aqua Tech with Next JS, Tailwind CSS and MongoDB for the aquaculture industry.",
      keywords:
        "Arka Aqua Tech website, aquaculture website development, aquaculture company website, Next JS website",
    },

    // {
    //   title: "Gurudeep AI Academy",
    //   slug: "gurudeep-ai-academy",
    //   image: "/image8.jpg",
    //   link: "https://www.gurudeepaiacademy.com/",
    //   category: "Educational Platform",
    //   tools: ["React JS", "Tailwind CSS", "Node JS"],
    //   description:
    //     "Modern educational platform designed for AI learning with responsive layouts, smooth animations, course-focused sections, and an engaging student experience.",
    //   seoTitle:
    //     "Gurudeep AI Academy Website | AI Education Platform Development",
    //   seoDescription:
    //     "KIDIWEBTECH created a responsive AI education website for Gurudeep AI Academy using React JS, Tailwind CSS and Node JS.",
    //   keywords:
    //     "Gurudeep AI Academy website, AI education website, online education platform, React JS development",
    // },
    // {
    //   title: "Dellve Website",
    //   slug: "dellve-website",
    //   image: "/image8.jpg",
    //   link: "https://dellve.in/",
    //   category: "Business Website",
    //   tools: ["Website Development", "Responsive Design", "SEO"],
    //   description:
    //     "A professional business website designed to present the company's services, strengthen its online presence, and provide visitors with an easy browsing experience.",
    //   seoTitle: "Dellve Website Development | KIDIWEBTECH",
    //   seoDescription:
    //     "Explore the Dellve website project by KIDIWEBTECH, featuring a professional online presence and responsive website experience.",
    //   keywords:
    //     "Dellve website, business website development, responsive website design, KIDIWEBTECH portfolio",
    // },

    {
      title: "Mithra TechNet Website",
      slug: "mithra-technet-website",
      image: "/image21.png",
      link: "https://www.mithratechnet.com/",
      category: "IT Infrastructure & Networking Website",
      tools: ["Next.js", "React.js", "Tailwind CSS"],
      description:
        "A professional IT infrastructure website showcasing network consulting, network design, SD-WAN, cloud networking, cybersecurity, and managed IT support services.",
      seoTitle: "Mithra TechNet Website Development | KIDIWEBTECH",
      seoDescription:
        "Explore the Mithra TechNet website project by KIDIWEBTECH, featuring IT infrastructure consulting, enterprise networking, cybersecurity, cloud networking, and managed IT solutions.",
      keywords:
        "Mithra TechNet website, IT infrastructure website development, networking website design, cybersecurity website, enterprise networking website, KIDIWEBTECH portfolio",
    },
    {
      title: "Epoque Group",
      slug: "epoque-group",
      image: "/image9.jpg",
      link: "https://epoquegroup.in/",
      category: "Business Group",
      tools: ["Next JS", "Tailwind CSS"],
      description:
        "Elegant corporate website developed for Epoque Group with a professional brand presence, responsive layouts, modern UI and optimized user experience.",
      seoTitle: "Epoque Group Website Development | Corporate Website Design",
      seoDescription:
        "KIDIWEBTECH designed and developed a modern corporate website for Epoque Group using Next JS and Tailwind CSS with a professional responsive interface.",
      keywords:
        "Epoque Group website, corporate website development, business website design, Next JS development",
    },

    {
      title: "HipHip Videos",
      slug: "hiphip-videos",
      image: "/image10.jpg",
      link: "https://hiphipvideos.com/",
      category: "Video Platform",
      tools: ["React JS", "Node JS", "MongoDB"],
      description:
        "Creative video platform developed with a modern responsive interface, engaging media sections, smooth navigation and scalable web architecture.",
      seoTitle: "HipHip Videos Website Development | Video Platform",
      seoDescription:
        "KIDIWEBTECH developed the HipHip Videos platform using React JS, Node JS and MongoDB with a creative, responsive and user-friendly video experience.",
      keywords:
        "HipHip Videos website, video platform development, media website development, React JS video platform",
    },

    {
      title: "Suvira Services",
      slug: "suvira-services",
      image: "/image11.jpg",
      link: "https://www.suviraservices.com/",
      category: "Security Services",
      tools: ["React JS", "Tailwind CSS"],
      description:
        "Professional security services website designed with a clean responsive interface, SEO-friendly content structure and strong business-focused presentation.",
      seoTitle:
        "Suvira Services Website | Security Services Website Development",
      seoDescription:
        "KIDIWEBTECH developed an SEO-friendly security services website for Suvira Services using React JS and Tailwind CSS.",
      keywords:
        "Suvira Services website, security company website, security services website, React JS website development",
    },

    {
      title: "ROBO Security Services",
      slug: "robo-security-services",
      image: "/image12.jpg",
      link: "https://www.robosecurityservices.com/",
      category: "Security Agency",
      tools: ["Next JS", "Tailwind CSS", "Node JS"],
      description:
        "Modern security agency website with responsive UI, professional service sections, clear call-to-actions and a strong digital presence.",
      seoTitle: "ROBO Security Services Website | Security Agency Website",
      seoDescription:
        "KIDIWEBTECH created a modern responsive website for ROBO Security Services using Next JS, Tailwind CSS and Node JS.",
      keywords:
        "ROBO Security Services website, security agency website, security company website, Next JS development",
    },

    {
      title: "GRSV Infra",
      slug: "grsv-infra",
      image: "/image13.png",
      link: "https://www.grsvinfra.com/",
      category: "Real Estate and Construction Company",
      tools: ["React JS", "Tailwind CSS", "Node JS", "MongoDB"],
      description:
        "Professional real estate and construction company website showcasing products, services and business solutions through a modern responsive digital experience.",
      seoTitle: "GRSV Infra Website Development | Real Estate & Construction",
      seoDescription:
        "KIDIWEBTECH developed a responsive real estate and construction website for GRSV Infra using React JS, Tailwind CSS, Node JS and MongoDB.",
      keywords:
        "GRSV Infra website, real estate website development, construction company website, React JS development",
    },

    {
      title: "VFX Coach",
      slug: "vfx-coach",
      image: "/image14.jpg",
      link: "https://www.vfxcoach.com/",
      category: "VFX Training Institute",
      tools: ["Next JS", "Tailwind CSS", "Node JS", "MongoDB"],
      description:
        "Creative VFX training institute website featuring cinematic visuals, modern course sections, responsive layouts and an engaging learning experience.",
      seoTitle: "VFX Coach Website Development | VFX Training Institute",
      seoDescription:
        "KIDIWEBTECH developed a cinematic and responsive website for VFX Coach, a VFX training institute, using Next JS, Tailwind CSS, Node JS and MongoDB.",
      keywords:
        "VFX Coach website, VFX training institute website, VFX academy website, Next JS development",
    },

    {
      title: "OPV AI Realty Tech",
      slug: "opv-ai-realty-tech",
      image: "/image15.png",
      link: "https://www.opvairealtytech.com/",
      category: "AI & Business Technology Company",
      tools: [
        "Next.js",
        "React JS",
        "TypeScript (TSX)",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
      ],
      description:
        "Modern AI and business technology platform showcasing artificial intelligence, SaaS, CRM, ERP, business automation, custom software development and digital growth solutions through a responsive and user-friendly interface.",
      seoTitle:
        "OPV AI Realty Tech Website Development | AI & Business Technology",
      seoDescription:
        "KIDIWEBTECH developed a modern business technology website for OPV AI Realty Tech featuring AI solutions, SaaS, CRM, ERP, automation and digital transformation.",
      keywords:
        "OPV AI Realty Tech website, AI technology website development, SaaS development, CRM ERP solutions, business automation, Next.js development, React JS development",
    },

    {
      title: "GAIA Payscale",
      slug: "gaia-payscale",
      image: "/image16.png",
      link: "https://www.gpayscale.com/",
      category: "IT Staffing & Technology Company",
      tools: [
        "React JS",
        "Next.js",
        "TypeScript (TSX)",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
      ],
      description:
        "Professional corporate website showcasing technology services, IT staffing, payroll management, technical training and business solutions with a modern responsive design and user-friendly navigation.",
      seoTitle: "GAIA Payscale Website Development | IT Staffing & Technology",
      seoDescription:
        "KIDIWEBTECH developed a professional technology website for GAIA Payscale featuring IT staffing, payroll management, technical training and business technology solutions.",
      keywords:
        "GAIA Payscale website, IT staffing website development, payroll services website, technology company website, React JS development, Next.js development",
    },

    {
      title: "Aarna Infra Developers",
      slug: "aarna-infra-developers",
      image: "/image17.png",
      link: "https://www.aarnainfradevelopers.com/",
      category: "Real Estate & Property Development",
      tools: [
        "Next.js",
        "React JS",
        "TypeScript (TSX)",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
      ],
      description:
        "Professional real estate website showcasing property developments, open plots, residential projects and investment opportunities with modern layouts, responsive property sections and an engaging user experience.",
      seoTitle:
        "Aarna Infra Developers Website Development | Real Estate Website",
      seoDescription:
        "KIDIWEBTECH developed a responsive real estate website for Aarna Infra Developers featuring property projects, open plots and real estate investment opportunities.",
      keywords:
        "Aarna Infra Developers website, real estate website development Hyderabad, open plots website, property listing website, Next.js real estate website, React JS development",
    },

    {
      title: "Suvira Tech",
      slug: "suvira-tech",
      image: "/image18.png",
      link: "https://www.suviratech.com/",
      category: "Enterprise IT Solutions Company",
      tools: [
        "React JS",
        "Next.js",
        "TypeScript (TSX)",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
      ],
      description:
        "Modern enterprise technology website presenting IT services, software development, digital solutions and business technology offerings through a professional, responsive and SEO-friendly interface.",
      seoTitle: "Suvira Tech Website Development | Enterprise IT Solutions",
      seoDescription:
        "KIDIWEBTECH developed a professional corporate technology website for Suvira Tech using modern web technologies and a responsive user interface.",
      keywords:
        "Suvira Tech website, enterprise IT solutions website, software development company website, IT services website, React JS development, Next.js development",
    },

    {
      title: "Jai Technologies",
      slug: "jai-technologies",
      image: "/image19.png",
      link: "https://jaitechnologies.org/",
      category: "IT Services & Technology Solutions",
      tools: [
        "React JS",
        "Next.js",
        "TypeScript (TSX)",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
      ],
      description:
        "Professional technology services website featuring IT solutions, computer services, business technology offerings and digital services with responsive layouts, modern UI components and easy navigation.",
      seoTitle: "Jai Technologies Website Development | IT Services Website",
      seoDescription:
        "KIDIWEBTECH developed a modern responsive website for Jai Technologies showcasing IT services, technology solutions and professional business offerings.",
      keywords:
        "Jai Technologies website, IT services website development, technology solutions website, computer services website, React JS website development, Next.js development",
    },

    {
      title: "Open Plots in Shadnagar",
      slug: "open-plots-in-shadnagar",
      image: "/image20.png",
      link: "https://www.openplotsinshadnagar.com/",
      category: "Real Estate & Property Listing Platform",
      tools: [
        "Next.js",
        "React JS",
        "TypeScript (TSX)",
        "Tailwind CSS",
        "Node.js",
        "Supabase",
      ],
      description:
        "Modern real estate property discovery platform showcasing residential open plots, commercial plots, farm lands and property projects in Shadnagar. Features dynamic property listings, location-based search, project details, pricing information, property approvals and site visit enquiries with a responsive user experience.",
      seoTitle:
        "Open Plots in Shadnagar Website Development | Real Estate Platform",
      seoDescription:
        "KIDIWEBTECH developed a modern real estate website for Open Plots in Shadnagar featuring residential plots, commercial properties, farm lands, property listings and location-based property discovery.",
      keywords:
        "Open Plots in Shadnagar website, real estate website development, Shadnagar property website, open plots website, residential plots website, farm lands near Shadnagar, property listing platform, Next.js development, React JS development, Supabase development",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#0F172A]">
      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden px-6 py-20 text-center md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50" />

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

        <div className="absolute -bottom-10 -right-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-7xl"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              Projects Showcase
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg md:text-xl"
          >
            Modern websites, scalable web applications, SEO-friendly platforms,
            and premium digital experiences built using the latest technologies.
          </motion.p>
        </div>
      </section>

      {/* ================= PROJECT SHOWCASE ================= */}

      <section
        id="projects"
        className="relative bg-[#F8FAFC] px-5 py-16 sm:px-8 md:px-12 lg:px-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1600px]">
          {/* SECTION HEADING */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center md:mb-16"
          >
            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Our Recent Work
            </span>

            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl md:text-5xl">
              Explore Our Digital Projects
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Discover our website designs and digital solutions created for
              businesses across different industries.
            </p>
          </motion.div>

          {/* TWO CARDS PER ROW */}

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {projects.map((proj, index) => (
              <motion.article
                key={proj.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 2) * 0.12,
                }}
                onClick={() => handleCardFlip(proj.slug)}
                className="project-flip-container group"
              >
                <div
                  className={`project-flip-inner ${
                    flippedCards[proj.slug] ? "is-flipped" : ""
                  }`}
                >
                  {/* FRONT SIDE: WEBSITE SCREENSHOT */}

                  <div className="project-flip-front overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="relative h-full w-full overflow-hidden">
                      <Image
                        src={proj.image}
                        alt={`${proj.title} website preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />

                      <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm backdrop-blur">
                        Website Preview
                      </span>

                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                        <span className="text-sm font-bold text-white sm:text-base">
                          {proj.title}
                        </span>

                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-600">
                          <ArrowUpRight size={20} />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE: PROJECT DETAILS */}

                  <div className="project-flip-back overflow-hidden rounded-2xl border border-blue-400/30 bg-gradient-to-br from-[#071B35] via-[#102D50] to-[#075985] shadow-xl">
                    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden px-5 py-8 text-center sm:px-8">
                      {/* Background effects */}

                      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />

                      <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-blue-500/30 blur-3xl" />

                      <div className="relative z-10">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-cyan-300">
                          <Globe2 size={30} />
                        </div>

                        <span className="mt-6 block text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
                          Featured Project
                        </span>

                        <h3 className="mt-4 text-2xl font-black text-white sm:text-3xl">
                          {proj.title}
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-blue-100/80">
                          {proj.category}
                        </p>

                        {/* Technologies */}

                        <div className="mt-6 flex flex-wrap justify-center gap-2">
                          {proj.tools.slice(0, 4).map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        {/* Website button */}

                        <Link
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105"
                        >
                          View Website
                          <ExternalLink size={18} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="relative overflow-hidden bg-gradient-to-r from-blue-50 to-cyan-50 px-6 py-20 text-center md:py-28">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

        <div className="absolute -bottom-10 -right-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-3xl font-black leading-tight text-slate-900 sm:text-4xl md:text-6xl"
          >
            Want a Website Like This?
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg"
          >
            We build modern websites, SEO-friendly platforms, and digital
            solutions that help businesses grow online.
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-8 py-4 text-base font-bold text-white shadow-xl shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl sm:px-10 sm:text-lg"
            >
              Start Your Project
              <ArrowUpRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= 3D FLIP CARD CSS ================= */}

      <style jsx global>{`
        .project-flip-container {
          perspective: 1400px;
          min-width: 0;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }

        .project-flip-inner {
          position: relative;
          width: 100%;
          aspect-ratio: 2 / 1;
          min-height: 230px;
          transform-style: preserve-3d;
          -webkit-transform-style: preserve-3d;
          transition: transform 0.85s cubic-bezier(0.2, 0.75, 0.25, 1);
          will-change: transform;
        }

        .project-flip-container:hover .project-flip-inner,
        .project-flip-inner.is-flipped {
          transform: rotateY(180deg);
        }

        .project-flip-front,
        .project-flip-back {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .project-flip-front {
          transform: rotateY(0deg);
        }

        .project-flip-back {
          transform: rotateY(180deg);
        }

        @media (max-width: 640px) {
          .project-flip-inner {
            aspect-ratio: 4 / 3;
            min-height: 250px;
          }
        }

        @media (hover: none) {
          .project-flip-container:hover .project-flip-inner {
            transform: none;
          }

          .project-flip-container:hover .project-flip-inner.is-flipped {
            transform: rotateY(180deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .project-flip-inner {
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}
