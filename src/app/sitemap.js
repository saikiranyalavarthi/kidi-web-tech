// export default function sitemap() {
//   const baseUrl = "https://www.kidiwebtech.com";

//   const blogSlugs = [
//     "content-marketing-strategies",
//     "branding-design-trends",
//     "email-marketing-conversion",
//     "marketing-performance-tracking",
//     "seo-traffic-growth",
//     "ppc-advertising-strategy",
//     "social-media-brand-growth",
//     "web-development-trends-2025",
//     "business-mobile-app-benefits",
//   ];

//   const blogUrls = blogSlugs.map((slug) => ({
//     url: `${baseUrl}/blogs/${slug}`,
//     lastModified: new Date(),
//     changeFrequency: "monthly",
//     priority: 0.8,
//   }));

//   return [
//     /* CORE PAGES */
//     {
//       url: baseUrl,
//       lastModified: new Date(),
//       changeFrequency: "daily",
//       priority: 1.0,
//     },
//     {
//       url: `${baseUrl}/blogs`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     {
//       url: `${baseUrl}/contact`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     /* SERVICES */
//     {
//       url: `${baseUrl}/services/web-design`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     {
//       url: `${baseUrl}/services/seo`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     {
//       url: `${baseUrl}/services/web-development`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     {
//       url: `${baseUrl}/services/web-hosting`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     /* BLOGS */
//     ...blogUrls,
//   ];
// }

// export default function sitemap() {
//   const baseUrl = "https://www.kidiwebtech.com";

//   // Existing blog URLs
//   const blogSlugs = [
//     "content-marketing-strategies",
//     "branding-design-trends",
//     "email-marketing-conversion",
//     "marketing-performance-tracking",
//     "seo-traffic-growth",
//     "ppc-advertising-strategy",
//     "social-media-brand-growth",
//     "web-development-trends-2025",
//     "business-mobile-app-benefits",
//   ];

//   const blogUrls = blogSlugs.map((slug) => ({
//     url: `${baseUrl}/blogs/${slug}`,
//     lastModified: new Date(),
//     changeFrequency: "monthly",
//     priority: 0.8,
//   }));

//   // New blog posts
//   const newBlogUrls = [
//     {
//       url: `${baseUrl}/blog/ca-domain-registration-eligibility-rules-you-need-to-know`,
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.8,
//     },
//     {
//       url: `${baseUrl}/blog/virtual-dedicated-server-explained-resources-control-and-cost`,
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.8,
//     },
//   ];

//   return [
//     // CORE PAGES
//     {
//       url: baseUrl,
//       lastModified: new Date(),
//       changeFrequency: "daily",
//       priority: 1.0,
//     },
//     {
//       url: `${baseUrl}/blogs`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     {
//       url: `${baseUrl}/contact`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     // SERVICES
//     {
//       url: `${baseUrl}/services/web-design`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     {
//       url: `${baseUrl}/services/seo`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     {
//       url: `${baseUrl}/services/web-development`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },
//     {
//       url: `${baseUrl}/services/web-hosting`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     // EXISTING BLOGS
//     ...blogUrls,

//     // NEW BLOG POSTS
//     ...newBlogUrls,
//   ];
// }

// export default function sitemap() {
//   const baseUrl = "https://www.kidiwebtech.com";

//   // =========================================================
//   // EXISTING BLOG URLs
//   // =========================================================

//   const blogSlugs = [
//     "content-marketing-strategies",
//     "branding-design-trends",
//     "email-marketing-conversion",
//     "marketing-performance-tracking",
//     "seo-traffic-growth",
//     "ppc-advertising-strategy",
//     "social-media-brand-growth",
//     "web-development-trends-2025",
//     "business-mobile-app-benefits",
//   ];

//   const blogUrls = blogSlugs.map((slug) => ({
//     url: `${baseUrl}/blogs/${slug}`,
//     lastModified: new Date(),
//     changeFrequency: "monthly",
//     priority: 0.8,
//   }));

//   // =========================================================
//   // NEW BLOG POSTS
//   // =========================================================

//   const newBlogSlugs = [
//     "ca-domain-registration-eligibility-rules-you-need-to-know",
//     "virtual-dedicated-server-explained-resources-control-and-cost",

//     // New 2026 blogs
//     "how-digital-marketing-helps-small-businesses-grow-in-2026",
//     "how-ai-is-changing-website-development-for-modern-businesses",
//     "how-a-professional-website-helps-small-businesses-grow-in-2026",
//     "how-local-seo-helps-small-businesses-get-more-customers-in-2026",
//     "why-every-business-needs-a-professional-website-in-2026",
//     "how-to-improve-website-speed-10-proven-ways",
//   ];

//   const newBlogUrls = newBlogSlugs.map((slug) => ({
//     url: `${baseUrl}/blog/${slug}`,
//     lastModified: new Date(),
//     changeFrequency: "monthly",
//     priority: 0.8,
//   }));

//   // =========================================================
//   // RETURN SITEMAP
//   // =========================================================

//   return [
//     // =======================================================
//     // CORE PAGES
//     // =======================================================

//     {
//       url: baseUrl,
//       lastModified: new Date(),
//       changeFrequency: "daily",
//       priority: 1.0,
//     },

