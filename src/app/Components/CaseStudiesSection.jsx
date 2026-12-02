// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";

// const caseStudies = [
//   {
//     title: "SEO Growth for Security Company",
//     category: "SEO Optimization",
//     image: "/case-studies/security-seo.jpg",
//     results: [
//       "+320% Organic Traffic",
//       "+180 Leads Generated",
//       "Top 3 Google Rankings",
//     ],
//     link: "/case-studies/security-company-seo",
//   },
//   {
//     title: "Website Design for Pharmacy",
//     category: "Web Development",
//     image: "/case-studies/pharmacy-website.jpg",
//     results: [
//       "+65% Faster Loading",
//       "+40% Conversion Increase",
//       "Modern Responsive UI",
//     ],
//     link: "/case-studies/pharmacy-web-design",
//   },
//   {
//     title: "Google Ads for Hospital",
//     category: "Google Ads",
//     image: "/case-studies/hospital-ads.jpg",
//     results: ["+220% ROI", "+500 Appointments", "Reduced CPC by 35%"],
//     link: "/case-studies/hospital-google-ads",
// //   },
// // ];

// // export default function CaseStudiesSection() {
// //   return (
// //     <section className="relative py-24 px-6 bg-white overflow-hidden">
// //       {/* BACKGROUND */}
// //       <div className="absolute inset-0 pointer-events-none">
// //         <div className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-blue-500/10 blur-[120px]" />
// //         <div className="absolute bottom-0 right-1/3 w-[350px] h-[350px] bg-cyan-500/10 blur-[120px]" />
// //       </div>

// //       <div className="relative z-10 max-w-7xl mx-auto">
// //         {/* HEADING */}
// //         <div className="text-center mb-16">
// //           <span className="inline-block px-4 py-1 rounded-full border border-blue-500/30 text-blue-600 text-sm tracking-wide mb-5 bg-blue-50">
// //             CASE STUDIES
// //           </span>

// //           <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6 text-gray-900">
// //             Real Results That{" "}
// //             <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
// //               Grow Businesses
// //             </span>
// //           </h2>

// //           <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
// //             Discover how KIDIWEBTECH helps businesses generate more traffic,
// //             leads, and revenue through SEO, Web Development & Google Ads.
// //           </p>
// //         </div>

// //         {/* GRID */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
// //           {caseStudies.map((item, index) => (
// //             <div
// //               key={index}
// //               className="
// //                 group relative rounded-3xl overflow-hidden
// //                 border border-gray-200
// //                 bg-white
// //                 shadow-lg
// //                 hover:shadow-2xl
// //                 hover:-translate-y-2
// //                 transition-all duration-500
// //               "
// //             >
// //               {/* IMAGE */}
// //               <div className="relative h-[260px] overflow-hidden">
// //                 <Image
// //                   src={item.image}
// //                   alt={item.title}
// //                   fill
// //                   className="object-cover group-hover:scale-110 transition-transform duration-700"
// //                 />

// //                 <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-900/10 to-transparent" />

// //                 <div className="absolute top-5 left-5">
// //                   <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs tracking-wide shadow-lg">
// //                     {item.category}
// //                   </span>
// //                 </div>
// //               </div>

// //               {/* CONTENT */}
// //               <div className="p-7">
// //                 <h3 className="text-2xl font-bold mb-6 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
// //                   {item.title}
// //                 </h3>

// //                 {/* RESULTS */}
// //                 <div className="space-y-3 mb-8">
// //                   {item.results.map((result, i) => (
// //                     <div
// //                       key={i}
// //                       className="flex items-center gap-3 text-gray-700"
// //                     >
// //                       <div className="w-2 h-2 rounded-full bg-blue-600" />
// //                       <span>{result}</span>
// //                     </div>
// //                   ))}
// //                 </div>

// //                 {/* BUTTON */}
// //                 <Link
// //                   href={item.link}
// //                   className="
// //                     inline-flex items-center gap-2
// //                     text-blue-600 font-semibold
// //                     hover:gap-4
// //                     transition-all duration-300
// //                   "
// //                 >
// //                   View Case Study
// //                   <ArrowRight size={18} />
// //                 </Link>
// //               </div>

