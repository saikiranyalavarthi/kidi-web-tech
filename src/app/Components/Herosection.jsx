// "use client";

// import { useEffect, useState } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useMotionValue,
//   useSpring,
//   animate,
// } from "framer-motion";

// /* =========================================
//    KIDIWEBTECH SEO SERVICES
// ========================================= */

// const heroServices = [
//   {
//     number: "01",
//     question: "Need a Website in Hyderabad?",
//     answer: "We Build It.",
//     description:
//       "Looking for a website development company in Hyderabad? KIDIWEBTECH creates professional, responsive and SEO-friendly business websites for companies across Telangana and Andhra Pradesh.",
//     keyword: "Website Development Company in Hyderabad",
//     href: "/website-development-services",
//     background: "linear-gradient(125deg,#09090B 0%,#272044 50%,#7137A8 100%)",
//     accent: "#FACC15",
//   },
//   {
//     number: "02",
//     question: "Need Professional Website Design?",
//     answer: "We Design It.",
//     description:
//       "Choose KIDIWEBTECH for website designing services in Hyderabad. We create modern UI/UX designs, responsive websites and conversion-focused landing pages.",
//     keyword: "Website Designing Company in Hyderabad",
//     href: "/services/web-development-company-hyderabad",
//     background: "linear-gradient(125deg,#071426 0%,#075985 55%,#0891B2 100%)",
//     accent: "#67E8F9",
//   },
//   {
//     number: "03",
//     question: "Need an E-Commerce Website?",
//     answer: "Start Selling.",
//     description:
//       "Get professional e-commerce website development with secure payment gateways, product management, shopping carts and mobile-friendly online stores.",
//     keyword: "E-Commerce Website Development",
//     href: "/ecommerce-development-services",
//     background: "linear-gradient(125deg,#250A30 0%,#861657 55%,#DB2777 100%)",
//     accent: "#FBCFE8",
//   },
//   {
//     number: "04",
//     question: "Need a Mobile App?",
//     answer: "We Build Apps.",
//     description:
//       "Partner with a mobile app development company in Hyderabad for custom Android, iOS and cross-platform mobile application development.",
//     keyword: "Mobile App Development Company in Hyderabad",
//     href: "/services/mobile-app-development-hyderabad",
//     background: "linear-gradient(125deg,#052E25 0%,#047857 55%,#10B981 100%)",
//     accent: "#A7F3D0",
//   },
//   {
//     number: "05",
//     question: "Want Better Google Rankings?",
//     answer: "Rank Higher.",
//     description:
//       "Grow your organic traffic with SEO services in Hyderabad, including technical SEO, on-page SEO, off-page SEO, keyword research and local SEO.",
//     keyword: "SEO Services in Hyderabad",
//     href: "/seo-services-hyderabad",
//     background: "linear-gradient(125deg,#171044 0%,#4338CA 55%,#8B5CF6 100%)",
//     accent: "#DDD6FE",
//   },
//   {
//     number: "06",
//     question: "Need Digital Marketing?",
//     answer: "Grow Online.",
//     description:
//       "KIDIWEBTECH provides digital marketing services in Hyderabad, including SEO, social media marketing, Google Ads and performance marketing.",
//     keyword: "Digital Marketing Agency in Hyderabad",
//     href: "/digital-marketing",
//     background: "linear-gradient(125deg,#431407 0%,#C2410C 55%,#F59E0B 100%)",
//     accent: "#FDE68A",
//   },
//   {
//     number: "07",
//     question: "Want More Local Customers?",
//     answer: "Get Discovered.",
//     description:
//       "Improve your business visibility with local SEO services in Hyderabad, Google Business Profile optimization and location-based SEO across Telangana and Andhra Pradesh.",
//     keyword: "Local SEO Services in Hyderabad",
//     href: "/local-seo-services-hyderabad",
//     background: "linear-gradient(125deg,#082F49 0%,#0369A1 55%,#4F46E5 100%)",
//     accent: "#BAE6FD",
//   },

