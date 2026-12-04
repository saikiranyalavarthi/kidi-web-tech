"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ExternalLink,
  ArrowUpRight,
  Sparkles,
  Code2,
  Globe2,
} from "lucide-react";

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const cardVariants = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// MAIN PROJECTS PAGE
// ==========================================

export default function ProjectsPage() {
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
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* ======================================
          HERO SECTION
      ====================================== */}

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-5 py-24 text-center sm:px-8 lg:py-32">
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-300/20 blur-[110px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-300/25 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 shadow-sm backdrop-blur"
          >
            <Sparkles size={15} />
            Digital Excellence & Innovation
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Our
            <span className="block bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Projects Showcase
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg md:text-xl"
          >
            Modern websites, scalable web applications, SEO-friendly platforms,
            and premium digital experiences built using the latest technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              Explore Our Work
              <ArrowUpRight size={18} />
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600"
            >
              Start a Project
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ======================================
          PROJECT SHOWCASE
      ====================================== */}

      <section
        id="projects"
        className="relative overflow-hidden bg-[#F8FAFC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/30 blur-[110px]" />

        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-200/30 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Section Heading */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mb-14 text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
              Our Recent Work
            </span>

            <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Projects That Make
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                An Impact
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Explore our digital projects, innovative websites and business
              solutions built with modern technologies.
            </p>

            <div className="mt-8 flex items-center justify-center gap-3 text-sm font-semibold text-slate-500">
              <Globe2 size={18} className="text-blue-500" />
              {projects.length} Digital Projects
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <Code2 size={18} className="text-cyan-500" />
              Modern Technologies
            </div>
          </motion.div>

          {/* Project Cards */}

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {projects.map((proj, index) => (
              <motion.article
                key={proj.slug}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  delay: (index % 3) * 0.1,
                }}
                whileHover={{ y: -9 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_8px_35px_rgba(15,23,42,0.045)] transition-all duration-500 hover:border-blue-200 hover:shadow-[0_25px_65px_rgba(37,99,235,0.13)]"
              >
                {/* Project Image */}

                <div className="relative overflow-hidden bg-slate-100">
                  <Image
                    src={proj.image}
                    alt={`${proj.title} - Website project by KIDIWEBTECH`}
                    width={700}
                    height={450}
                    className="h-56 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-60"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                  {/* Category */}

                  <span className="absolute left-4 top-4 max-w-[85%] rounded-full border border-white/30 bg-white/95 px-4 py-2 text-[10px] font-bold tracking-wide text-blue-700 shadow-lg backdrop-blur-md sm:text-xs">
                    {proj.category}
                  </span>

                  {/* Project Number */}

                  <span className="absolute bottom-4 left-4 rounded-lg border border-white/20 bg-black/30 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    PROJECT {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* External Icon */}

                  <Link
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${proj.title} website`}
                    className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full border border-white/30 bg-white/95 text-blue-600 opacity-0 shadow-xl backdrop-blur transition-all duration-300 hover:bg-blue-600 hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <ExternalLink size={19} />
                  </Link>
                </div>

                {/* Project Content */}

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    Featured Project
                  </span>

                  <h3 className="text-xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-600 sm:text-2xl">
                    {proj.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                    {proj.description}
                  </p>

                  {/* Technologies */}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {proj.tools.map((tool, i) => (
                      <motion.span
                        key={i}
                        whileHover={{ y: -3 }}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>

                  {/* Bottom Button */}

                  <div className="mt-auto pt-7">
                    <div className="mb-5 h-px w-full bg-slate-100" />

                    <Link
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/25"
                    >
                      Explore Project
                      <ExternalLink
                        size={17}
                        className="transition-transform duration-300 group-hover/btn:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          CTA SECTION
      ====================================== */}

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-5 py-24 text-center sm:px-8 lg:py-32">
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-300/20 blur-[100px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 shadow-sm">
              <Sparkles size={15} />
              Let's Build Something Great
            </span>

            <h2 className="mt-7 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-6xl">
              Want a Website
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Like This?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-600 sm:text-lg">
              We build modern websites, SEO-friendly platforms and digital
              solutions that help businesses grow online.
            </p>

            <div className="mt-10">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-9 py-4 text-base font-bold text-white shadow-xl shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/30"
              >
                Start Your Project
                <ArrowUpRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