// //               {/* HOVER BORDER */}
// //               <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none">
// //                 <div className="absolute inset-0 border border-blue-500/30 rounded-3xl" />
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* CTA */}
// //         <div className="text-center mt-20">
// //           <Link
// //             href="/contact"
// //             className="
// //               inline-flex items-center gap-3
// //               px-8 py-4 rounded-full
// //               bg-gradient-to-r from-blue-600 to-cyan-500
// //               text-white font-bold text-lg
// //               hover:scale-105 transition-all duration-300
// //               shadow-xl
// //             "
// //           >
// //             Get Free Consultation
// //             <ArrowRight size={20} />
// //           </Link>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import { useEffect, useState } from "react";
// import { supabase } from "../lib/supabase";

// export default function CaseStudiesSection() {
//   const [caseStudies, setCaseStudies] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function getCaseStudies() {
//       const { data, error } = await supabase
//         .from("case_studies")
//         .select("*")
//         .eq("published", true)
//         .order("created_at", {
//           ascending: false,
//         })
//         .limit(6);

//       if (error) {
//         console.error("Case studies error:", error);
//         setCaseStudies([]);
//       } else {
//         setCaseStudies(data || []);
//       }

//       setLoading(false);
//     }

//     getCaseStudies();
//   }, []);

//   return (
//     <section className="relative overflow-hidden bg-white px-6 py-8">
//       {/* BACKGROUND */}
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute left-1/3 top-0 h-[400px] w-[400px] bg-blue-500/10 blur-[120px]" />

//         <div className="absolute bottom-0 right-1/3 h-[350px] w-[350px] bg-cyan-500/10 blur-[120px]" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-7xl">
//         {/* HEADING */}
//         <div className="mb-16 text-center">
//           <span className="mb-5 inline-block rounded-full border border-blue-500/30 bg-blue-50 px-4 py-1 text-sm tracking-wide text-blue-600">
//             CASE STUDIES
//           </span>

//           <h2 className="mb-6 text-4xl font-black leading-tight text-gray-900 md:text-6xl">
//             Real Results That{" "}
//             <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
//               Grow Businesses
//             </span>
//           </h2>

//           <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl">
//             Discover how KIDIWEBTECH helps businesses generate more traffic,
//             leads, and revenue through SEO, Web Development & Google Ads.
//           </p>
//         </div>

//         {/* LOADING */}
//         {loading && (
//           <div className="py-16 text-center">
//             <p className="text-gray-500">Loading case studies...</p>
//           </div>
//         )}

//         {/* EMPTY */}
//         {!loading && caseStudies.length === 0 && (
//           <div className="rounded-2xl border border-gray-200 p-10 text-center">
//             <h3 className="text-2xl font-bold text-gray-900">
//               No case studies available
//             </h3>

//             <p className="mt-3 text-gray-500">
//               New case studies will be published soon.
//             </p>
//           </div>
//         )}

//         {/* GRID */}
//         {!loading && caseStudies.length > 0 && (
//           <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
//             {caseStudies.map((item) => (
//               <div
//                 key={item.id}
//                 className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
//               >
//                 {/* IMAGE */}
//                 <div className="relative h-[260px] overflow-hidden">
//                   {item.featured_image ? (
//                     <Image
//                       src={item.featured_image}
//                       alt={item.title}
//                       fill
//                       className="object-cover transition-transform duration-700 group-hover:scale-110"
//                     />
//                   ) : (
//                     <div className="flex h-full items-center justify-center bg-gray-100 text-gray-400">
//                       No Image
//                     </div>
//                   )}

//                   <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-900/10 to-transparent" />

//                   {item.industry && (
//                     <div className="absolute left-5 top-5">
//                       <span className="rounded-full bg-blue-600 px-3 py-1 text-xs tracking-wide text-white shadow-lg">
//                         {item.industry}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* CONTENT */}
//                 <div className="p-7">
//                   <h3 className="mb-6 text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
//                     {item.title}
//                   </h3>