//   {
//     number: "08",
//     question: "Need AI & Business Automation?",
//     answer: "Automate Smarter.",
//     description:
//       "Looking for AI automation services in Hyderabad? KIDIWEBTECH helps businesses automate workflows, integrate AI-powered tools, streamline operations and improve productivity with intelligent business automation solutions.",
//     keyword: "AI Automation Services in Hyderabad",
//     href: "/ai-automation",
//     background: "linear-gradient(125deg,#18181B 0%,#713F12 55%,#CA8A04 100%)",
//     accent: "#FDE047",
//   },
// ];

// /* =========================================
//    MAIN HERO COMPONENT
// ========================================= */

// export default function Hero() {
//   const [active, setActive] = useState(0);
//   const [dragging, setDragging] = useState(false);

//   const angle = useMotionValue(-10);

//   const smoothAngle = useSpring(angle, {
//     stiffness: 65,
//     damping: 12,
//     mass: 1.2,
//   });

//   const service = heroServices[active];

//   /* AUTOMATIC PENDULUM ANIMATION */

//   useEffect(() => {
//     if (dragging) return;

//     const controls = animate(angle, [-12, 12, -12], {
//       duration: 4,
//       ease: "easeInOut",
//       repeat: Infinity,
//     });

//     return () => controls.stop();
//   }, [dragging, angle]);

//   /* AUTOMATIC SERVICE SWITCHING */

//   useEffect(() => {
//     if (dragging) return;

//     const timer = setInterval(() => {
//       setActive((prev) => (prev + 1) % heroServices.length);
//     }, 5000);

//     return () => clearInterval(timer);
//   }, [dragging]);

//   /* DRAG INTERACTION */

//   const handleDrag = (_, info) => {
//     const newAngle = Math.max(-38, Math.min(38, info.offset.x * 0.45));

//     angle.set(newAngle);
//   };

//   const handleDragEnd = (_, info) => {
//     setDragging(false);

//     const velocity = info.velocity.x;

//     const throwAngle = Math.max(
//       -25,
//       Math.min(25, info.offset.x * 0.45 + velocity * 0.025),
//     );

//     angle.set(throwAngle);

//     setActive((prev) => (prev + 1) % heroServices.length);
//   };

//   /* =========================================
//      RENDER
//   ========================================= */

//   return (
//     <section
//       id="home"
//       className="relative min-h-[760px] overflow-hidden bg-black text-white lg:min-h-[850px]"
//     >
//       {/* DYNAMIC GRADIENT BACKGROUND */}

//       <AnimatePresence mode="sync">
//         <motion.div
//           key={service.number}
//           className="absolute inset-0"
//           style={{
//             background: service.background,
//           }}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 1.4 }}
//         />
//       </AnimatePresence>

//       {/* BACKGROUND LIGHT EFFECTS */}

//       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.14),transparent_45%)]" />

//       <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.04)_50%,transparent_70%)]" />

//       {/* NAVIGATION */}

//       <nav className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
//         <a
//           href="/"
//           className="text-2xl font-black tracking-tight"
//           aria-label="KIDIWEBTECH Home"
//         >
//           KIDIWEB
//           <span className="text-yellow-400">TECH.</span>
//         </a>

//         <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
//           <a href="/" className="transition hover:text-yellow-300">
//             Home
//           </a>

//           <a href="#services" className="transition hover:text-yellow-300">
//             Services
//           </a>

//           <a href="/about" className="transition hover:text-yellow-300">
//             About
//           </a>

//           <a href="/contact" className="transition hover:text-yellow-300">
//             Contact
//           </a>
//         </div>

//         <a
//           href="/contact"
//           className="rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-black shadow-lg transition hover:-translate-y-1 hover:bg-white"
//         >
//           Get a Free Quote ↗
//         </a>
//       </nav>

//       {/* HERO HEADING */}

//       <div className="relative z-10 mx-auto max-w-7xl px-6 pt-10 text-center lg:px-12 lg:pt-14">
//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/75 sm:text-xs sm:tracking-[0.35em]"
//         >
//           Website Development & Digital Marketing Agency
//         </motion.p>

