"use client";

import "./TestimonialsSection.css";

const testimonials = [
  {
    text: "KidiWebTech developed a professional website for ARK AQUATECH with a strong focus on aquaculture engineering and our services. They also worked on SEO optimization and targeted keywords to improve our online visibility and generate relevant business enquiries.",
    name: "Rajesh",
    handle: "ARK AQUATECH",
    initials: "RA",
    color: "#0891B2",
  },
  {
    text: "We partnered with KidiWebTech to improve the online presence of ROBO Security Services. Their team worked on website SEO, location-based keywords and security service pages to help us reach potential customers looking for security services.",
    name: "Vijaya Raju",
    handle: "ROBO Security Services",
    initials: "VR",
    color: "#2563EB",
  },
  {
    text: "KidiWebTech created a modern and visually appealing website for Hip Hip Videos. We appreciated their attention to design, responsive layouts and SEO-friendly website structure. The overall digital presentation was professional.",
    name: "Hip Hip Videos Team",
    handle: "Video Production & Creative Services",
    initials: "HH",
    color: "#9333EA",
  },
  {
    text: "KidiWebTech supported Époque Group with website development and SEO optimization for our luxury real estate and interiors business. Their focus on targeted keywords, service pages and search visibility helped strengthen our digital presence.",
    name: "Époque Group Team",
    handle: "Luxury Real Estate & Interiors",
    initials: "EG",
    color: "#C9A227",
  },
  {
    text: "We appreciated the professional approach to website design and digital marketing. The team focused on creating a modern digital experience, improving online visibility and developing an SEO-friendly website structure to support business growth.",
    name: "Yaseen",
    handle: "D4 Interactive",
    initials: "YA",
    color: "#4F46E5",
  },
  {
    text: "KidiWebTech understood our website design requirements and delivered a clean, responsive digital experience. Their attention to UI/UX, website structure and SEO-focused development helped us build a stronger online presence.",
    name: "Delleve Team",
    handle: "Website Design & Lead Generation",
    initials: "BC",
    color: "#0D9488",
  },
];

const columns = [
  [testimonials[0], testimonials[1]],
  [testimonials[2], testimonials[3]],
  [testimonials[4], testimonials[5]],
];

function ReviewCard({ review }) {
  if (!review) return null;

  return (
    <article className="ln-test-card">
      <div className="ln-test-card-inner">
        <p className="ln-test-text">{review.text}</p>

        <div className="ln-test-card-head">
          <div className="ln-test-card-head-left">
            <span
              className="ln-test-avatar"
              style={{
                backgroundColor: review.color || "#2563EB",
              }}
              aria-hidden="true"
            >
              {review.initials || review.name?.slice(0, 2) || "KT"}
            </span>

            <div className="ln-test-user">
              <span className="ln-test-name">{review.name}</span>
              <span className="ln-test-handle">{review.handle}</span>
            </div>
          </div>

          <span className="ln-test-brand">K</span>
        </div>
      </div>
    </article>
  );
}

function ReviewColumn({ reviews, direction = "up", duration = 35 }) {
  const repeatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <div className="ln-test-col">
      <div
        className={`ln-test-col-scroll ${
          direction === "down"
            ? "ln-test-col-scroll--down"
            : "ln-test-col-scroll--up"
        }`}
        style={{
          "--scroll-duration": `${duration}s`,
        }}
      >
        {[0, 1, 2].map((set) => (
          <div className="ln-test-col-set" key={set}>
            {repeatedReviews.map((review, index) => (
              <ReviewCard
                key={`${set}-${review.name}-${index}`}
                review={review}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="ln-test-section">
      <div className="ln-test-inner">
        <div className="ln-test-heading">
          <span className="ln-test-eyebrow">CLIENT EXPERIENCES</span>

          <h2 className="ln-test-title">Trusted by Growing Businesses</h2>

          <p className="ln-test-description">
            Building meaningful digital experiences through creative design,
            development, SEO and technology.
          </p>
        </div>

        <div className="ln-test-grid">
          <ReviewColumn reviews={columns[0]} direction="up" duration={35} />

          <ReviewColumn reviews={columns[1]} direction="down" duration={42} />

          <ReviewColumn reviews={columns[2]} direction="up" duration={38} />
        </div>

        <div className="ln-test-footer">
          <span>WEB DEVELOPMENT</span>
          <span>✦</span>
          <span>UI/UX DESIGN</span>
          <span>✦</span>
          <span>SEO & DIGITAL MARKETING</span>
          <span>✦</span>
          <span>AI AUTOMATION</span>
        </div>
      </div>
    </section>
  );
}
