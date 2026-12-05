
export const metadata = {
  title: "React JS Development Company in Hyderabad | KidiWebTech",
  description:
    "KidiWebTech provides custom React JS development services in Hyderabad. We build responsive web applications, dashboards, SPAs, and scalable React solutions for businesses.",
  alternates: {
    canonical:
      "https://www.kidiwebtech.com/reactjs-development-company-hyderabad",
  },
  openGraph: {
    title: "React JS Development Company in Hyderabad | KidiWebTech",
    description:
      "Custom React JS development services in Hyderabad for startups and businesses. Build fast, responsive, and scalable web applications with KidiWebTech.",
    url: "https://www.kidiwebtech.com/reactjs-development-company-hyderabad",
    siteName: "KidiWebTech",
    locale: "en_IN",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    icon: "⚛️",
    title: "Custom React JS Development",
    desc: "Build custom web applications with reusable components, modern architecture, and interactive user interfaces designed around your business requirements.",
  },
  {
    number: "02",
    icon: "🚀",
    title: "React JS Single Page Applications",
    desc: "Develop fast Single Page Applications with smooth navigation, dynamic content, and responsive experiences across desktop, tablet, and mobile.",
  },
  {
    number: "03",
    icon: "📊",
    title: "React JS Dashboard Development",
    desc: "Create interactive dashboards and admin panels with data visualization, tables, API integration, and role-based access features.",
  },
  {
    number: "04",
    icon: "🧩",
    title: "React UI Development",
    desc: "Develop reusable UI components and consistent design systems to improve usability, maintainability, and frontend development efficiency.",
  },
  {
    number: "05",
    icon: "⚡",
    title: "React Performance Optimization",
    desc: "Improve application performance through code splitting, lazy loading, component optimization, and efficient data fetching.",
  },
  {
    number: "06",
    icon: "🔄",
    title: "React Migration & Upgrade",
    desc: "Modernize existing frontend applications by migrating to React or upgrading older React projects with current development practices.",
  },
];

const technologies = [
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Material UI",
  "Redux Toolkit",
  "React Query",
  "Node.js",
  "REST APIs",
  "MongoDB",
  "Git & GitHub",
];

const benefits = [
  {
    title: "Reusable Component Architecture",
    desc: "We organize applications into reusable components, helping maintain consistent interfaces and making future development easier.",
  },
  {
    title: "Modern State Management",
    desc: "We use React Context, Redux Toolkit, or other suitable state management solutions based on application requirements.",
  },
  {
    title: "API & Backend Integration",
    desc: "Connect React applications with REST APIs, GraphQL, and backend technologies such as Node.js, Python, PHP, and Java.",
  },
  {
    title: "Responsive User Experiences",
    desc: "We create interfaces that adapt to different screen sizes and provide a consistent experience across devices.",
  },
  {
    title: "Performance-Focused Development",
    desc: "We follow efficient coding practices to improve loading speed, rendering, and overall application performance.",
  },
  {
    title: "Maintainable Code",
    desc: "Our development approach focuses on clean code, organized project structures, and easier long-term maintenance.",
  },
];

const process = [
  {
    step: "01",
    title: "Requirement Analysis",
    desc: "We understand your business goals, application requirements, target users, and technical expectations.",
  },
  {
    step: "02",
    title: "UI/UX Design",
    desc: "We prepare wireframes and interface designs to establish the application's layout and user experience.",
  },
  {
    step: "03",
    title: "React Development",
    desc: "We develop responsive components, implement application logic, integrate APIs, and build the required features.",
  },
  {
    step: "04",
    title: "Testing & Deployment",
    desc: "We test application functionality, responsiveness, and performance before deploying the application.",
  },
];

