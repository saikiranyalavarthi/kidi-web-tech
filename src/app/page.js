import Link from "next/link";

import Herosection from "./Components/Herosection";
import TrustedBySection from "./Components/TrustedBySection";
import ServicesSection from "./Components/ServicesSection";
import IndustriesSection from "./Components/IndustriesSection";
import ProcessSection from "./Components/ProcessSection";
import DeliveredWebsites from "./Components/DeliveredWebsites";
import TestimonialsSection from "./Components/TestimonialsSection";
import FAQSection from "./Components/FAQSection";
import ContactPage from "./contact/page";
import CaseStudiesSection from "./Components/CaseStudiesSection";
import FestivalBanner from "./Components/FestivalBanner";

import AboutSection from "./Components/AboutSection";
import TemplateShowcase from "./Components/TemplateShowcase";
import BentoShowcase from "./Components/BentoShowcase";
import LandingPagesShowcase from "./Components/LandingPagesShowcase";
import AIAgentSection from "./Components/AIAgentSection";
import BrandHero from "./Components/BrandHero";

import KidiFeaturesSection from "./Components/KidiFeaturesSection";
import OrbitShowcase from "./Components/OrbitShowcase";
import Herotrain from "./Components/Herotrain";


/* =========================================================
   HOMEPAGE SEO METADATA
========================================================= */

/* =========================================================
   HOMEPAGE SEO METADATA
========================================================= */

export const metadata = {
  metadataBase: new URL("https://www.kidiwebtech.com"),

  title: "Website Development Company in Hyderabad | KidiWebTech",

  description:
    "Looking for a website development company in Hyderabad? KidiWebTech offers professional website design, custom web development, Next.js, React, SEO, digital marketing and mobile app development services.",

  keywords: [
    "KidiWebTech",
    "website development company in Hyderabad",
    "web development company in Hyderabad",
    "website designing company in Hyderabad",
    "website design services in Hyderabad",
    "web development services in Hyderabad",
    "SEO services in Hyderabad",
    "SEO agency in Hyderabad",
    "digital marketing agency in Hyderabad",
    "digital marketing services in Hyderabad",
    "PPC services in Hyderabad",
    "Google Ads agency in Hyderabad",
    "local SEO services in Hyderabad",
    "mobile app development company in Hyderabad",
    "ecommerce website development",
    "custom website development",
    "Next.js development company",
    "React.js development company",
    "AI automation services",
    "website development company in Telangana",
    "website development company in India",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "KidiWebTech",
    title: "Website Development Company in Hyderabad | KidiWebTech",
    description:
      "Professional website development, website design, SEO and digital marketing services in Hyderabad. Build your business online with KidiWebTech.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KidiWebTech Website Development and Digital Marketing Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Website Development Company in Hyderabad | KidiWebTech",
    description:
      "Website design, web development, SEO and digital marketing services in Hyderabad by KidiWebTech.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
};

/* =========================================================
   HOMEPAGE
========================================================= */

export default function Home() {
  return (
    <div className="bg-black text-white font-sans overflow-x-hidden">
      {/* HERO SECTION */}
      <Herotrain/>

      {/* FESTIVAL BANNER */}
      <FestivalBanner />

      <TrustedBySection />
      <BentoShowcase />
      <ServicesSection />

      <TemplateShowcase />
      <LandingPagesShowcase />
      <DeliveredWebsites />
      <AIAgentSection />
      <BrandHero />

      <KidiFeaturesSection />

      <CaseStudiesSection />

      {/* TESTIMONIALS */}
      <TestimonialsSection />
   
      <FAQSection />

      {/* CONTACT SECTION */}
      <ContactPage />
    </div>
  );
}
