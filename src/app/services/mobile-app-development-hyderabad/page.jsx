
import React from "react";

const pageUrl =
  "https://www.kidiwebtech.com/mobile-app-development-company-hyderabad";

export const metadata = {
  title: "Mobile App Development Company in Hyderabad | KidiWebTech",
  description:
    "KidiWebTech provides custom mobile app development in Hyderabad. Build Android, iOS, React Native and Flutter applications for your business.",
  keywords: [
    "Mobile App Development Company Hyderabad",
    "Mobile App Developers Hyderabad",
    "Android App Development Hyderabad",
    "iOS App Development Hyderabad",
    "React Native App Development Hyderabad",
    "Flutter App Development Hyderabad",
    "Custom Mobile App Development Hyderabad",
    "Mobile App UI UX Design Hyderabad",
    "Ecommerce App Development Hyderabad",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Mobile App Development Company in Hyderabad | KidiWebTech",
    description:
      "Custom Android, iOS and cross-platform mobile app development services in Hyderabad.",
    url: pageUrl,
    siteName: "KidiWebTech",
    locale: "en_IN",
    type: "website",
  },
};

const imageUrls = {
  hero: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000&auto=format&fit=crop&q=85",
  android: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&auto=format&fit=crop&q=80",
  ios: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=800&auto=format&fit=crop&q=80",
  react: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop&q=80",
  flutter: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=800&auto=format&fit=crop&q=80",
  uiux: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&auto=format&fit=crop&q=80",
  support: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
  ecommerce: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop&q=80",
  realestate: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=80",
  healthcare: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
  education: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80",
  team: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&auto=format&fit=crop&q=85",
  dashboard: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=85",
};

const services = [
  {
    title: "Android App Development",
    desc: "Feature-rich Android applications with intuitive interfaces, secure functionality and scalable architecture.",
    image: imageUrls.android,
    tags: "Kotlin · Java · Android",
  },
  {
    title: "iOS App Development",
    desc: "Modern iPhone and iPad applications designed for seamless user experiences and performance.",
    image: imageUrls.ios,
    tags: "Swift · iOS · Apple",
  },
  {
    title: "React Native Development",
    desc: "Cross-platform applications for Android and iOS with a shared codebase and efficient development.",
    image: imageUrls.react,
    tags: "React Native · JavaScript",
  },
  {
    title: "Flutter App Development",
    desc: "Beautiful cross-platform mobile applications with consistent design and smooth interactions.",
    image: imageUrls.flutter,
    tags: "Flutter · Dart",
  },
  {
    title: "Mobile App UI/UX Design",
    desc: "User-focused app interfaces, wireframes and prototypes designed to improve usability.",
    image: imageUrls.uiux,
    tags: "UI Design · UX · Prototypes",
  },
  {
    title: "App Maintenance & Support",
    desc: "Application updates, bug fixes, performance improvements and ongoing technical support.",
    image: imageUrls.support,
    tags: "Maintenance · Updates",
  },
];

const industries = [
  {
    title: "E-commerce Applications",
    desc: "Shopping apps with product catalogues, carts, payment integration and order management.",
    image: imageUrls.ecommerce,
  },
  {
    title: "Real Estate Applications",
    desc: "Property listing apps with search filters, property enquiries and lead management.",
    image: imageUrls.realestate,
  },
  {
    title: "Healthcare Applications",
    desc: "Appointment booking, patient management and healthcare service applications.",
    image: imageUrls.healthcare,
  },
  {
    title: "Education Applications",
    desc: "Learning platforms with course management, student accounts and digital resources.",
    image: imageUrls.education,
  },
];

const technologies = [
  "React Native",
  "Flutter",
  "Java",
  "Kotlin",
  "Swift",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Supabase",
  "Firebase",
  "REST APIs",
];