const faqs = [
  {
    q: "How much does React JS development cost in Hyderabad?",
    a: "The cost depends on the application features, design requirements, integrations, and project complexity. A basic React interface may start from ₹15,000, while larger applications and dashboards can cost ₹2,00,000 or more. Contact us for a project-specific estimate.",
  },
  {
    q: "How long does it take to develop a React JS application?",
    a: "A basic React website or application may take around 2–4 weeks. Complex dashboards, business applications, and projects with multiple integrations may take 6–12 weeks or longer depending on the scope.",
  },
  {
    q: "What is the difference between React JS and Next.js?",
    a: "React is a JavaScript library used to build user interfaces. Next.js is a React framework that adds features such as file-based routing, server rendering, and static generation. The right choice depends on your application's functionality and SEO requirements.",
  },
  {
    q: "Can you integrate React JS with an existing backend?",
    a: "Yes. React applications can connect with existing backend systems through REST APIs or GraphQL. Integration can include Node.js, Python, PHP, Java, and other backend technologies.",
  },
  {
    q: "Do you develop React JS dashboards and admin panels?",
    a: "Yes. We can develop custom dashboards and admin panels with charts, tables, API integration, user management, and role-based access according to your business requirements.",
  },
  {
    q: "Do you provide React JS development services across Hyderabad?",
    a: "KidiWebTech serves businesses across Hyderabad, including Hitech City, Madhapur, Gachibowli, Kondapur, Kukatpally, Banjara Hills, and other areas.",
  },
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
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "React JS Development Services in Hyderabad",
  serviceType: "React JS Development",
  provider: {
    "@type": "Organization",
    name: "KidiWebTech",
    url: "https://www.kidiwebtech.com",
  },
  areaServed: {
    "@type": "City",
    name: "Hyderabad",
  },
  url: "https://www.kidiwebtech.com/reactjs-development-company-hyderabad",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function ReactJsDevelopmentPage() {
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
              React JS Development Services
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
              React JS Development Company in{" "}
              <span className="text-blue-600">Hyderabad</span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-8 text-slate-600">
              Build modern, responsive, and scalable web applications with
              KidiWebTech. We develop custom React JS solutions that help
              businesses create better digital experiences.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="rounded-full bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Get Free Consultation
              </a>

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
              <span>✓ Responsive Development</span>
              <span>✓ Custom Solutions</span>
              <span>✓ API Integration</span>
            </div>
          </div>

          {/* React Dashboard Visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-100/70 blur-2xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-900/10">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="ml-3 text-xs font-semibold text-slate-500">
                    React Dashboard
                  </span>
                </div>
                <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Live UI
                </span>
              </div>

              <div className="grid grid-cols-4 gap-3 py-5">
                <div className="col-span-1 rounded-xl bg-slate-900 p-3 text-white">
                  <div className="mb-7 text-lg font-bold">R.</div>
                  <div className="space-y-4 text-xs text-slate-300">
                    <div className="rounded-lg bg-blue-600 p-2 text-white">Overview</div>
                    <div>Projects</div>
                    <div>Analytics</div>
                    <div>Settings</div>
                  </div>
                </div>

                <div className="col-span-3 space-y-4">
                  <div>
                    <p className="text-xs text-slate-500">Welcome back</p>
                    <h3 className="text-xl font-bold text-slate-900">
                      Dashboard Overview
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-blue-50 p-4">
                      <p className="text-xs text-slate-500">Performance</p>
                      <p className="mt-2 text-2xl font-bold text-blue-700">98%</p>
                      <div className="mt-3 h-1.5 rounded-full bg-blue-100">
                        <div className="h-1.5 w-[98%] rounded-full bg-blue-600" />
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">Components</p>
                      <p className="mt-2 text-2xl font-bold text-slate-900">120</p>
                      <p className="mt-2 text-xs text-green-600">Reusable UI</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-100 p-4">
                    <p className="mb-4 text-sm font-semibold text-slate-700">
                      Application Activity
                    </p>
                    <div className="flex h-28 items-end gap-2">
                      {[45, 70, 55, 90, 65, 80, 100, 72, 88, 60, 95, 78].map(
                        (height, index) => (
                          <div
                            key={index}
                            style={{ height: `${height}%` }}
                            className="flex-1 rounded-t-md bg-blue-500"
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3 text-center text-xs font-medium text-slate-500">
                Modern • Responsive • Component-Based
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-blue-100 bg-white p-4 shadow-xl sm:block">
              <div className="text-xs text-slate-500">Frontend Technology</div>
              <div className="mt-1 font-bold text-blue-700">React.js + TypeScript</div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              About Our Services
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-slate-950 md:text-4xl">
              Professional React JS Development Services in Hyderabad
            </h2>
            <p className="mb-5 leading-8 text-slate-600">
              Looking for a React JS development company in Hyderabad? KidiWebTech
              helps businesses build interactive web applications, dynamic
              dashboards, business portals, and custom frontend solutions.
            </p>
            <p className="leading-8 text-slate-600">
              Our development approach focuses on responsive design, reusable
              components, efficient application architecture, and integration
              with the backend systems your business already uses.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              ["01", "Custom Applications"],
              ["02", "Responsive Interfaces"],
              ["03", "API Integrations"],
              ["04", "Scalable Architecture"],
            ].map(([number, title]) => (
              <div
                key={number}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50"
              >
                <span className="mb-5 block text-3xl font-extrabold text-blue-200">
                  {number}
                </span>
                <h3 className="font-bold text-slate-800">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              What We Build
            </p>
            <h2 className="mb-4 text-3xl font-bold text-slate-950 md:text-4xl">
              Our React JS Development Services
            </h2>
            <p className="leading-7 text-slate-600">
              Flexible React development solutions designed for startups,
              growing businesses, and established organizations.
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
                <p className="text-sm leading-7 text-slate-600">
                  {service.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            Why KidiWebTech
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-950 md:text-4xl">
            Why Choose KidiWebTech for React JS Development?
          </h2>
          <p className="leading-7 text-slate-600">
            We focus on building practical, maintainable, and user-friendly
            applications that support your business requirements.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div key={benefit.title} className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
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

      {/* TECHNOLOGY STACK */}
      <section className="bg-slate-950 py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-400">
              Our Technology Stack
            </p>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Technologies We Use for React Development
            </h2>
            <p className="leading-7 text-slate-400">
              We select technologies according to your project requirements,
              application complexity, and long-term maintenance needs.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((technology) => (
              <div
                key={technology}
                className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                {technology}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="bg-blue-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              How We Work
            </p>
            <h2 className="mb-4 text-3xl font-bold text-slate-950 md:text-4xl">
              Our React JS Development Process
            </h2>
            <p className="leading-7 text-slate-600">
              A clear development process from initial planning to final
              deployment.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-blue-100 bg-white p-7"
              >
                <div className="mb-5 text-5xl font-extrabold text-blue-100">
                  {item.step}
                </div>
                <h3 className="mb-3 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HYDERABAD LOCAL SEO */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              Local Development Services
            </p>
            <h2 className="mb-5 text-3xl font-bold text-slate-950 md:text-4xl">
              React JS Development Services Across Hyderabad
            </h2>
            <p className="leading-8 text-slate-600">
              KidiWebTech provides React JS development services for businesses
              across Hyderabad. Whether you are building a startup product,
              business dashboard, customer portal, or custom web application,
              we can help plan and develop a solution around your requirements.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-blue-50 p-8">
            <h3 className="mb-6 text-xl font-bold text-slate-900">
              Areas We Serve
            </h3>
            <div className="flex flex-wrap gap-3">
              {locations.map((location) => (
                <span
                  key={location}
                  className="rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700"
                >
                  {location}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              FAQs
            </p>
            <h2 className="text-3xl font-bold text-slate-950 md:text-4xl">
              Frequently Asked Questions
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
        </div>
      </section>

      {/* SEO CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-4xl">
          <h2 className="mb-6 text-3xl font-bold text-slate-950">
            Build Modern Web Applications with KidiWebTech
          </h2>

          <div className="space-y-5 leading-8 text-slate-600">
            <p>
              KidiWebTech provides React JS development services in Hyderabad
              for businesses looking to build modern web applications. Our
              solutions include custom frontend development, interactive
              dashboards, single page applications, admin panels, and API-driven
              business platforms.
            </p>

            <p>
              We use modern frontend technologies such as React.js, JavaScript,
              TypeScript, Next.js, Tailwind CSS, and Redux Toolkit based on the
              requirements of each project. Our focus is on creating responsive
              interfaces, reusable components, and maintainable application
              architecture.
            </p>

            <p>
              Whether you need a new React application or improvements to an
              existing frontend, KidiWebTech can help you plan the development
              process and choose an appropriate technical approach. Contact us
              to discuss your React JS development project in Hyderabad.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/website-design-company-hyderabad"
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              Website Design Services →
            </a>
            <a
              href="/mobile-app-development-company-hyderabad"
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              Mobile App Development →
            </a>
            <a
              href="/contact"
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              Contact KidiWebTech →
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-blue-600 py-20 text-white md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-100">
            Let's Build Something Great
          </p>

          <h2 className="mb-6 text-3xl font-extrabold md:text-5xl">
            Ready to Build Your React JS Application?
          </h2>

          <p className="mx-auto mb-10 max-w-2xl leading-8 text-blue-100">
            Have an idea for a web application or need a custom React JS
            development solution? Talk to KidiWebTech about your project.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Get a Free Quote
            </a>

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
