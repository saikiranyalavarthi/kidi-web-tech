



import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "./Components/Navbar";
import Footer from "./Footer/Footer";
import FloatingSocialButtons from "./Components/FloatingSocialButtons";

import Script from "next/script";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import ContactPopup from "./Components/ContactPopup";

/* =========================================
   FONTS
========================================= */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* =========================================
   WEBSITE CONSTANTS
========================================= */

const SITE_URL = "https://www.kidiwebtech.com";
const SITE_NAME = "KidiWebTech";

/* =========================================
   GLOBAL SEO METADATA
========================================= */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

 title: {
  default: "Website Development Company in Hyderabad",
  template: "%s | KidiWebTech",
},
  description:
  "KidiWebTech provides professional website development, website design, Next.js and React development, SEO services and digital marketing solutions for businesses in Hyderabad and Telangana.",
  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,

  keywords: [
    "web development company in Hyderabad",
    "website development company Hyderabad",
    "website design company Hyderabad",
    "SEO company in Hyderabad",
    "SEO services Hyderabad",
    "Next.js development company Hyderabad",
    "React.js development company Hyderabad",
    "custom website development",
    "technical SEO Hyderabad",
    "local SEO Hyderabad",
    "website redesign services",
    "KidiWebTech",
  ],

  /*
   * IMPORTANT:
   * Do not set a global canonical URL here.
   * Add the correct canonical URL to each page's metadata.
   */

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "oRuxF-tkLeI9a3b51z2Ic1GkLtcyQdErTtqTYVpjkl0",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,

  title: "Website Development Company in Hyderabad | KidiWebTech",

    description:
      "Professional website development, website design, Next.js, React.js and SEO services for businesses in Hyderabad and across Telangana.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KidiWebTech Web Development and SEO Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

   title: "Website Development Company in Hyderabad | KidiWebTech",

    description:
      "Website development, Next.js, React.js and SEO services in Hyderabad, Telangana.",

    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

/* =========================================
   STRUCTURED DATA - JSON-LD
========================================= */

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,

      name: SITE_NAME,
      url: SITE_URL,

      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },

      description:
        "KidiWebTech provides website development, website design, Next.js, React.js and SEO services.",

      sameAs: [
        "https://www.instagram.com/kidi.webtech/",
        "https://www.linkedin.com/in/kidi-webtech-a86b8b3a2/",
        "https://www.facebook.com/profile.php?id=61585391203839",
      ],
    },

    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#professional-service`,

      name: SITE_NAME,
      url: SITE_URL,

      image: `${SITE_URL}/logo.png`,
      telephone: "+91-9390627367",

  description:
    "KidiWebTech provides website development, website design, Next.js, React.js and SEO services.",
contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9390627367",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Telugu"],
  },
      parentOrganization: {
        "@id": `${SITE_URL}/#organization`,
      },

      areaServed: [
        {
          "@type": "City",
          name: "Hyderabad",
        },
        {
          "@type": "City",
          name: "Secunderabad",
        },
        {
          "@type": "AdministrativeArea",
          name: "Telangana",
        },
        {
          "@type": "Country",
          name: "India",
        },
      ],

      knowsAbout: [
        "Website Development",
        "Website Design",
        "Next.js Development",
        "React.js Development",
        "Search Engine Optimization",
        "Technical SEO",
        "Local SEO",
        "Ecommerce Website Development",
        "Digital Marketing",
      ],
    },

   

    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,

      url: SITE_URL,
      name: SITE_NAME,

      description:
        "KidiWebTech website development and SEO services in Hyderabad.",

      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },

      inLanguage: "en-IN",
    },
  ],
};

/* =========================================
   ROOT LAYOUT
========================================= */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black`}
      >
        {/* STRUCTURED DATA */}

        <script
          id="kidiwebtech-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        {/* GOOGLE ANALYTICS 4 */}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BG2NCCWS17"
          strategy="afterInteractive"
        />

        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];

            function gtag(){
              dataLayer.push(arguments);
            }

            gtag('js', new Date());

            gtag('config', 'G-BG2NCCWS17', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        {/* GOOGLE ADSENSE */}

        <Script
          async
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-10316123185109089"
          crossOrigin="anonymous"
        />

        {/* WEBSITE CONTENT */}

        <Navbar />

        <main>{children}</main>

        <FloatingSocialButtons />
<ContactPopup />
        <Footer />

        <Analytics />
      </body>
    </html>
  );
}
