import Link from "next/link";

const serviceGroups = [
  {
    title: "Website Development",
    links: [
      [
        "Website Development Company in Hyderabad",
        "/website-development-services",
      ],
      [
        "Website Design Company in Hyderabad",
        "/services/website-design-company-hyderabad",
      ],
      ["Custom Web Development Services", "/custom-web-development-services"],
      ["Ecommerce Website Development", "/ecommerce-development-services"],
      ["Landing Page Development", "/landing-page-development-services"],
      ["Website Maintenance Services", "/website-maintenance-services"],
      [
        "WordPress Development in Hyderabad",
        "/services/wordpress-development-company-hyderabad",
      ],
      [
        "React JS Development in Hyderabad",
        "/services/react-js-development-services-hyderabad",
      ],
      [
        "Next.js Development in Hyderabad",
        "/services/nextjs-development-services-hyderabad",
      ],
      [
        "Mobile App Development in Hyderabad",
        "/services/mobile-app-development-hyderabad",
      ],
    ],
  },
  {
    title: "SEO Services",
    links: [
      ["SEO Services in Hyderabad", "/seo-services-hyderabad"],
      ["Local SEO Services in Hyderabad", "/local-seo-services-hyderabad"],
      ["Technical SEO Services", "/technical-seo-services"],
      ["Ecommerce SEO Services", "/ecommerce-seo-services"],
      ["Enterprise SEO Services", "/enterprise-seo-services"],
      ["Google Business Profile Optimization", "/gmb-optimization-services"],
      ["SEO Services Across India", "/seo-services-india"],
    ],
  },
  {
    title: "Digital Marketing",
    links: [
      ["Digital Marketing Agency in Hyderabad", "/digital-marketing"],
      ["Google Ads Agency in Hyderabad", "/google-ads-agency"],
      ["PPC Management Services", "/ppc-management-services"],
      ["Google Search Ads Management", "/search-ads-services"],
    ],
  },
  {
    title: "Design & Automation",
    links: [
      ["Graphic Design Services", "/graphic-design-services"],
      ["Logo Design Services", "/logo-design-services"],
      ["UI UX Design Services", "/ui-ux-design-services"],
      ["AI Automation Services", "/ai-automation"],
    ],
  },
  {
    title: "Website Design by Location",
    links: [
      [
        "Website Design Company in Hitech City",
        "/web-design-company-hitech-city",
      ],
      ["Website Design Company in Madhapur", "/web-design-company-madhapur"],
      [
        "Website Design Company in Kukatpally",
        "/web-design-company-kukatpally",
      ],
      [
        "Website Design Company in Banjara Hills",
        "/web-design-company-banjara-hills",
      ],
      [
        "Website Design Company in Secunderabad",
        "/web-design-company-secunderabad",
      ],
    ],
  },
];

export default function ServicesFooter() {
  return (
    <section className="border-t border-slate-200 bg-[#f8fbff]">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-9">
          <h2 className="text-2xl font-bold text-slate-900">
            Website Development, SEO & Digital Marketing Services
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            KidiWebTech provides professional website development, SEO, local
            SEO, Google Ads, digital marketing, graphic design and AI automation
            services in Hyderabad and across India.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
          {serviceGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-sm font-bold text-slate-900">
                {group.title}
              </h3>

              <ul className="space-y-3">
                {group.links.map(([name, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-[13px] leading-6 text-slate-600 transition-colors hover:text-blue-600"
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