const process = [
  {
    no: "01",
    title: "Discovery & Planning",
    desc: "We understand your app idea, business goals, users and functional requirements.",
  },
  {
    no: "02",
    title: "UI/UX Design",
    desc: "We prepare wireframes, visual designs and prototypes for your approval.",
  },
  {
    no: "03",
    title: "App Development",
    desc: "We develop your mobile application with frontend, backend and database integration.",
  },
  {
    no: "04",
    title: "Testing & Launch",
    desc: "We test the application and assist with deployment and app store submission.",
  },
];

const benefits = [
  "End-to-end mobile application development",
  "Android and iOS development solutions",
  "Modern and user-friendly UI/UX design",
  "Custom backend and API integrations",
  "Scalable application architecture",
  "Ongoing maintenance and technical support",
];

const locations = [
  "Madhapur",
  "Hitech City",
  "Gachibowli",
  "Kondapur",
  "Banjara Hills",
  "Jubilee Hills",
  "Kukatpally",
  "Miyapur",
  "Secunderabad",
  "Ameerpet",
  "Manikonda",
  "KPHB",
];

const faqs = [
  {
    q: "How much does mobile app development cost in Hyderabad?",
    a: "The cost depends on features, platform, UI/UX design, backend requirements and integrations. A basic MVP may start around ₹30,000, while advanced applications require a larger budget. Contact us for a project-specific quotation.",
  },
  {
    q: "How long does it take to develop a mobile app?",
    a: "A basic MVP may take around 6–10 weeks. More complex applications with advanced features and integrations may require additional development time.",
  },
  {
    q: "Do you develop Android and iOS applications?",
    a: "Yes. We develop Android and iOS applications using suitable native and cross-platform technologies, including React Native and Flutter.",
  },
  {
    q: "Can you build an app with an admin panel?",
    a: "Yes. We can develop mobile applications with backend APIs, database integration, user management and custom admin dashboards.",
  },
  {
    q: "Do you provide app UI/UX design?",
    a: "Yes. Our services include app planning, wireframes, prototypes and modern mobile application UI/UX design.",
  },
  {
    q: "Do you help publish applications on Play Store and App Store?",
    a: "Yes. We assist with application preparation, store listing requirements, testing and deployment.",
  },
  {
    q: "Which areas in Hyderabad do you serve?",
    a: "We work with businesses across Hyderabad, including Madhapur, Hitech City, Gachibowli, Kondapur, Kukatpally, Miyapur, Banjara Hills and Secunderabad.",
  },
  {
    q: "Can you upgrade an existing mobile application?",
    a: "Yes. We provide app improvements, feature development, bug fixes, API integrations and maintenance for existing applications.",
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
  name: "Mobile App Development Services in Hyderabad",
  serviceType: "Mobile Application Development",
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

function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-8 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default function MobileAppDevelopmentPage() {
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
              Mobile App Development in Hyderabad
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.13] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
              Mobile App Development Company in{" "}
              <span className="text-blue-600">Hyderabad</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Turn your business idea into a powerful mobile application.
              KidiWebTech builds custom Android, iOS, React Native and
              Flutter applications that help businesses create better
              digital experiences.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Free Consultation <Arrow />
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
              <span>✓ Android & iOS</span>
              <span>✓ Custom Solutions</span>
              <span>✓ Backend Integration</span>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-10 rounded-full bg-blue-200/60 blur-[80px]" />

            <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-blue-50 p-3 shadow-2xl shadow-blue-900/10 sm:p-5">
              <img
                src={imageUrls.hero}
                alt="Mobile application development and smartphone technology"
                className="h-[300px] w-full rounded-[1.5rem] object-cover sm:h-[400px]"
                fetchPriority="high"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-10 sm:left-10 sm:right-10">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  KidiWebTech
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-slate-950">
                  Build Your Next Big App.
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Design. Develop. Launch. Grow.
                </p>
              </div>
            </div>

            <div className="absolute -left-3 top-10 rounded-xl border border-blue-100 bg-white p-4 shadow-xl sm:-left-7">
              <span className="text-2xl">📱</span>
              <p className="mt-1 text-xs font-bold text-slate-800">
                Android & iOS
              </p>
            </div>

            <div className="absolute -right-2 top-1/2 rounded-xl border border-blue-100 bg-white p-4 shadow-xl sm:-right-6">
              <span className="text-2xl">⚛️</span>
              <p className="mt-1 text-xs font-bold text-slate-800">
                Cross Platform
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
              src={imageUrls.team}
              alt="Software development team collaborating on mobile application projects"
              loading="lazy"
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="About Our Company"
              title="Build Smarter Mobile Applications for Your Business"
            />

            <p className="-mt-5 leading-8 text-slate-600">
              Looking for a reliable mobile app development company in
              Hyderabad? KidiWebTech helps startups, entrepreneurs and
              established businesses transform ideas into functional
              mobile applications.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              From business applications and e-commerce platforms to
              booking systems and custom digital solutions, we focus
              on usability, functionality and scalable development.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700 hover:gap-4"
            >
              Discuss Your Project <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <SectionHeading
            eyebrow="Our Expertise"
            title="Mobile App Development Services in Hyderabad"
            description="From native Android and iOS apps to cross-platform applications, we provide development solutions based on your business requirements."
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
                    alt={`${service.title} services by KidiWebTech in Hyderabad`}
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
                    {service.desc}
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
        <SectionHeading
          eyebrow="Industry Solutions"
          title="Custom Mobile Apps for Different Industries"
          description="We create business-focused mobile application solutions for different industries and customer needs."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src={item.image}
                alt={`${item.title} mobile app solution`}
                loading="lazy"
                className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.desc}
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
            <SectionHeading
              eyebrow="Why Choose KidiWebTech"
              title="Your Mobile App Development Partner in Hyderabad"
              description="We combine business understanding, modern technology and user-focused development to create practical mobile application solutions."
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
          </div>

          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-3 shadow-xl">
            <img
              src={imageUrls.dashboard}
              alt="Mobile application business analytics dashboard and digital development"
              loading="lazy"
              className="h-[300px] w-full rounded-2xl object-cover sm:h-[430px]"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-slate-950">
                Technology That Supports Business Growth
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Thoughtful design, reliable development and scalable
                solutions for your digital products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Technology Stack"
          title="Technologies We Use for Mobile App Development"
          description="We choose technologies according to your project requirements, application functionality and long-term goals."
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

          <SectionHeading
            eyebrow="Our Workflow"
            title="Our Mobile App Development Process"
            description="A structured approach that takes your application from initial planning to launch."
            center
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <article
                key={item.no}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-lg"
              >
                <span className="text-5xl font-extrabold text-blue-100">
                  {item.no}
                </span>
                <h3 className="mt-6 text-lg font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.desc}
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
            Mobile App Development Across Hyderabad
          </h2>

          <p className="mt-5 max-w-4xl leading-8 text-slate-600">
            KidiWebTech provides mobile application development
            solutions for businesses and startups across Hyderabad.
            We work with clients from major business and technology
            locations throughout the city.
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

          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Mobile App Development FAQs"
            description="Answers to common questions about mobile application development, costs, technologies and services."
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
          Explore our other website and digital development services.
        </p>

        <div className="mt-7 flex flex-wrap gap-6">
          <a
            href="/website-development-company-hyderabad"
            className="font-semibold text-blue-700 hover:underline"
          >
            Website Development <Arrow />
          </a>

          <a
            href="/digital-marketing-company-hyderabad"
            className="font-semibold text-blue-700 hover:underline"
          >
            Digital Marketing <Arrow />
          </a>

          <a
            href="/contact"
            className="font-semibold text-blue-700 hover:underline"
          >
            Contact Us <Arrow />
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-blue-700 py-20 text-white lg:py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-200">
            Let's Build Something Great
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
            Ready to Build Your Mobile Application?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Share your app idea with KidiWebTech. Let's discuss your
            requirements and create a mobile solution for your business.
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
