import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    icon: "🔍",
    title: "SEO Audit & Competitor Analysis",
    desc: "Understand your website's current search performance, technical issues, content gaps, and competitor opportunities with a structured SEO audit.",
  },
  {
    number: "02",
    icon: "📝",
    title: "On-Page SEO",
    desc: "Improve page titles, meta descriptions, headings, content relevance, image alt text, internal links, and page structure.",
  },
  {
    number: "03",
    icon: "⚙️",
    title: "Technical SEO",
    desc: "Address crawlability, indexation, redirects, broken links, XML sitemaps, robots.txt, mobile usability, and Core Web Vitals.",
  },
  {
    number: "04",
    icon: "📍",
    title: "Local SEO",
    desc: "Improve local search visibility through Google Business Profile optimisation, accurate business details, reviews, and relevant local pages.",
  },
  {
    number: "05",
    icon: "🎯",
    title: "Keyword Research & Content",
    desc: "Identify relevant search terms and build useful service pages, blog content, FAQs, and topic clusters around customer search intent.",
  },
  {
    number: "06",
    icon: "🔗",
    title: "Off-Page SEO",
    desc: "Strengthen your website's authority through relevant outreach, digital PR, content partnerships, and quality-focused link acquisition.",
  },
];

const process = [
  {
    step: "01",
    title: "Business Discovery",
    desc: "Understand your services, target audience, locations, business goals, and competitors.",
  },
  {
    step: "02",
    title: "SEO Audit",
    desc: "Review technical health, website content, indexation, keywords, and current organic performance.",
  },
  {
    step: "03",
    title: "Strategy & Planning",
    desc: "Prioritise keywords, map them to relevant pages, and prepare an actionable SEO roadmap.",
  },
  {
    step: "04",
    title: "Optimisation",
    desc: "Implement technical fixes, on-page improvements, content updates, and local SEO activities.",
  },
  {
    step: "05",
    title: "Content & Authority",
    desc: "Publish helpful content and work on relevant, quality-focused off-page opportunities.",
  },
  {
    step: "06",
    title: "Measure & Improve",
    desc: "Review Search Console, analytics, leads, and technical progress to refine the strategy.",
  },
];

const benefits = [
  {
    title: "Strategy Based on Your Business",
    desc: "SEO priorities are selected around your services, customers, competition, and business objectives rather than a generic checklist.",
  },
  {
    title: "Clear and Ethical Practices",
    desc: "We focus on useful content, sound technical practices, and quality-focused optimisation instead of keyword stuffing or link spam.",
  },
  {
    title: "Technical and Content Focus",
    desc: "SEO includes both website health and useful information. We consider the technical foundation as well as the experience visitors receive.",
  },
  {
    title: "Local Search Understanding",
    desc: "We plan location-focused optimisation for businesses that want to reach customers in Hyderabad and nearby service areas.",
  },
  {
    title: "Transparent Reporting",
    desc: "Track important indicators such as organic clicks, impressions, keyword visibility, enquiries, and completed optimisation work.",
  },
  {
    title: "Continuous Improvement",
    desc: "Search performance changes over time. We review results and adjust priorities as your website and market evolve.",
  },
];

const industries = [
  "IT Services & Software",
  "Real Estate",
  "Healthcare & Clinics",
  "E-commerce & Retail",
  "Education & Training",
  "Restaurants & Hospitality",
  "Legal Services",
  "Interior Design & Construction",
  "Manufacturing",
  "Professional Services",
  "Travel & Tourism",
  "Financial Services",
];

const locations = [
  "Hitech City",
  "Madhapur",
  "Gachibowli",
  "Kondapur",
  "Banjara Hills",
  "Jubilee Hills",
  "Kukatpally",
  "Miyapur",
  "KPHB",
  "Ameerpet",
  "Secunderabad",
  "Manikonda",
  "LB Nagar",
  "Dilsukhnagar",
  "Somajiguda",
  "Uppal",
];