//                   {/* EXCERPT */}
//                   {item.excerpt && (
//                     <p className="mb-6 line-clamp-3 text-gray-600">
//                       {item.excerpt}
//                     </p>
//                   )}

//                   {/* RESULTS */}
//                   {item.results && (
//                     <div className="mb-8 space-y-3">
//                       {item.results
//                         .split("\n")
//                         .filter(Boolean)
//                         .slice(0, 3)
//                         .map((result, index) => (
//                           <div
//                             key={index}
//                             className="flex items-center gap-3 text-gray-700"
//                           >
//                             <div className="h-2 w-2 rounded-full bg-blue-600" />

//                             <span>{result}</span>
//                           </div>
//                         ))}
//                     </div>
//                   )}

//                   {/* BUTTON */}
//                   <Link
//                     href={`/case-studies/${item.slug}`}
//                     className="inline-flex items-center gap-2 font-semibold text-blue-600 transition-all duration-300 hover:gap-4"
//                   >
//                     View Case Study
//                     <ArrowRight size={18} />
//                   </Link>
//                 </div>

//                 {/* HOVER BORDER */}
//                 <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
//                   <div className="absolute inset-0 rounded-3xl border border-blue-500/30" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* CTA */}
//         <div className="mt-20 text-center">
//           <Link
//             href="/contact"
//             className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-105"
//           >
//             Get Free Consultation
//             <ArrowRight size={20} />
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ExternalLink,
  Globe,
  Search,
  Code2,
  Palette,
  Target,
  Building2,
} from "lucide-react";

const caseStudies = [
  {
    id: 1,
    title: "ARK AQUATECH",
    category: "Aquaculture & Engineering",
    description:
      "Developed a professional digital presence for an aquaculture engineering business, presenting Biofloc, RAS systems, water management and engineering services.",
    website: "https://www.arkaquatech.com/",
    domain: "arkaquatech.com",
    initials: "AA",
    color: "from-cyan-600 to-blue-800",
    services: [
      "Website Development",
      "SEO Optimization",
      "Keyword Targeting",
      "Service Page Content",
    ],
    highlights: [
      "Aquaculture-focused website structure",
      "Biofloc and RAS service content",
      "SEO-focused service pages",
    ],
  },
  {
    id: 2,
    title: "ROBO Security Services",
    category: "Security & Facility Management",
    description:
      "Worked on the website's SEO strategy to strengthen its online presence through security service keywords, location-focused content and service pages.",
    website: "https://www.robosecurityservices.com/",
    domain: "robosecurityservices.com",
    initials: "RS",
    color: "from-blue-700 to-indigo-900",
    services: [
      "SEO Optimization",
      "Local SEO",
      "Location Keywords",
      "Lead Generation Strategy",
    ],
    highlights: [
      "Security service keyword targeting",
      "Location-specific SEO structure",
      "Service-focused website content",
    ],
  },
  {
    id: 3,
    title: "Hip Hip Videos",
    category: "Creative & Video Production",
    description:
      "Created a modern digital experience for a video creation brand, with a focus on visual presentation, responsive layouts and SEO-friendly website structure.",
    website: "https://www.hiphipvideos.com/",
    domain: "hiphipvideos.com",
    initials: "HH",
    color: "from-purple-700 to-pink-700",
    services: [
      "Website Design",
      "Frontend Development",
      "Responsive UI/UX",
      "SEO Structure",
    ],
    highlights: [
      "Modern creative homepage",
      "Video portfolio presentation",
      "Responsive website experience",
    ],
  },
  {
    id: 4,
    title: "Époque Group",
    category: "Luxury Real Estate & Interiors",
    description:
      "Worked on digital presentation and SEO-focused website development for a luxury real estate, interiors and business growth brand.",
    website: "https://epoquegroup.in/",
    domain: "epoquegroup.in",
    initials: "EG",
    color: "from-amber-600 to-yellow-800",
    services: [
      "Website Development",
      "SEO Optimization",
      "Keyword Targeting",
      "Lead Generation Strategy",
    ],
    highlights: [
      "Real estate and interiors content",
      "Targeted service page structure",
      "Search visibility optimization",
    ],
  },
  {
    id: 5,
    title: "D4 Interactive",
    category: "Digital Marketing & Technology",
    description:
      "A digital agency project covering website design, frontend development, SEO and digital marketing solutions for business growth.",
    website: "https://www.d4interactive.in/",
    domain: "d4interactive.in",
    initials: "D4",
    color: "from-emerald-600 to-teal-900",
    services: [
      "Website Development",
      "Digital Marketing",
      "SEO Strategy",
      "UI/UX Design",
    ],
    highlights: [
      "Digital service presentation",
      "Website and project portfolio",
      "SEO-focused marketing approach",
    ],
  },
];

