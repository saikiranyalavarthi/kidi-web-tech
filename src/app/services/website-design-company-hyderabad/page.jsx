import React from "react";

const pageUrl = "https://www.kidiwebtech.com/website-design-company-hyderabad";

export const metadata = {
  title: "Website Design Company in Hyderabad | KidiWebTech",
  description:
    "Looking for a website design company in Hyderabad? KidiWebTech creates professional, responsive and SEO-friendly business, corporate and ecommerce websites.",
  keywords: [
    "Website Design Company Hyderabad",
    "Web Design Company Hyderabad",
    "Website Design Services Hyderabad",
    "Business Website Design Hyderabad",
    "Corporate Website Design Hyderabad",
    "Ecommerce Website Design Hyderabad",
    "Custom Website Design Hyderabad",
    "UI UX Design Company Hyderabad",
    "Responsive Website Design Hyderabad",
    "Landing Page Design Hyderabad",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Website Design Company in Hyderabad | KidiWebTech",
    description:
      "Professional website design services for businesses in Hyderabad. Modern, responsive and SEO-friendly website experiences.",
    url: pageUrl,
    siteName: "KidiWebTech",
    locale: "en_IN",
    type: "website",
  },
};

const images = {
  hero: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85",
  business:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
  corporate:
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80",
  ecommerce:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&auto=format&fit=crop&q=80",
  uiux: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=900&auto=format&fit=crop&q=80",
  landing:
    "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900&auto=format&fit=crop&q=80",
  redesign:
    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&auto=format&fit=crop&q=80",
  team: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&auto=format&fit=crop&q=85",
  workspace:
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&auto=format&fit=crop&q=85",
  realestate:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&auto=format&fit=crop&q=80",
  healthcare:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&auto=format&fit=crop&q=80",
  education:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=80",
};

const services = [
  {
    title: "Business Website Design",
    description:
      "Professional business websites that communicate your services, build credibility and help generate enquiries.",
    image: images.business,
    tags: "Business Websites · Lead Generation",
  },
  {
    title: "Corporate Website Design",
    description:
      "Modern corporate website experiences with structured layouts, brand-focused visuals and clear navigation.",
    image: images.corporate,
    tags: "Corporate · Professional",
  },
  {
    title: "Ecommerce Website Design",
    description:
      "Online store experiences with product displays, shopping journeys and intuitive checkout interfaces.",
    image: images.ecommerce,
    tags: "Ecommerce · Online Stores",
  },
  {
    title: "UI/UX Design Services",
    description:
      "User-focused website interfaces, wireframes, prototypes and design systems for better digital experiences.",
    image: images.uiux,
    tags: "UI Design · UX · Figma",
  },
  {
    title: "Landing Page Design",
    description:
      "Focused landing pages for campaigns, services and products with clear messaging and conversion paths.",
    image: images.landing,
    tags: "Landing Pages · Campaigns",
  },
  {
    title: "Website Redesign Services",
    description:
      "Improve your existing website with updated layouts, better navigation and responsive visual design.",
    image: images.redesign,
    tags: "Redesign · User Experience",
  },
];

const industries = [
  {
    title: "Real Estate Websites",
    description:
      "Property websites with project galleries, property details, enquiry forms and lead-generation features.",
    image: images.realestate,
  },
  {
    title: "Healthcare Websites",
    description:
      "Professional healthcare websites with service information, appointment enquiries and clear navigation.",
    image: images.healthcare,
  },
  {
    title: "Education Websites",
    description:
      "Educational websites for institutes, academies and training organisations.",
    image: images.education,
  },
  {
    title: "Business & Corporate Websites",
    description:
      "Brand-focused websites for businesses, service providers and growing companies.",
    image: images.corporate,
  },
];

const process = [
  {
    step: "01",
    title: "Discovery & Planning",
    description:
      "We understand your business, audience, competitors, website goals and design preferences.",
  },
  {
    step: "02",
    title: "Wireframing",
    description:
      "We plan the page structure, navigation, content hierarchy and user journey.",
  },
  {
    step: "03",
    title: "Visual Design",
    description:
      "We develop the visual direction with typography, colours, layouts and imagery.",
  },
  {
    step: "04",
    title: "Development & Launch",
    description:
      "We implement the approved design, test responsiveness and prepare your website for launch.",
  },
];

const benefits = [
  "Custom website layouts based on your brand",
  "Mobile-responsive website experiences",
  "SEO-friendly page structure",
  "User-focused navigation and design",
  "Modern frontend and CMS technologies",
  "Website redesign and ongoing improvements",
];

