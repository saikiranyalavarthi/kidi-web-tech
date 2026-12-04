"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// ==========================================
// CLIENT LOGOS
// ==========================================

const clients = [
  // REAL ESTATE & BRANDS
  // { name: "Sobha Realty", logo: "/Clients/Frame 2147211460.png" },
  // { name: "Nakheel", logo: "/Clients/Frame 2147211462.png" },
  // { name: "Emaar", logo: "/Clients/Frame 2147211463.png" },
  // { name: "DAMAC", logo: "/Clients/Frame 2147211464.png" },
  // { name: "Yango Drive", logo: "/Clients/Frame 2147211465.png" },
  // // { name: "Y-Axis", logo: "/Clients/Frame 2147211466.png" },
  // { name: "Klaviyo", logo: "/Clients/Frame 2147211467.png" },
  // { name: "Calendly", logo: "/Clients/Frame 2147211469.png" },
  // // { name: "HP", logo: "/Clients/Frame 2147211471.png" },
  // { name: "Dr. Brown's", logo: "/Clients/Frame 2147211472.png" },
  // { name: "Omron", logo: "/Clients/Frame 2147211473.png" },
  // { name: "cult.fit", logo: "/Clients/Frame 2147211474.png" },
  // { name: "Bosch", logo: "/Clients/Frame 2147211475.png" },
  // { name: "Dyson", logo: "/Clients/Frame 2147211477.png" },
  // { name: "Philips", logo: "/Clients/Frame 2147211478.png" },
  // { name: "Owlet", logo: "/Clients/Frame 2147211479.png" },
  // { name: "SUGAR Cosmetics", logo: "/Clients/Frame 2147211481.png" },
  // { name: "Chumbak", logo: "/Clients/Frame 2147211482.png" },
  // { name: "Bluestone", logo: "/Clients/Frame 2147211484.png" },
  // { name: "The Summer House", logo: "/Clients/Frame 2147211485.png" },
  // { name: "Sleepy Owl", logo: "/Clients/Frame 2147211489.png" },
  // { name: "The Sleep Company", logo: "/Clients/Frame 2147211490.png" },
  // { name: "Plum", logo: "/Clients/Frame 2147211491.png" },
  // { name: "Slurrp Farm", logo: "/Clients/Frame 2147211492.png" },
  // { name: "Yoga Bar", logo: "/Clients/Frame 2147211493.png" },
  // { name: "Aretto", logo: "/Clients/Frame 2147211494.png" },

  // COMPANY LOGOS
  { name: "ARK Infra", logo: "/Clients/logo2.png" },
  // { name: "ASB Facility Management", logo: "/Clients/logo3.png" },
  { name: "GuruDeep EduHub Plus", logo: "/Clients/logo4.png" },
  // { name: "Suvira Facilities", logo: "/Clients/logo5.jpg" },
  { name: "Matsyaa Aquatech", logo: "/Clients/logo6.jpg" },
  { name: "Epoque Group", logo: "/Clients/logo7.webp" },
  { name: "Hip Hip Videos", logo: "/Clients/logo9.jpeg" },
  // { name: "Kalika Engineering", logo: "/Clients/logo10.jpeg" },
  { name: "Suvira Tech", logo: "/Clients/logo11.jpeg" },
  { name: "Company 15", logo: "/Clients/logo15.png" },
  { name: "Company 16", logo: "/Clients/logo16.webp" },
  // { name: "Company 18", logo: "/Clients/logo18.webp" },
  { name: "Company 19", logo: "/Clients/logo19.webp" },
  { name: "Company 20", logo: "/Clients/logo20.png" },
  // { name: "Company 21", logo: "/Clients/logo25.jpg" },
  // { name: "Company 22", logo: "/Clients/logo22.webp" },
  // { name: "Company 23", logo: "/Clients/logo23.jpg" },
];

// ==========================================
// TEXT LOGO STYLES
// ==========================================

