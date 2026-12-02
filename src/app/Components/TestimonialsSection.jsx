"use client";

import "./TestimonialsSection.css";

const testimonials = [
  {
    text: "KidiWebTech developed a professional website for ARK AQUATECH with a strong focus on aquaculture engineering and our services. Their SEO optimization and targeted keywords helped strengthen our online visibility and business presence.",
    name: "Rajesh",
    handle: "ARK AQUATECH",
    initials: "RA",
    color: "#0891B2",
  },
  {
    text: "KidiWebTech worked on the online presence of ROBO Security Services, focusing on location-based SEO, security service pages and relevant keywords to help potential customers discover our services.",
    name: "Vijaya Raju",
    handle: "ROBO Security Services",
    initials: "VR",
    color: "#2563EB",
  },
  {
    text: "KidiWebTech created a modern website for Hip Hip Videos. We appreciated the creative design, responsive layouts and SEO-friendly website structure. The overall digital presentation was professional.",
    name: "Hip Hip Videos Team",
    handle: "Video Production & Creative Services",
    initials: "HH",
    color: "#9333EA",
  },
  {
    text: "KidiWebTech supported Époque Group with website development and SEO optimization for our luxury real estate and interiors business. Their work focused on targeted keywords, service pages and improving our online search visibility.",
    name: "Époque Group Team",
    handle: "Luxury Real Estate & Interiors",
    initials: "EG",
    color: "#C9A227",
  },
  {
    text: "The website development and digital marketing approach focused on modern design, responsive layouts and SEO-friendly development. We appreciated the attention given to our digital presence and business requirements.",
    name: "Yaseen",
    handle: "D4 Interactive",
    initials: "YA",
    color: "#4F46E5",
  },
  {
    text: "KidiWebTech understood our website design requirements and delivered a clean, responsive digital experience. Their attention to UI/UX, website structure and SEO-focused development helped strengthen our online presence.",
    name: "Delleve Team",
    handle: "Website Design & Lead Generation",
    initials: "DE",
    color: "#0D9488",
  },
];

// Automatically distribute testimonials into 3 columns
const columns = [
  testimonials.filter((_, index) => index % 3 === 0),
  testimonials.filter((_, index) => index % 3 === 1),
  testimonials.filter((_, index) => index % 3 === 2),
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
              <span className="ln-test-name">{review.name || "Client"}</span>

              <span className="ln-test-handle">{review.handle || ""}</span>
            </div>
          </div>

          <span className="ln-test-brand">K</span>
        </div>
      </div>
    </article>
  );
}

function ReviewColumn({ reviews = [], direction = "up", duration = 35 }) {
  const validReviews = reviews.filter(Boolean);

  if (!validReviews.length) return null;

  // Two identical sets create a seamless animation loop
  const repeatedReviews = [...validReviews, ...validReviews];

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
        {[0, 1].map((set) => (
          <div className="ln-test-col-set" key={set} aria-hidden={set === 1}>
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
        {/* SECTION HEADING */}
        <div className="ln-test-heading">
          <span className="ln-test-eyebrow">CLIENT EXPERIENCES</span>

          <h2 className="ln-test-title">Trusted by Growing Businesses</h2>

          <p className="ln-test-description">
            We help businesses build a stronger digital presence through
            creative website design, development, SEO and digital marketing.
          </p>
        </div>

        {/* TESTIMONIAL GRID */}
        <div className="ln-test-grid">
          <ReviewColumn reviews={columns[0]} direction="up" duration={35} />

          <ReviewColumn reviews={columns[1]} direction="down" duration={42} />

          <ReviewColumn reviews={columns[2]} direction="up" duration={38} />
        </div>

        {/* FOOTER SERVICES */}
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