const technologies = [
  "Next.js",
  "React.js",
  "WordPress",
  "Tailwind CSS",
  "TypeScript",
  "JavaScript",
  "Figma",
  "Elementor",
  "HTML5",
  "CSS3",
  "Responsive Design",
  "SEO",
];

const locations = [
  "Hitech City",
  "Madhapur",
  "Gachibowli",
  "Kondapur",
  "Banjara Hills",
  "Jubilee Hills",
  "Kukatpally",
  "Secunderabad",
  "Ameerpet",
  "KPHB",
  "Miyapur",
  "Manikonda",
];

const faqs = [
  {
    q: "How much does website design cost in Hyderabad?",
    a: "Website design costs depend on the number of pages, functionality, design requirements and integrations. Simple landing pages may start from ₹5,000, while advanced ecommerce and corporate projects require a larger budget. Contact us for a project-specific estimate.",
  },
  {
    q: "How long does website design take?",
    a: "A typical business website may take around 5–10 business days. Larger corporate and ecommerce websites may take 2–4 weeks or more depending on scope and feedback.",
  },
  {
    q: "Will my website be mobile responsive?",
    a: "Yes. We design responsive layouts for mobile phones, tablets, laptops and desktop screens.",
  },
  {
    q: "Will my website be SEO friendly?",
    a: "We consider semantic HTML, page structure, metadata, responsive layouts and technical SEO requirements during website development. Search rankings also depend on content quality, competition and ongoing SEO work.",
  },
  {
    q: "Do you provide Figma design files?",
    a: "Figma design files and source assets can be included based on the agreed project scope and deliverables.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We can review your existing website and improve its visual design, navigation, responsiveness and user experience. Existing URLs and important SEO elements should be preserved wherever possible.",
  },
  {
    q: "Do you design ecommerce websites?",
    a: "Yes. We design ecommerce websites with product catalogues, category pages, shopping experiences and checkout interfaces.",
  },
  {
    q: "Which areas in Hyderabad do you serve?",
    a: "We work with businesses across Hyderabad, including Hitech City, Madhapur, Gachibowli, Kondapur, Kukatpally, Banjara Hills, Jubilee Hills and Secunderabad.",
  },
];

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

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Design Services in Hyderabad",
  serviceType: "Website Design",
  url: pageUrl,
  provider: {
    "@type": "Organization",
    name: "KidiWebTech",
    url: "https://www.kidiwebtech.com/",
  },
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
  },
};

function Heading({ eyebrow, title, description, center = false }) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-8 text-slate-600">{description}</p>
      )}
    </div>
  );
}