const brandStyles = {
  "SAV7 IMPEX": "font-sans font-black tracking-[0.16em] text-blue-700",

  "SUVIRA SEVA SAMITHI":
    "font-serif font-bold italic tracking-wide text-emerald-700",

  "GGG CAPITAL LIMITED": "font-sans font-black tracking-tighter text-slate-800",

  "ZENTRO AUTO PARTS":
    "font-sans font-black italic tracking-tight text-red-700",

  LISHAYZ: "font-serif font-black tracking-[0.2em] text-rose-700",

  DEVELLE: "font-sans font-bold tracking-[0.25em] text-purple-700",
};

// ==========================================
// TEXT BRAND LOGO
// ==========================================

function TextBrandLogo({ name }) {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden px-2">
      <span
        title={name}
        className={`
          whitespace-nowrap text-center
          text-[14px] sm:text-base md:text-lg
          leading-none
          transition-transform duration-300
          hover:scale-105
          ${brandStyles[name] || "font-bold text-slate-700"}
        `}
      >
        {name}
      </span>
    </div>
  );
}

// ==========================================
// COMMON CLIENT LOGO ITEM
// ==========================================

function ClientLogo({ client }) {
  return (
    <div
      className="
        flex h-[125px] w-[180px] shrink-0
        items-center justify-center
        sm:h-[140px] sm:w-[210px]
        md:h-[150px] md:w-[230px]
      "
    >
      <div
        className="
          flex h-[110px] w-[170px]
          items-center justify-center
          sm:h-[125px] sm:w-[200px]
          md:h-[135px] md:w-[220px]
        "
      >
        {client.logo ? (
          <Image
            src={client.logo}
            alt={`${client.name} logo`}
            width={220}
            height={135}
            loading="lazy"
            sizes="(max-width: 640px) 170px, (max-width: 1024px) 200px, 220px"
            className="
              block h-full w-full
              object-contain
              opacity-95
              transition-all duration-300
              hover:scale-110
              hover:opacity-100
            "
          />
        ) : (
          <TextBrandLogo name={client.name} />
        )}
      </div>
    </div>
  );
}

// ==========================================
// TECHNOLOGIES
// ==========================================

const technologies = [
  // SEARCH & MARKETING
  { name: "Google", slug: "google" },
  { name: "Google Analytics", slug: "googleanalytics" },
  { name: "Google Ads", slug: "googleads" },
  { name: "Meta", slug: "meta" },
  { name: "HubSpot", slug: "hubspot" },
  { name: "Mailchimp", slug: "mailchimp" },
  { name: "Semrush", slug: "semrush" },

  // CMS & ECOMMERCE
  { name: "WordPress", slug: "wordpress" },
  { name: "Shopify", slug: "shopify" },
  { name: "WooCommerce", slug: "woocommerce" },

  // FRONTEND DEVELOPMENT
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Vue.js", slug: "vuedotjs" },
  { name: "Angular", slug: "angular" },
  { name: "HTML5", slug: "html5" },
  { name: "CSS3", slug: "css" },
  { name: "JavaScript", slug: "javascript" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Bootstrap", slug: "bootstrap" },
  { name: "Sass", slug: "sass" },

  // BACKEND & DATABASE
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Express", slug: "express" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "MySQL", slug: "mysql" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Firebase", slug: "firebase" },
  { name: "Supabase", slug: "supabase" },

  // MOBILE DEVELOPMENT
  { name: "React Native", slug: "react" },
  { name: "Expo", slug: "expo" },
  { name: "Flutter", slug: "flutter" },
  { name: "Android", slug: "android" },

  // UI/UX & DESIGN
  { name: "Figma", slug: "figma" },
  { name: "Framer", slug: "framer" },

  // CLOUD & DEPLOYMENT
  { name: "Google Cloud", slug: "googlecloud" },
  { name: "Vercel", slug: "vercel" },
  { name: "Netlify", slug: "netlify" },
  { name: "Docker", slug: "docker" },
  { name: "GitHub", slug: "github" },
  { name: "Git", slug: "git" },

  // AI & AUTOMATION
  { name: "Google Gemini", slug: "googlegemini" },
];

// ==========================================
// TECHNOLOGY ITEM
// ==========================================