const serviceIcons = {
  "Website Development": Code2,
  "Website Design": Palette,
  "SEO Optimization": Search,
  "SEO Strategy": Search,
  "Local SEO": Target,
  "Lead Generation Strategy": Target,
  "Digital Marketing": Globe,
  "UI/UX Design": Palette,
};

function ProjectCard({ project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
      {/* PROJECT VISUAL */}
      <div
        className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}
      >
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/20" />

        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full border border-white/20" />

        <div className="relative z-10 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/30 bg-white/15 text-3xl font-black text-white shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
            {project.initials}
          </div>

          <p className="text-xl font-bold tracking-wide text-white">
            {project.title}
          </p>
        </div>

        <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
          {project.category}
        </span>

        <ExternalLink
          className="absolute right-5 top-5 text-white/80"
          size={20}
        />
      </div>

      {/* PROJECT DETAILS */}
      <div className="flex flex-1 flex-col p-7">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-blue-600">
          <Globe size={15} />
          {project.domain}
        </div>

        <h3 className="mb-3 text-2xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">
          {project.title}
        </h3>

        <p className="mb-6 text-sm leading-7 text-gray-600">
          {project.description}
        </p>

        {/* SERVICES */}
        <div className="mb-6">
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-900">
            Services Delivered
          </h4>

          <div className="flex flex-wrap gap-2">
            {project.services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* PROJECT HIGHLIGHTS */}
        <div className="mb-7 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">
            Project Highlights
          </h4>

          {project.highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-start gap-3 text-sm text-gray-600"
            >
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                ✓
              </span>
              {highlight}
            </div>
          ))}
        </div>

        {/* LIVE WEBSITE */}
        <a
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gray-950 px-5 py-4 font-semibold text-white transition-all duration-300 hover:bg-blue-600"
        >
          Visit Live Website
          <ArrowUpRight size={18} />
        </a>
      </div>
    </article>
  );
}

export default function CaseStudiesSection() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 md:px-8 md:py-28">
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* HEADING */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-xs font-bold tracking-widest text-blue-700">
            <Building2 size={15} />
            OUR PROJECTS
          </span>

          <h2 className="mb-6 text-4xl font-black leading-tight text-gray-950 md:text-6xl">
            Real Projects.
            <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Real Digital Experiences.
            </span>
          </h2>

          <p className="text-base leading-8 text-gray-600 md:text-lg">
            Explore selected websites and digital projects where we work on
            website development, SEO, digital marketing and user experience.
          </p>
        </div>

        {/* PROJECT COUNT */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              Featured Client Projects
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Selected work and digital solutions
            </p>
          </div>

          <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700">
            {caseStudies.length} Featured Projects
          </span>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {caseStudies.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <h3 className="mb-4 text-3xl font-bold text-gray-900">
            Ready to Grow Your Business Online?
          </h3>

          <p className="mx-auto mb-8 max-w-xl text-gray-600">
            Let's build your next website, improve your search visibility and
            create a stronger digital presence.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105"
          >
            Get Free Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