export default function WebsiteDesignPage() {
  return (
    <main className="overflow-hidden bg-white pt-20 text-slate-900">
      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([faqSchema, serviceSchema]),
        }}
      />

      {/* HERO */}
      <section className="relative border-b border-blue-100 bg-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-100/60 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Website Design Services in Hyderabad
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.13] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
              Website Design Company in{" "}
              <span className="text-blue-600">Hyderabad</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Create a professional online presence with KidiWebTech. We design
              modern, responsive and SEO-friendly websites for businesses,
              startups and growing brands.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Free Consultation <span>→</span>
              </a>

              <a
                href="https://wa.me/919390627367"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white px-7 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-slate-600">
              <span>✓ Custom Design</span>
              <span>✓ Mobile Responsive</span>
              <span>✓ SEO-Friendly Structure</span>
            </div>
          </div>

          {/* WEBSITE BROWSER MOCKUP */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-10 rounded-full bg-blue-200/60 blur-[80px]" />

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-blue-900/10">
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <div className="ml-4 flex-1 rounded-lg bg-white px-4 py-2 text-center text-xs text-slate-400">
                  www.yourbusiness.com
                </div>
              </div>

              <img
                src={images.hero}
                alt="Professional website design and business website interface"
                className="h-[290px] w-full object-cover sm:h-[370px]"
                fetchPriority="high"
              />

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-9 sm:left-9 sm:right-9">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  KidiWebTech
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-slate-950">
                  Design That Builds Your Brand.
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Strategy. Creativity. Development.
                </p>
              </div>
            </div>

            <div className="absolute -left-3 top-10 rounded-xl border border-blue-100 bg-white p-4 shadow-xl sm:-left-7">
              <span className="text-2xl">🎨</span>
              <p className="mt-1 text-xs font-bold text-slate-800">
                UI / UX Design
              </p>
            </div>

            <div className="absolute -right-2 bottom-20 rounded-xl border border-blue-100 bg-white p-4 shadow-xl sm:-right-6">
              <span className="text-2xl">📱</span>
              <p className="mt-1 text-xs font-bold text-slate-800">
                Responsive Design
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <img
              src={images.workspace}
              alt="Website designers and developers working on a modern website"
              loading="lazy"
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
          </div>

          <div>
            <Heading
              eyebrow="About Our Services"
              title="Professional Website Design Services in Hyderabad"
            />

            <p className="-mt-5 leading-8 text-slate-600">
              Looking for a reliable website design company in Hyderabad?
              KidiWebTech creates professional website experiences that help
              businesses communicate their services, establish credibility and
              connect with potential customers.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              From business websites and corporate portals to ecommerce stores
              and landing pages, we design digital experiences based on your
              brand identity, audience and business objectives.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700 transition hover:gap-4"
            >
              Discuss Your Website Project →
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Heading
            eyebrow="What We Design"
            title="Our Website Design Services in Hyderabad"
            description="Explore our website design solutions for businesses, corporate brands, ecommerce stores and digital products."
            center
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/10"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={`${service.title} by KidiWebTech in Hyderabad`}
                    loading="lazy"
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-2 text-xs font-extrabold text-blue-700 shadow">
                    0{index + 1}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-slate-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                  <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-bold text-blue-600">
                    {service.tags}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Heading
          eyebrow="Industry Solutions"
          title="Website Design for Different Business Industries"
          description="We create website experiences suited to different industries, audiences and business requirements."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src={item.image}
                alt={`${item.title} website design`}
                loading="lazy"
                className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-blue-50/70 py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <Heading
              eyebrow="Why KidiWebTech"
              title="Your Website Design Partner in Hyderabad"
              description="We combine creative design, business understanding and modern web technologies to create meaningful digital experiences."
            />

            <div className="space-y-5">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    ✓
                  </span>
                  <p className="font-semibold text-slate-800">{benefit}</p>
                </div>
              ))}
            </div>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700"
            >
              Start Your Website Project →
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-3 shadow-xl">
            <img
              src={images.team}
              alt="Creative website design and development team"
              loading="lazy"
              className="h-[300px] w-full rounded-2xl object-cover sm:h-[430px]"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-slate-950">
                Creative Design Meets Technology
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                From initial concepts to responsive website development, we
                focus on quality and usability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Heading
          eyebrow="Our Technology Stack"
          title="Modern Technologies for Website Design & Development"
          description="We use suitable design and development technologies to create maintainable, responsive and functional websites."
          center
        />

        <div className="flex flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-xl border border-blue-100 bg-white px-5 py-4 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Heading
            eyebrow="How We Work"
            title="Our Website Design Process"
            description="A structured workflow to turn your business requirements into a professional website."
            center
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-lg"
              >
                <span className="text-5xl font-extrabold text-blue-100">
                  {item.step}
                </span>
                <h3 className="mt-6 text-lg font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL SEO */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="rounded-3xl border border-blue-100 bg-white p-8 sm:p-12">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Local Service Coverage
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-slate-950 sm:text-4xl">
            Website Design Services Across Hyderabad
          </h2>

          <p className="mt-5 max-w-4xl leading-8 text-slate-600">
            KidiWebTech works with startups, entrepreneurs and businesses
            looking for professional website design services across Hyderabad,
            including major business and technology locations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {locations.map((location) => (
              <span
                key={location}
                className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-700"
              >
                {location}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Heading
            eyebrow="Frequently Asked Questions"
            title="Website Design FAQs"
            description="Answers to common questions about website design, pricing, responsive layouts and development."
            center
          />

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition open:border-blue-300 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                  <h3 className="text-base leading-7">{faq.q}</h3>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-8 text-slate-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <h2 className="text-2xl font-extrabold text-slate-950">
          Explore More KidiWebTech Services
        </h2>

        <p className="mt-3 text-slate-600">
          Explore our other website and digital development solutions.
        </p>

        <div className="mt-7 flex flex-wrap gap-6">
          <a
            href="/mobile-app-development-company-hyderabad"
            className="font-semibold text-blue-700 hover:underline"
          >
            Mobile App Development →
          </a>

          <a
            href="/digital-marketing-company-hyderabad"
            className="font-semibold text-blue-700 hover:underline"
          >
            Digital Marketing →
          </a>

          <a
            href="/contact"
            className="font-semibold text-blue-700 hover:underline"
          >
            Contact Us →
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-blue-700 py-20 text-white lg:py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-200">
            Let's Create Your Website
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
            Ready to Build a Professional Website for Your Business?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Share your website requirements with KidiWebTech. Let's create a
            modern digital experience for your brand.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="rounded-xl bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Get a Free Consultation
            </a>

            <a
              href="https://wa.me/919390627367"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/50 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