//         <motion.h1
//           initial={{ opacity: 0, y: 25 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-[88px]"
//         >
//           Grow Your Business.
//           <br />
//           <span className="text-yellow-300">Go Digital With Us.</span>
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.7 }}
//           className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base"
//         >
//           KIDIWEBTECH is a website development and digital marketing company in
//           Hyderabad helping businesses across Telangana and Andhra Pradesh grow
//           through web design, SEO, mobile apps and digital marketing.
//         </motion.p>
//       </div>

//       {/* QUESTION AND ANSWER AREA */}

//       <div className="relative mx-auto mt-12 flex h-[430px] max-w-7xl items-start justify-center px-4 sm:h-[480px]">
//         {/* LEFT QUESTION */}

//         <div className="absolute left-0 top-12 z-10 w-[43%] pr-2 text-right sm:top-16 sm:pr-4">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={service.question}
//               initial={{
//                 opacity: 0,
//                 x: -50,
//                 filter: "blur(8px)",
//               }}
//               animate={{
//                 opacity: 1,
//                 x: 0,
//                 filter: "blur(0px)",
//               }}
//               exit={{
//                 opacity: 0,
//                 x: -30,
//               }}
//               transition={{ duration: 0.65 }}
//             >
//               <span className="mb-3 block text-[9px] font-bold tracking-[0.2em] text-white/50 sm:text-xs sm:tracking-[0.3em]">
//                 THE QUESTION
//               </span>

//               <h2 className="text-xl font-black leading-tight sm:text-4xl lg:text-5xl">
//                 {service.question}
//               </h2>
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* RIGHT ANSWER */}

//         <div className="absolute right-0 top-12 z-10 w-[43%] pl-2 text-left sm:top-16 sm:pl-4">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={service.answer}
//               initial={{
//                 opacity: 0,
//                 x: 50,
//                 filter: "blur(8px)",
//               }}
//               animate={{
//                 opacity: 1,
//                 x: 0,
//                 filter: "blur(0px)",
//               }}
//               exit={{
//                 opacity: 0,
//                 x: 30,
//               }}
//               transition={{ duration: 0.65 }}
//             >
//               <span className="mb-3 block text-[9px] font-bold tracking-[0.2em] text-yellow-300/70 sm:text-xs sm:tracking-[0.3em]">
//                 THE ANSWER
//               </span>

//               <h2 className="text-2xl font-black leading-tight text-yellow-300 sm:text-4xl lg:text-5xl">
//                 {service.answer}
//               </h2>
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* CENTRAL PENDULUM */}

//         <motion.div
//           className="absolute left-1/2 top-0 z-20 flex flex-col items-center"
//           style={{
//             rotate: smoothAngle,
//             transformOrigin: "top center",
//             x: "-50%",
//           }}
//         >
//           {/* HANGING CORD */}

//           <div className="relative h-[180px] w-[2px] bg-gradient-to-b from-white/40 via-white to-white/60 shadow-[0_0_8px_rgba(255,255,255,0.5)] sm:h-[200px]">
//             <div className="absolute -left-[3px] top-0 h-2 w-2 rounded-full bg-yellow-300 shadow-lg" />
//           </div>

//           {/* GLOSSY 3D TILE */}

//           <motion.div
//             drag="x"
//             dragConstraints={{
//               left: -160,
//               right: 160,
//             }}
//             dragElastic={0.75}
//             dragMomentum={true}
//             onDragStart={() => setDragging(true)}
//             onDrag={handleDrag}
//             onDragEnd={handleDragEnd}
//             whileHover={{ scale: 1.06 }}
//             whileTap={{ scale: 0.95 }}
//             className="relative flex h-36 w-36 cursor-grab flex-col items-center justify-center rounded-[25px] border border-white/30 bg-gradient-to-br from-white/30 via-white/10 to-black/50 p-4 text-center shadow-[0_25px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl active:cursor-grabbing sm:h-44 sm:w-44"
//           >
//             {/* GLOSS REFLECTION */}

