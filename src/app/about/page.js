import Link from "next/link";

const SITE_URL = "https://www.kidiwebtech.com";

export const metadata = {
  title: "About KidiWebTech | Website Development & SEO Agency Hyderabad",
  description:
    "Discover KidiWebTech, a Hyderabad-based digital agency offering website design and development, SEO, local SEO, Google Ads management and digital marketing solutions.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About KidiWebTech | Digital Agency in Hyderabad",
    description:
      "Learn about KidiWebTech and our website development, SEO and digital marketing services for businesses.",
    url: `${SITE_URL}/about`,
    siteName: "KidiWebTech",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-about.jpg`,
        width: 1200,
        height: 630,
        alt: "About KidiWebTech digital agency",
      },
    ],
  },
};

const services = [
  {
    number: "01",
    icon: "💻",
    title: "Website Design & Development",
    desc: "Professional, responsive websites designed to present your business clearly and give visitors a smooth experience.",
    href: "/website-design-company-hyderabad",
  },
  {
    number: "02",
    icon: "📈",
    title: "SEO Services",
    desc: "Technical SEO, on-page optimisation, keyword research and content planning to improve organic search visibility.",
    href: "/seo-services-hyderabad",
  },
  {
    number: "03",
    icon: "📍",
    title: "Local SEO",
    desc: "Help customers discover your business through relevant local searches and an accurately maintained Google Business Profile.",
    href: "/local-seo-services-hyderabad",
  },
  {
    number: "04",
    icon: "🎯",
    title: "Google Ads Management",
    desc: "Plan and manage paid search campaigns around your target audience, services and marketing objectives.",
    href: "/google-ads-agency",
  },
  {
    number: "05",
    icon: "📱",
    title: "Mobile App Development",
    desc: "Build mobile application experiences around your business idea, user needs and required functionality.",
    href: "/mobile-app-development-company-hyderabad",
  },
  {
    number: "06",
    icon: "⚛️",
    title: "React JS Development",
    desc: "Develop interactive web interfaces and custom frontend applications using modern React technologies.",
    href: "/reactjs-development-company-hyderabad",
  },
];

const values = [
  {
    icon: "🧭",
    title: "Understand Before Building",
    desc: "We start by understanding your business, audience, goals and requirements before recommending a solution.",
  },
  {
    icon: "✨",
    title: "User-Focused Experiences",
    desc: "We consider clarity, usability, responsive layouts and consistent design across different devices.",
  },
  {
    icon: "⚙️",
    title: "Practical Technology",
    desc: "We select technologies and tools according to the project scope, functionality and future maintenance needs.",
  },
  {
    icon: "📊",
    title: "Purposeful Digital Marketing",
    desc: "We connect SEO and advertising activities to relevant audiences, useful website content and business objectives.",
  },
];

const process = [
  {
    step: "01",
    title: "Understand",
    desc: "We discuss your business, target customers, project goals and expectations.",
  },
  {
    step: "02",
    title: "Plan",
    desc: "We outline the scope, website structure, design direction and suitable strategy.",
  },
  {
    step: "03",
    title: "Create",
    desc: "We design, develop or implement the agreed digital solution and review the work with you.",
  },
  {
    step: "04",
    title: "Launch & Improve",
    desc: "We prepare the project for launch and identify opportunities for ongoing improvement.",
  },
];

const faqs = [
  {
    q: "What is KidiWebTech?",
    a: "KidiWebTech is a digital agency based in Hyderabad, Telangana, India. The company provides website design and development, SEO, local SEO, Google Ads management and digital marketing services.",
  },
  {
    q: "What services does KidiWebTech provide?",
    a: "KidiWebTech provides website design and development, mobile app development, React JS development, SEO services, local SEO and Google Ads management.",
  },
  {
    q: "Where is KidiWebTech located?",
    a: "KidiWebTech is based in Hyderabad, Telangana, India. Contact the team to discuss your project and service requirements.",
  },
  {
    q: "Does KidiWebTech work with businesses outside Hyderabad?",
    a: "Yes. Businesses in other locations can contact KidiWebTech to discuss website development and digital marketing requirements. The project scope and delivery approach can be discussed remotely.",
  },
  {
    q: "Can I discuss a website and SEO project together?",
    a: "Yes. You can discuss website design or development along with SEO requirements. Planning both together can help align the website structure, content and search optimisation goals.",
  },
  {
    q: "How can I contact KidiWebTech?",
    a: "You can contact KidiWebTech through the website contact page or WhatsApp to discuss your project requirements.",
  },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "KidiWebTech",
  url: SITE_URL,
  logo: `${SITE_URL}/kidiwebtech-logo.png`,
  description:
    "KidiWebTech is a Hyderabad-based digital agency providing website design and development, SEO, local SEO, Google Ads management and digital marketing services.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9390627367",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Telugu", "Hindi"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About",
      item: `${SITE_URL}/about`,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white pt-20 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationSchema,
            breadcrumbSchema,
            faqSchema,
          ]),
        }}
      />

      {/* BREADCRUMB */}
      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-7xl px-6 pt-6 text-sm text-slate-500"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition hover:text-blue-600">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-slate-800" aria-current="page">
            About Us
          </li>
        </ol>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-50">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-cyan-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Digital Solutions for Growing Businesses
            </span>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
              We Help Businesses Build a{" "}
              <span className="text-blue-600">Stronger Digital Presence</span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-8 text-slate-600">
              KidiWebTech is a digital agency based in Hyderabad, India. We
              bring website design and development, SEO and digital marketing
              together to help businesses present their services and connect
              with customers online.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Discuss Your Project
              </Link>
              <Link
                href="/projects"
                className="rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                Explore Our Work →
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
              <span>✓ Website Development</span>
              <span>✓ Search Optimisation</span>
              <span>✓ Digital Marketing</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-100/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-blue-900/10">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="Professionals collaborating on a digital project"
                className="h-[340px] w-full rounded-2xl object-cover md:h-[440px]"
                fetchPriority="high"
                decoding="async"
              />
              <div className="grid grid-cols-3 gap-2 p-3 text-center">
                {[
                  ["Design", "Clear experiences"],
                  ["Develop", "Useful websites"],
                  ["Grow", "Digital visibility"],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-xl bg-slate-50 p-3">
                    <p className="font-bold text-blue-700">{title}</p>
                    <p className="mt-1 text-xs text-slate-500">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 p-3 shadow-lg md:order-1">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
              alt="Modern workspace for creative and technology projects"
              className="h-[320px] w-full rounded-2xl object-cover md:h-[420px]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="order-1 md:order-2">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              Who We Are
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-slate-950 md:text-4xl">
              Digital Thinking. Practical Solutions. Better Experiences.
            </h2>
            <p className="mb-5 leading-8 text-slate-600">
              KidiWebTech works with businesses that want to establish, improve
              or grow their online presence. We understand that a business
              website should do more than look attractive. It should explain
              what the business offers, make information easy to find and guide
              visitors towards taking action.
            </p>
            <p className="mb-5 leading-8 text-slate-600">
              Our services combine website design, custom development, search
              engine optimisation and digital marketing. We discuss the
              requirements of each project and plan a solution around its
              audience, functionality and objectives.
            </p>
            <p className="leading-8 text-slate-600">
              Based in Hyderabad, Telangana, we can discuss projects with
              businesses locally and in other locations.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 font-bold text-blue-600 transition hover:gap-3 hover:text-blue-800"
            >
              Let&apos;s Talk About Your Project <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              Our Purpose
            </p>
            <h2 className="mb-5 text-3xl font-bold text-slate-950 md:text-4xl">
              What Guides Our Work
            </h2>
            <p className="leading-8 text-slate-600">
              We believe digital solutions should be useful, understandable and
              aligned with the real needs of the business using them.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <article className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm md:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                🎯
              </div>
              <h3 className="text-2xl font-bold text-slate-950">Our Mission</h3>
              <p className="mt-5 leading-8 text-slate-600">
                To help businesses build a clear and effective digital presence
                through professional websites, thoughtful user experiences,
                search visibility and digital marketing solutions.
              </p>
            </article>

            <article className="rounded-3xl border border-cyan-100 bg-white p-8 shadow-sm md:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-3xl">
                🚀
              </div>
              <h3 className="text-2xl font-bold text-slate-950">Our Vision</h3>
              <p className="mt-5 leading-8 text-slate-600">
                To make useful digital technology and online growth solutions
                more accessible to businesses, helping them communicate
                confidently and serve their customers better.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              How We Think
            </p>
            <h2 className="mb-6 text-3xl font-bold text-slate-950 md:text-4xl">
              An Approach Built Around Your Business
            </h2>
            <p className="leading-8 text-slate-600">
              Every business has different customers, challenges and priorities.
              We use a practical approach to understand those differences and
              plan the right combination of design, development and marketing
              activities.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <span className="text-3xl">{value.icon}</span>
                <h3 className="mt-4 font-bold text-slate-900">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {value.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL BREAK */}
      <section className="relative overflow-hidden bg-slate-950">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=85"
          alt="Digital work and technology displayed on a laptop"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-blue-950/70" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-300">
              Our Perspective
            </p>
            <h2 className="text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Your Website Is More Than an Online Presence. It&apos;s Part of
              Your Business Experience.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              From the first impression to the enquiry form, every detail should
              help visitors understand your business and take the next step.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              What We Do
            </p>
            <h2 className="mb-5 text-3xl font-bold text-slate-950 md:text-4xl">
              Our Digital Services
            </h2>
            <p className="leading-8 text-slate-600">
              Explore website, development and digital marketing services
              offered by KidiWebTech. We can discuss the right scope for your
              business and project.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-4xl">{service.icon}</span>
                  <span className="text-sm font-bold text-blue-200">
                    {service.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-blue-600">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {service.desc}
                </p>
                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 transition group-hover:gap-3"
                >
                  Explore Service <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            How We Work
          </p>
          <h2 className="mb-5 text-3xl font-bold text-slate-950 md:text-4xl">
            From First Conversation to Launch
          </h2>
          <p className="leading-7 text-slate-600">
            A straightforward process helps keep project goals, expectations and
            next steps clear.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-7"
            >
              <span className="text-5xl font-extrabold text-blue-100">
                {item.step}
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* HYDERABAD */}
      <section className="bg-blue-50 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              Our Location
            </p>
            <h2 className="mb-6 text-3xl font-bold text-slate-950 md:text-4xl">
              Based in Hyderabad. Open to Working Across Locations.
            </h2>
            <p className="mb-5 leading-8 text-slate-600">
              KidiWebTech is based in Hyderabad, Telangana, India. We work with
              businesses looking for website development, search optimisation
              and digital marketing solutions.
            </p>
            <p className="leading-8 text-slate-600">
              Whether your business is in Hyderabad or another location, you can
              get in touch to discuss your goals, project requirements and
              preferred way of working.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Contact Our Team →
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-3 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1200&q=85"
              alt="Business professionals discussing a project"
              className="h-[320px] w-full rounded-2xl object-cover md:h-[400px]"
              loading="lazy"
              decoding="async"
            />
            <div className="p-5">
              <p className="text-sm font-semibold text-blue-700">KidiWebTech</p>
              <p className="mt-1 text-lg font-bold text-slate-900">
                Hyderabad, Telangana, India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            FAQs
          </p>
          <h2 className="text-3xl font-bold text-slate-950 md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Learn more about KidiWebTech, our services and how to get started.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-slate-200 bg-white p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                {faq.q}
                <span className="text-2xl font-normal text-blue-600 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-blue-600 py-20 text-white md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-100">
            Let&apos;s Build Something Meaningful
          </p>
          <h2 className="mb-6 text-3xl font-extrabold md:text-5xl">
            Have a Project in Mind?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl leading-8 text-blue-100">
            Tell us about your business and what you want to achieve online.
            Let&apos;s discuss a website, SEO or digital marketing solution that
            fits your requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Contact KidiWebTech
            </Link>
            <a
              href="https://wa.me/919390627367"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