const faqs = [
  {
    q: "How long does SEO take to show results?",
    a: "SEO is a gradual process. Some technical and on-page improvements can be implemented relatively quickly, but meaningful changes in organic visibility often take several months. The timeline depends on your website's current condition, competition, content quality, and the work required. No agency can guarantee a specific ranking or timeline.",
  },
  {
    q: "How much do SEO services cost in Hyderabad?",
    a: "SEO pricing depends on your website size, target locations, competition, and the scope of work. A local business website may need a different plan from a large e-commerce website. Contact KidiWebTech with your website and goals for a suitable proposal.",
  },
  {
    q: "Is SEO useful for small businesses?",
    a: "Yes. SEO can help small businesses become easier to discover when potential customers search for relevant products or services. Local SEO can be especially useful for businesses serving customers in specific areas of Hyderabad.",
  },
  {
    q: "What is the difference between SEO and Local SEO?",
    a: "SEO improves a website's visibility in organic search results for relevant searches. Local SEO focuses on searches with geographic intent and includes Google Business Profile optimisation, local business information, reviews, and location relevance.",
  },
  {
    q: "Do you provide Google Business Profile optimisation?",
    a: "We can help review and optimise your Google Business Profile, including business information, categories, services, photos, and profile content. Your business must meet Google's eligibility and guidelines.",
  },
  {
    q: "Can you work with an existing website?",
    a: "Yes. We can review an existing website and recommend improvements to its technical setup, page content, internal linking, mobile experience, and search visibility. Implementation depends on your website platform and access.",
  },
  {
    q: "Can you guarantee first-page Google rankings?",
    a: "No. Google rankings depend on many factors outside an agency's control, including competition and search algorithm changes. We focus on following sound SEO practices, improving website quality, and measuring progress transparently.",
  },
  {
    q: "Do you offer SEO services outside Hyderabad?",
    a: "Yes. Although this page focuses on Hyderabad, SEO work can be planned for businesses serving other cities, states, or broader markets. The target locations and strategy will depend on your business.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Services in Hyderabad",
  serviceType: "Search Engine Optimization",
  provider: {
    "@type": "Organization",
    name: "KidiWebTech",
    url: "https://www.kidiwebtech.com",
  },
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
  },
  url: "https://www.kidiwebtech.com/seo-services-hyderabad",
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

export default function SEOServicesHyderabadPage() {
  return (
    <main className="overflow-hidden bg-white pt-20 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceSchema, faqSchema]),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-50">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-sky-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Search Engine Optimisation
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
              SEO Services in <span className="text-blue-600">Hyderabad</span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-8 text-slate-600">
              Improve your website's search visibility with practical SEO
              strategies from KidiWebTech. We help businesses work towards
              stronger organic visibility, relevant website traffic, and more
              meaningful enquiries.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Request SEO Consultation
              </Link>
              <a
                href="https://wa.me/919390627367"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                WhatsApp Us →
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
              <span>✓ Technical SEO</span>
              <span>✓ On-Page SEO</span>
              <span>✓ Local SEO</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-100/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-900/10">
              <Image
                src="/SEO/kidiwebtechimage6.jpg"
                alt="SEO services and website search performance analysis by KidiWebTech"
                width={600}
                height={400}
                priority
                className="h-auto w-full rounded-2xl object-cover"
              />
              <div className="grid grid-cols-3 gap-3 p-3">
                {[
                  ["SEO", "Optimisation"],
                  ["Local", "Visibility"],
                  ["Content", "Strategy"],
                ].map(([heading, subheading]) => (
                  <div
                    key={heading}
                    className="rounded-xl bg-slate-50 p-3 text-center"
                  >
                    <p className="font-bold text-blue-700">{heading}</p>
                    <p className="mt-1 text-xs text-slate-500">{subheading}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-blue-100 bg-white p-4 shadow-xl sm:block">
              <p className="text-xs text-slate-500">SEO approach</p>
              <p className="mt-1 font-bold text-blue-700">
                Analyse • Optimise • Improve
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              About Our SEO Services
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-slate-950 md:text-4xl">
              SEO Agency Helping Hyderabad Businesses Improve Online Visibility
            </h2>
            <p className="mb-5 leading-8 text-slate-600">
              KidiWebTech provides SEO services for businesses that want to
              improve how their websites appear in search engines. We review
              your website, understand your audience, and identify optimisation
              opportunities relevant to your products and services.
            </p>
            <p className="leading-8 text-slate-600">
              From technical SEO and on-page improvements to content planning
              and local search optimisation, our approach connects website
              improvements with your business goals. The strategy is planned
              around your market, competition, website condition, and target
              customers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              ["01", "Technical Website Health"],
              ["02", "Relevant Keyword Strategy"],
              ["03", "Helpful Website Content"],
              ["04", "Local Search Visibility"],
            ].map(([number, label]) => (
              <div
                key={number}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50"
              >
                <span className="mb-5 block text-3xl font-extrabold text-blue-200">
                  {number}
                </span>
                <h3 className="font-bold text-slate-800">{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SEO */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              The Value of SEO
            </p>
            <h2 className="mb-6 text-3xl font-bold text-slate-950 md:text-4xl">
              Why SEO Matters for Your Business
            </h2>
            <p className="mb-5 leading-8 text-slate-600">
              People use search engines to research products, compare
              businesses, and find services. A website that is easy to discover
              and provides useful information has a better opportunity to reach
              relevant potential customers.
            </p>
            <p className="leading-8 text-slate-600">
              Unlike paid campaigns, organic search visibility is not purchased
              per click. However, SEO requires ongoing work, useful content,
              technical maintenance, and time. A well-planned strategy can
              support long-term discovery and complement your other marketing
              channels.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm">
            <h3 className="mb-6 text-xl font-bold text-slate-950">
              Key areas of an SEO strategy
            </h3>
            <div className="space-y-5">
              {[
                [
                  "Discoverability",
                  "Help search engines understand your pages.",
                ],
                [
                  "Relevance",
                  "Match useful content to customer search intent.",
                ],
                ["Experience", "Make your website accessible and easy to use."],
                ["Measurement", "Review traffic, visibility, and enquiries."],
              ].map(([title, desc]) => (
                <div key={title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                    ✓
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            What We Do
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-950 md:text-4xl">
            Our SEO Services in Hyderabad
          </h2>
          <p className="leading-7 text-slate-600">
            A practical range of SEO services to improve your website's
            technical foundation, content relevance, and search visibility.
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
              <h3 className="mb-3 text-xl font-bold text-slate-900 transition group-hover:text-blue-600">
                {service.title}
              </h3>
              <p className="text-sm leading-7 text-slate-600">{service.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* LOCAL SEO */}
      <section className="bg-blue-50 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              Reach Nearby Customers
            </p>
            <h2 className="mb-6 text-3xl font-bold text-slate-950 md:text-4xl">
              Local SEO Services Across Hyderabad
            </h2>
            <p className="mb-5 leading-8 text-slate-600">
              Local SEO helps businesses improve their visibility for
              geographically relevant searches. It can be useful for clinics,
              restaurants, retail stores, service providers, real estate
              businesses, and other organisations that serve customers in
              particular locations.
            </p>
            <p className="leading-8 text-slate-600">
              Our local SEO work can include Google Business Profile
              optimisation, consistent business information, location-relevant
              website content, review guidance, and local search performance
              monitoring. Local results depend on relevance, distance,
              prominence, and other factors.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white p-8">
            <h3 className="mb-6 text-xl font-bold text-slate-950">
              Hyderabad Areas We Target
            </h3>
            <div className="flex flex-wrap gap-3">
              {locations.map((location) => (
                <span
                  key={location}
                  className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                >
                  {location}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            Who We Help
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-950 md:text-4xl">
            Industries We Can Support
          </h2>
          <p className="leading-7 text-slate-600">
            SEO priorities differ by audience, service, and competition. We plan
            website optimisation around the needs of your industry.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <div
              key={industry}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:bg-blue-50"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-semibold text-slate-800">
                {industry}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-slate-950 py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-400">
              How We Work
            </p>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Our SEO Process
            </h2>
            <p className="leading-7 text-slate-400">
              A structured workflow that connects SEO activities with your
              business goals and measurable performance.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-700 bg-slate-900 p-7"
              >
                <div className="mb-5 text-5xl font-extrabold text-blue-400/40">
                  {item.step}
                </div>
                <h3 className="mb-3 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            Why KidiWebTech
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-950 md:text-4xl">
            Why Choose KidiWebTech for SEO?
          </h2>
          <p className="leading-7 text-slate-600">
            We focus on relevant improvements, transparent communication, and an
            SEO strategy that supports your business objectives.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div key={benefit.title} className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-7 text-slate-600">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPECTATIONS */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              Realistic Expectations
            </p>
            <h2 className="mb-4 text-3xl font-bold text-slate-950 md:text-4xl">
              Understanding the SEO Growth Journey
            </h2>
            <p className="leading-7 text-slate-600">
              SEO does not follow a guaranteed ranking schedule. The work and
              results vary depending on your website, market, and competition.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Audit & Foundation",
                time: "Initial stage",
                desc: "Review the website, establish performance baselines, identify technical issues, and prioritise important fixes.",
              },
              {
                title: "Optimisation & Content",
                time: "Ongoing work",
                desc: "Improve priority pages, publish useful content, strengthen internal links, and work on relevant local visibility.",
              },
              {
                title: "Measure & Refine",
                time: "Continuous",
                desc: "Monitor organic performance, leads, search queries, and technical health, then refine the next actions.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-7"
              >
                <span className="mb-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                  {item.time}
                </span>
                <h3 className="mb-3 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-slate-600">{item.desc}</p>
              </div>
            ))}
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
            Frequently Asked Questions About SEO
          </h2>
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

      {/* SEO CONTENT */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-4xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              SEO in Hyderabad
            </p>
            <h2 className="mb-6 text-3xl font-bold text-slate-950">
              Grow Your Online Presence with KidiWebTech
            </h2>
            <div className="space-y-5 leading-8 text-slate-600">
              <p>
                KidiWebTech offers SEO services in Hyderabad for businesses
                looking to improve their organic search presence. Our work can
                include technical SEO audits, on-page optimisation, keyword
                research, content planning, local SEO, and off-page activities.
                We begin by understanding your website and the customers you
                want to reach.
              </p>
              <p>
                For businesses targeting customers in Hyderabad, local search
                optimisation can help make business information and relevant
                website pages easier to discover. We consider location
                relevance, Google Business Profile information, website content,
                and the search terms customers use when looking for local
                services.
              </p>
              <p>
                Whether you operate in IT, real estate, healthcare, education,
                retail, or another industry, an effective SEO strategy should be
                based on your audience and competition. Contact KidiWebTech to
                discuss your website, target keywords, and SEO priorities.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/website-design-company-hyderabad"
                className="font-semibold text-blue-600 hover:text-blue-800"
              >
                Website Design Services →
              </Link>
              <Link
                href="/mobile-app-development-company-hyderabad"
                className="font-semibold text-blue-600 hover:text-blue-800"
              >
                Mobile App Development →
              </Link>
              <Link
                href="/reactjs-development-company-hyderabad"
                className="font-semibold text-blue-600 hover:text-blue-800"
              >
                React JS Development →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-blue-600 py-20 text-white md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-100">
            Let's Improve Your Search Visibility
          </p>
          <h2 className="mb-6 text-3xl font-extrabold md:text-5xl">
            Ready to Grow Your Business with SEO?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl leading-8 text-blue-100">
            Tell us about your website and business goals. Our team can discuss
            SEO opportunities and suggest practical next steps for your
            business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Request SEO Consultation
            </Link>
            <a
              href="https://wa.me/919390627367"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              WhatsApp Us →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