//             <div className="pointer-events-none absolute inset-x-2 top-2 h-12 rounded-t-[20px] bg-gradient-to-b from-white/30 to-transparent" />

//             {/* LOGO */}

//             <div className="relative z-10 flex items-center justify-center">
//               <img
//                 src="/kidiwebtech-logo.png"
//                 alt="KIDIWEBTECH Logo"
//                 className="h-16 w-auto max-w-[130px] object-contain sm:h-20"
//               />
//             </div>

//             <div className="relative z-10 mt-2 text-[9px] font-bold tracking-[0.25em] text-white/90 sm:text-[10px]">
//               KIDIWEBTECH
//             </div>

//             <div className="absolute bottom-3 h-1 w-10 rounded-full bg-yellow-300" />

//             <div className="pointer-events-none absolute inset-0 rounded-[25px] ring-1 ring-inset ring-white/10" />
//           </motion.div>
//         </motion.div>

//         {/* DRAG HINT */}

//         <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
//           <p className="animate-pulse text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60 sm:text-xs sm:tracking-[0.25em]">
//             ↔ Grab & Throw The Tile
//           </p>
//         </div>
//       </div>

//       {/* SERVICE DESCRIPTION AND CTA */}

//       <div className="relative z-10 mx-auto -mt-1 flex max-w-7xl flex-col items-center justify-between gap-6 px-6 pb-10 sm:flex-row lg:px-12">
//         <div className="max-w-2xl text-center sm:text-left">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={service.number}
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.5 }}
//             >
//               <p className="text-sm leading-7 text-white/80">
//                 {service.description}
//               </p>

//               <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.15em] text-yellow-300 sm:text-xs">
//                 {service.keyword}
//               </p>

//               <p className="mt-2 text-xs font-bold tracking-widest text-white/40">
//                 {service.number} / 08 — KIDIWEBTECH SERVICES
//               </p>
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         <a
//           href={service.href}
//           className="shrink-0 rounded-full bg-yellow-400 px-8 py-4 text-sm font-black text-black shadow-lg transition hover:-translate-y-1 hover:bg-white"
//         >
//           Explore This Service ↗
//         </a>
//       </div>

//       {/* SERVICE NAVIGATION */}

//       {/* <div
//         id="services"
//         className="relative z-20 mx-auto flex max-w-7xl flex-wrap justify-center gap-2 px-6 pb-10"
//       >
//         {heroServices.map((item, index) => (
//           <button
//             key={item.number}
//             onClick={() => setActive(index)}
//             aria-label={`View ${item.keyword}`}
//             aria-pressed={active === index}
//             className={`rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300 ${
//               active === index
//                 ? "border-yellow-300 bg-yellow-300 text-black shadow-lg"
//                 : "border-white/20 bg-white/10 text-white/70 hover:bg-white/20"
//             }`}
//           >
//             {item.number}
//           </button>
//         ))}
//       </div> */}
//     </section>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  animate,
} from "framer-motion";