function TechnologyItem({ tech, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: (index % 8) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        scale: 1.12,
        y: -5,
        transition: { duration: 0.3 },
      }}
      className="
        group flex min-w-[80px]
        flex-col items-center gap-3
        sm:min-w-[95px]
      "
    >
      <div
        className="
          flex h-14 w-14
          items-center justify-center
          rounded-2xl bg-white
          transition-all duration-300
          group-hover:shadow-lg
          group-hover:shadow-blue-100
          md:h-16 md:w-16
        "
      >
        <img
          src={`https://cdn.simpleicons.org/${tech.slug}`}
          alt={`${tech.name} logo`}
          title={tech.name}
          loading="lazy"
          className="
            h-8 w-8 object-contain
            opacity-90
            transition-all duration-300
            group-hover:scale-110
            group-hover:opacity-100
            md:h-9 md:w-9
          "
        />
      </div>

      <span
        className="
          text-center text-xs font-semibold
          text-gray-600
          transition-colors duration-300
          group-hover:text-blue-600
          sm:text-sm
        "
      >
        {tech.name}
      </span>
    </motion.div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function TrustedBySection() {
  return (
    <section
      className="
        relative isolate overflow-hidden
        bg-white px-4 py-10
        sm:px-6 md:py-14
      "
    >
      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="
            absolute -left-32 top-0
            h-[350px] w-[350px]
            rounded-full bg-blue-100/40 blur-[120px]
          "
        />

        <div
          className="
            absolute -right-32 bottom-0
            h-[350px] w-[350px]
            rounded-full bg-cyan-100/40 blur-[120px]
          "
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1600px]">
        {/* ======================================
            CLIENT SECTION
        ====================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="
              mx-auto mb-8 max-w-5xl
              text-center text-base font-medium
              text-neutral-500
              md:mb-10 md:text-lg
            "
          >
            Trusted by businesses and brands working with us
          </h2>

          {/* THREE ROW INFINITE LOGO SLIDER */}

          <div className="relative w-full space-y-3 overflow-hidden py-5 sm:space-y-4 sm:py-7 md:space-y-5">
            {Array.from({ length: 3 }, (_, rowIndex) => {
              const rowLogos = clients.filter(
                (_, index) => index % 3 === rowIndex,
              );

              return (
                <div
                  key={rowIndex}
                  className="group flex w-full overflow-hidden"
                >
                  <div
                    className={`
                      flex w-max shrink-0 items-center
                      gap-3 px-2
                      sm:gap-5 sm:px-3
                      md:gap-6 md:px-4
                      ${
                        rowIndex === 1
                          ? "animate-logo-right"
                          : "animate-logo-left"
                      }
                      group-hover:[animation-play-state:paused]
                    `}
                  >
                    {[...rowLogos, ...rowLogos].map((client, index) => (
                      <ClientLogo
                        key={`${client.name}-${rowIndex}-${index}`}
                        client={client}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ======================================
            TECHNOLOGY ECOSYSTEM
        ====================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="
            mt-16 border-t border-gray-100
            pt-12 md:mt-16 md:pt-14
          "
        >
          {/* TECHNOLOGY HEADING */}

          <div className="mb-12 text-center">
            <span
              className="
                inline-flex items-center gap-2
                rounded-full border border-blue-100
                bg-blue-50 px-4 py-2
                text-xs font-bold uppercase
                tracking-wider text-blue-600
              "
            >
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Technology Ecosystem
            </span>

            <h3
              className="
                mt-6 text-2xl font-extrabold
                tracking-tight text-[#111827]
                sm:text-3xl md:text-4xl
              "
            >
              Powered by Modern Technologies
            </h3>

            <p
              className="
                mx-auto mt-4 max-w-2xl
                text-sm leading-7 text-[#4B5563]
                sm:text-base md:text-lg
              "
            >
              We work with leading platforms, creative tools and modern
              technologies to build scalable, secure and high-performance
              digital solutions.
            </p>
          </div>

          {/* TECHNOLOGY LOGOS */}

          <div
            className="
              flex flex-wrap items-center justify-center
              gap-x-7 gap-y-9
              sm:gap-x-10 md:gap-x-12 lg:gap-x-14
            "
          >
            {technologies.map((tech, index) => (
              <TechnologyItem key={tech.name} tech={tech} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