//     {
//       url: `${baseUrl}/about`,
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.8,
//     },

//     {
//       url: `${baseUrl}/projects`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/blog`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/contact`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     // =======================================================
//     // EXISTING SERVICES
//     // =======================================================

//     {
//       url: `${baseUrl}/services/web-design`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/services/seo`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/services/web-development`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/services/web-hosting`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.8,
//     },

//     // =======================================================
//     // SEO SERVICES
//     // =======================================================

//     {
//       url: `${baseUrl}/seo-services`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/technical-seo-services`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/ecommerce-seo-services`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/enterprise-seo-services`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/seo-services-hyderabad`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/local-seo-services-hyderabad`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/gmb-optimization-services`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     // =======================================================
//     // WEBSITE DEVELOPMENT / WEB DESIGN
//     // =======================================================

//     {
//       url: `${baseUrl}/website-development-services`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/web-design-company-hitech-city`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/web-design-company-madhapur`,
//       lastModified: new Date(),
//       changeFrequency: "weekly",
//       priority: 0.9,
//     },

//     {
//       url: `${baseUrl}/not-found`,
//       lastModified: new Date(),
//       changeFrequency: "monthly",
//       priority: 0.3,
//     },

//     // =======================================================
//     // EXISTING BLOGS
//     // =======================================================

//     ...blogUrls,

//     // =======================================================
//     // NEW BLOG POSTS
//     // =======================================================

//     ...newBlogUrls,
//   ];
// }




const BASE_URL = "https://www.kidiwebtech.com";

export default function sitemap() {
  const lastModified = new Date();

  // Main website pages
  const mainPages = [
    "",
    "/about",
    "/projects",
    "/case-studies",
    "/blog",
    "/contact",
    "/industries",
    "/corporate-training",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  // Website development services
  const developmentPages = [
    "/website-development-services",
    "/custom-web-development-services",
    "/ecommerce-development-services",
    "/landing-page-development-services",
    "/offshore-web-development-services",
    "/website-maintenance-services",
  ];

  // SEO services
  const seoPages = [
    "/seo-services",
    "/seo-services-hyderabad",
    "/seo-services-india",
    "/international-seo-services",
    "/local-seo-services-hyderabad",
    "/technical-seo-services",
    "/ecommerce-seo-services",
    "/enterprise-seo-services",
  ];

  // Digital marketing services
  const marketingPages = [
    "/digital-marketing",
    "/digital-marketing-company-india",
    "/ppc-management-services",
    "/search-ads-services",
    "/google-ads-agency",
  ];

  // Design and technology services
  const designPages = [
    "/graphic-design-services",
    "/logo-design-services",
    "/ui-ux-design-services",
    "/ai-automation",
  ];

  // Other service pages
  const otherPages = [
    "/gmb-optimization-services",
  ];

  // Hyderabad location pages
  const locationPages = [
    "/web-design-company-hitech-city",
    "/web-design-company-madhapur",
    "/web-design-company-kukatpally",
    "/web-design-company-banjara-hills",
    "/web-design-company-secunderabad",
  ];

  // Corporate training pages
  const trainingPages = [
    "/corporate-training/it-audit-sox-training",
    "/corporate-training/devops-with-azure",
    "/corporate-training/it-technical-certifications",
  ];

  // Existing blog URLs under /blogs/
  const oldBlogSlugs = [
    "content-marketing-strategies",
    "branding-design-trends",
    "email-marketing-conversion",
    "marketing-performance-tracking",
    "seo-traffic-growth",
    "ppc-advertising-strategy",
    "social-media-brand-growth",
    "web-development-trends-2025",
    "business-mobile-app-benefits",
  ];

  // New blog URLs under /blog/
  const newBlogSlugs = [
    "ca-domain-registration-eligibility-rules-you-need-to-know",
    "virtual-dedicated-server-explained-resources-control-and-cost",
    "how-digital-marketing-helps-small-businesses-grow-in-2026",
    "how-ai-is-changing-website-development-for-modern-businesses",
    "how-a-professional-website-helps-small-businesses-grow-in-2026",
    "how-local-seo-helps-small-businesses-get-more-customers-in-2026",
    "why-every-business-needs-a-professional-website-in-2026",
    "how-to-improve-website-speed-10-proven-ways",
  ];

  // Combine static pages
  const allStaticPages = [
    ...mainPages,
    ...developmentPages,
    ...seoPages,
    ...marketingPages,
    ...designPages,
    ...otherPages,
    ...locationPages,
    ...trainingPages,
  ];

  const staticUrls = allStaticPages.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1.0 : 0.8,
  }));

  // Generate old blog URLs
  const oldBlogUrls = oldBlogSlugs.map((slug) => ({
    url: `${BASE_URL}/blogs/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Generate new blog URLs
  const newBlogUrls = newBlogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Combine all URLs
  const allUrls = [
    ...staticUrls,
    ...oldBlogUrls,
    ...newBlogUrls,
  ];

  // Remove duplicate URLs
  const uniqueUrls = [
    ...new Map(
      allUrls.map((item) => [item.url, item])
    ).values(),
  ];

  return uniqueUrls;
}