/* =========================================
   KIDIWEBTECH SEO SERVICES
========================================= */
const heroServices = [
  {
    number: "01",
    question: "Need a Website in Hyderabad?",
    answer: "We Build It.",
    description:
      "Looking for a website development company in Hyderabad? KIDIWEBTECH creates professional, responsive and SEO-friendly business websites for companies across Telangana and Andhra Pradesh.",
    keyword:
      "Website Development Company in Hyderabad | Web Development Services",
    href: "/website-development-services",
    background: "linear-gradient(125deg,#09090B 0%,#272044 50%,#7137A8 100%)",
    accent: "#FACC15",
  },
  {
    number: "02",
    question: "Need Professional Website Design?",
    answer: "We Design It.",
    description:
      "Choose KIDIWEBTECH for website designing services in Hyderabad. We create modern UI/UX designs, responsive websites and conversion-focused landing pages.",
    keyword: "Website Designing Company in Hyderabad | Web Design Services",
    href: "/services/web-development-company-hyderabad",
    background: "linear-gradient(125deg,#071426 0%,#075985 55%,#0891B2 100%)",
    accent: "#67E8F9",
  },
  {
    number: "03",
    question: "Need an E-Commerce Website?",
    answer: "Start Selling.",
    description:
      "Get professional e-commerce website development with secure payment gateways, product management, shopping carts and mobile-friendly online stores.",
    keyword: "E-Commerce Website Development | Online Store Development",
    href: "/ecommerce-development-services",
    background: "linear-gradient(125deg,#250A30 0%,#861657 55%,#DB2777 100%)",
    accent: "#FBCFE8",
  },
  {
    number: "04",
    question: "Need a Mobile App?",
    answer: "We Build Apps.",
    description:
      "Partner with a mobile app development company in Hyderabad for custom Android, iOS and cross-platform mobile application development.",
    keyword: "Mobile App Development Company in Hyderabad | Android & iOS Apps",
    href: "/services/mobile-app-development-hyderabad",
    background: "linear-gradient(125deg,#052E25 0%,#047857 55%,#10B981 100%)",
    accent: "#A7F3D0",
  },
  {
    number: "05",
    question: "Want Better Google Rankings?",
    answer: "Rank Higher.",
    description:
      "Grow your organic traffic with SEO services in Hyderabad, including technical SEO, on-page SEO, off-page SEO, keyword research and local SEO.",
    keyword: "SEO Services in Hyderabad | SEO Agency & SEO Optimization",
    href: "/seo-services-hyderabad",
    background: "linear-gradient(125deg,#171044 0%,#4338CA 55%,#8B5CF6 100%)",
    accent: "#DDD6FE",
  },
  {
    number: "06",
    question: "Need Digital Marketing?",
    answer: "Grow Online.",
    description:
      "KIDIWEBTECH provides digital marketing services in Hyderabad, including SEO, social media marketing, Google Ads and performance marketing.",
    keyword:
      "Digital Marketing Agency in Hyderabad | Digital Marketing Services",
    href: "/digital-marketing",
    background: "linear-gradient(125deg,#431407 0%,#C2410C 55%,#F59E0B 100%)",
    accent: "#FDE68A",
  },
  {
    number: "07",
    question: "Want More Local Customers?",
    answer: "Get Discovered.",
    description:
      "Improve your business visibility with local SEO services in Hyderabad, Google Business Profile optimization and location-based SEO across Telangana and Andhra Pradesh.",
    keyword:
      "Local SEO Services in Hyderabad | Google Business Profile Optimization",
    href: "/local-seo-services-hyderabad",
    background: "linear-gradient(125deg,#082F49 0%,#0369A1 55%,#4F46E5 100%)",
    accent: "#BAE6FD",
  },
  {
    number: "08",
    question: "Need AI & Business Automation?",
    answer: "Automate Smarter.",
    description:
      "Looking for AI automation services in Hyderabad? KIDIWEBTECH helps businesses automate workflows, integrate AI-powered tools, streamline operations and improve productivity with intelligent business automation solutions.",
    keyword:
      "AI Automation Services in Hyderabad | Business Process Automation",
    href: "/ai-automation",
    background: "linear-gradient(125deg,#18181B 0%,#713F12 55%,#CA8A04 100%)",
    accent: "#FDE047",
  },
];
/* =========================================
   MAIN HERO COMPONENT
========================================= */

export default function Hero() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [dragging, setDragging] = useState(false);

  const angle = useMotionValue(-10);

  const smoothAngle = useSpring(angle, {
    stiffness: 65,
    damping: 12,
    mass: 1.2,
  });

  const service = heroServices[active];
  const previousService = heroServices[previous];

  /* =========================================
     CHANGE SERVICE
  ========================================= */

  const changeService = (nextIndex) => {
    if (nextIndex === active) return;

    setPrevious(active);
    setActive(nextIndex);
  };

  /* =========================================
     AUTOMATIC PENDULUM ANIMATION
  ========================================= */

  useEffect(() => {
    if (dragging) return;

    const controls = animate(angle, [-12, 12, -12], {
      duration: 4,
      ease: "easeInOut",
      repeat: Infinity,
    });

    return () => controls.stop();
  }, [dragging, angle]);

  /* =========================================
     AUTOMATIC SERVICE SWITCHING
  ========================================= */

  useEffect(() => {
    if (dragging) return;

    const timer = setInterval(() => {
      setActive((current) => {
        const next = (current + 1) % heroServices.length;

        setPrevious(current);

        return next;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [dragging]);

  /* =========================================
     DRAG INTERACTION
  ========================================= */

  const handleDrag = (_, info) => {
    const newAngle = Math.max(-38, Math.min(38, info.offset.x * 0.45));

    angle.set(newAngle);
  };

  const handleDragEnd = (_, info) => {
    setDragging(false);

    const velocity = info.velocity.x;

    const throwAngle = Math.max(
      -25,
      Math.min(25, info.offset.x * 0.45 + velocity * 0.025),
    );

    angle.set(throwAngle);

    const next = (active + 1) % heroServices.length;

    setPrevious(active);
    setActive(next);
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <section
      id="home"
      className="relative min-h-[760px] overflow-hidden bg-[#03112D] text-white lg:min-h-[850px]"
    >
      {/* =====================================
          BACKGROUND BASE
      ===================================== */}

      <div
        className="absolute inset-0"
        style={{
          background: previousService.background,
        }}
      />

      {/* =====================================
          CINEMATIC DIAGONAL WIPER
      ===================================== */}

      <AnimatePresence mode="sync">
        <motion.div
          key={service.number}
          className="absolute inset-0 z-[1] overflow-hidden"
          style={{
            background: service.background,
          }}
          initial={{
            clipPath: "polygon(100% 0%,100% 0%,100% 100%,100% 100%)",
          }}
          animate={{
            clipPath: "polygon(0% 0%,100% 0%,100% 100%,18% 100%)",
          }}
          transition={{
            duration: 1.5,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          {/* GLOWING DIAGONAL EDGE */}

          <motion.div
            className="pointer-events-none absolute -right-[5%] top-0 h-[150%] w-[4px]"
            style={{
              background:
                "linear-gradient(to bottom,#FFFFFF,#27D3D8,#FACC15,#FFFFFF)",
              boxShadow: "0 0 10px #27D3D8, 0 0 25px #27D3D8, 0 0 45px #FACC15",
              transform: "rotate(-8deg)",
              transformOrigin: "top center",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* =====================================
          BACKGROUND LIGHT EFFECTS
      ===================================== */}

      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.13),transparent_48%)]" />

      <div className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(120deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)]" />

      {/* BLUE AND GOLD WAVES */}

      <div className="pointer-events-none absolute bottom-0 left-0 z-[3] h-48 w-full overflow-hidden">
        <div className="absolute -bottom-24 left-[-10%] h-52 w-[120%] rotate-[-5deg] rounded-[50%] border-t border-cyan-300/40 bg-gradient-to-t from-blue-600/20 to-transparent shadow-[0_-10px_50px_rgba(0,180,255,0.15)]" />

        <div className="absolute -bottom-32 left-[-10%] h-52 w-[120%] rotate-[5deg] rounded-[50%] border-t border-yellow-300/30" />
      </div>

      {/* =====================================
          NAVIGATION
      ===================================== */}

      <nav className="relative z-30 mx-auto flex max-w-7xl items-center justify-between border-b border-white/10 px-5 py-6 lg:px-12">
        <a
          href="/"
          className="flex items-center gap-2"
          aria-label="KIDIWEBTECH Home"
        >
          <span className="text-4xl font-black italic text-yellow-400">K</span>

          <span className="flex flex-col">
            <span className="text-xl font-black tracking-tight sm:text-2xl">
              KIDIWEBTECH
            </span>

            <span className="text-[10px] tracking-wider text-white/70">
              Web • Marketing • Growth
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
          <a href="/" className="transition hover:text-yellow-300">
            Home
          </a>

          <a href="#services" className="transition hover:text-yellow-300">
            Services
          </a>

          <a href="/portfolio" className="transition hover:text-yellow-300">
            Portfolio
          </a>

          <a href="/about" className="transition hover:text-yellow-300">
            About
          </a>

          <a href="/blog" className="transition hover:text-yellow-300">
            Blog
          </a>

          <a href="/contact" className="transition hover:text-yellow-300">
            Contact
          </a>
        </div>

        <a
          href="/contact"
          className="rounded-full bg-yellow-400 px-5 py-3 text-xs font-black text-black shadow-lg transition hover:-translate-y-1 hover:bg-white sm:px-6 sm:text-sm"
        >
          Get a Free Quote →
        </a>
      </nav>

      {/* =====================================
          MAIN HERO HEADING
      ===================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-12 text-center sm:px-8 lg:pt-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-6 inline-block rounded-full border border-white/30 bg-white/10 px-5 py-3 text-[9px] font-bold uppercase tracking-[0.2em] backdrop-blur-xl sm:text-xs sm:tracking-[0.3em]"
        >
          <span className="mr-2 text-yellow-400">●</span>
          Website Development & Digital Marketing Agency
          <span className="ml-2 text-yellow-400">●</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-7xl md:text-8xl lg:text-[100px]"
        >
          <span className="block">WEBSITE DEVELOPMENT</span>

          <span className="mt-3 block text-yellow-300">
            COMPANY IN HYDERABAD.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mx-auto mt-7 max-w-3xl text-sm leading-7 text-white/85 sm:text-base"
        >
          KIDIWEBTECH is a Hyderabad-based website development and digital
          marketing agency providing professional website designing, custom web
          development, SEO services, local SEO, Google Ads, PPC campaigns,
          mobile app development and AI automation solutions for businesses
          across Hyderabad, Telangana and Andhra Pradesh.
        </motion.p>
        {/* SEO SUPPORTING KEYWORDS */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2"
        >
          {[
            "Web Development Hyderabad",
            "Website Design Hyderabad",
            "SEO Agency Hyderabad",
            "Digital Marketing Hyderabad",
            "PPC Services Hyderabad",
            "Local SEO Hyderabad",
            "Mobile App Development",
            "AI Automation",
          ].map((keyword) => (
            <span
              key={keyword}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[10px] font-medium text-white/70 transition hover:border-yellow-400 hover:text-yellow-300 sm:text-xs"
            >
              {keyword}
            </span>
          ))}
        </motion.div>
      </div>

      {/* =====================================
          QUESTION AND ANSWER AREA
      ===================================== */}

      <div className="relative mx-auto mt-14 flex h-[350px] max-w-7xl items-start justify-center px-4 sm:h-[420px]">
        {/* LEFT QUESTION */}

        <div className="absolute left-0 top-10 z-10 w-[42%] pr-2 text-right sm:top-16 sm:pr-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={service.question}
              initial={{
                opacity: 0,
                x: -45,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                x: -30,
                filter: "blur(8px)",
              }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-3 block text-[9px] font-bold tracking-[0.2em] text-white/60 sm:text-xs">
                THE QUESTION
              </span>

              <h2 className="text-xl font-black leading-tight sm:text-3xl lg:text-5xl">
                {service.question}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT ANSWER */}

        <div className="absolute right-0 top-10 z-10 w-[42%] pl-2 text-left sm:top-16 sm:pl-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={service.answer}
              initial={{
                opacity: 0,
                x: 45,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                x: 30,
                filter: "blur(8px)",
              }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-3 block text-[9px] font-bold tracking-[0.2em] text-white/60 sm:text-xs">
                THE ANSWER
              </span>

              <h2
                className="text-2xl font-black leading-tight sm:text-4xl lg:text-5xl"
                style={{ color: service.accent }}
              >
                {service.answer}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* =================================
             CENTRAL PENDULUM
        ================================= */}

        <motion.div
          className="absolute left-1/2 top-0 z-20 flex flex-col items-center"
          style={{
            rotate: smoothAngle,
            transformOrigin: "top center",
            x: "-50%",
          }}
        >
          {/* ROPE */}

          <div className="relative h-[145px] w-[3px] bg-gradient-to-b from-white/50 via-yellow-200 to-white shadow-[0_0_10px_rgba(255,255,255,0.6)] sm:h-[180px]">
            <div className="absolute -left-[3px] top-0 h-2 w-2 rounded-full bg-yellow-300 shadow-lg" />
          </div>

          {/* GLOSSY LOGO TILE */}

          <motion.div
            drag="x"
            dragConstraints={{
              left: -140,
              right: 140,
            }}
            dragElastic={0.75}
            dragMomentum={true}
            onDragStart={() => setDragging(true)}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex h-28 w-28 cursor-grab flex-col items-center justify-center rounded-[25px] border border-white/40 bg-gradient-to-br from-white/30 via-blue-950/90 to-black/80 p-4 text-center shadow-[0_25px_70px_rgba(0,0,0,0.6)] backdrop-blur-2xl active:cursor-grabbing sm:h-40 sm:w-40"
          >
            {/* GLASS REFLECTION */}

            <div className="pointer-events-none absolute inset-x-2 top-2 h-10 rounded-t-[20px] bg-gradient-to-b from-white/40 to-transparent" />

            {/* KIDIWEBTECH LOGO */}

            <img
              src="/kidiwebtech-logo.png"
              alt="KIDIWEBTECH Logo"
              className="relative z-10 h-14 w-auto max-w-[95px] object-contain sm:h-20 sm:max-w-[130px]"
            />

            <span className="relative z-10 mt-2 text-[8px] font-black tracking-[0.2em] text-white sm:text-[10px]">
              KIDIWEBTECH
            </span>

            <div className="absolute bottom-2 h-1 w-10 rounded-full bg-yellow-300 shadow-[0_0_12px_#FACC15]" />
          </motion.div>
        </motion.div>

        {/* DRAG HINT */}

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
          <p className="animate-pulse text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 sm:text-xs">
            ↔ Grab & Throw The Tile
          </p>
        </div>
      </div>

      {/* =====================================
          SERVICE DESCRIPTION AND CTA
      ===================================== */}

      <div className="relative z-10 mx-auto -mt-1 flex max-w-7xl flex-col items-center justify-between gap-6 px-6 pb-12 sm:flex-row lg:px-12">
        <div className="max-w-2xl text-center sm:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={service.number}
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -10,
              }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm leading-7 text-white/85">
                {service.description}
              </p>

              <p
                className="mt-3 text-[10px] font-black uppercase tracking-[0.15em] sm:text-xs"
                style={{ color: service.accent }}
              >
                {service.keyword}
              </p>

              <p className="mt-2 text-xs font-bold tracking-widest text-white/50">
                {service.number} / 08 — KIDIWEBTECH SERVICES
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.a
          key={service.href}
          href={service.href}
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="shrink-0 rounded-full bg-yellow-400 px-8 py-4 text-sm font-black text-black shadow-[0_0_25px_rgba(250,204,21,0.3)] transition hover:-translate-y-1 hover:bg-white"
        >
          Explore This Service →
        </motion.a>
      </div>

      {/* =====================================
          SERVICE NAVIGATION DOTS
      ===================================== */}

      <div
        id="services"
        className="relative z-20 flex justify-center gap-2 pb-8"
      >
        {heroServices.map((item, index) => (
          <button
            key={item.number}
            onClick={() => changeService(index)}
            aria-label={`View ${item.keyword}`}
            aria-pressed={active === index}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              active === index
                ? "w-9 bg-yellow-300 shadow-[0_0_12px_#FACC15]"
                : "w-2.5 bg-white/40 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
