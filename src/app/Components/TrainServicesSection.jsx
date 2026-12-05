"use client";

export function TrainServicesSection() {
  const services = [
    {
      number: "01",
      icon: "🌐",
      title: "Website Development",
      description: "Modern, responsive and high-performance business websites.",
      tags: ["Next.js", "React", "WordPress"],
    },
    {
      number: "02",
      icon: "📱",
      title: "Mobile App Development",
      description: "Powerful Android and cross-platform mobile applications.",
      tags: ["React Native", "Expo", "API"],
    },
    {
      number: "03",
      icon: "📈",
      title: "Digital Marketing",
      description: "Digital campaigns designed to generate leads and growth.",
      tags: ["Google Ads", "Social Media", "Leads"],
    },
    {
      number: "04",
      icon: "🚀",
      title: "SEO & AEO",
      description:
        "Improve search visibility and attract quality organic traffic.",
      tags: ["Technical SEO", "AEO", "GEO"],
    },
    {
      number: "05",
      icon: "🤖",
      title: "AI & Automation",
      description: "Smart business automation and AI-powered solutions.",
      tags: ["AI", "CRM", "Automation"],
    },
  ];

  const renderTrain = (copy = false) => (
    <div className="service-train" aria-hidden={copy ? "true" : undefined}>
      {/* Locomotive */}
      <div className="train-engine">
        <div className="engine-smoke">●</div>

        <div className="engine-top">
          <span className="engine-window" />
          <span className="engine-window" />
        </div>

        <div className="engine-body">
          <div className="engine-brand">KIDIWEBTECH</div>
          <div className="engine-subtitle">DIGITAL GROWTH ENGINE</div>
          <div className="engine-light" />
        </div>

        <div className="engine-front" />

        <div className="train-wheels">
          <i />
          <i />
          <i />
        </div>
      </div>

      {/* Service coaches */}
      {services.map((service) => (
        <div className="service-coach" key={service.number}>
          <div className="coach-number">{service.number}</div>

          <div className="coach-icon">{service.icon}</div>

          <h3>{service.title}</h3>

          <p>{service.description}</p>

          <div className="coach-tags">
            {service.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="coach-wheels">
            <i />
            <i />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="train-services-section">
      {/* Heading */}
      <div className="train-section-heading">
        <span className="train-eyebrow">WHAT WE DO</span>

        <h2>
          One Engine. <span>Multiple Solutions.</span>
        </h2>

        <p>
          Everything your business needs to build, automate, market and grow.
        </p>
      </div>

      {/* Animated Train */}
      <div className="train-track-area">
        <div className="train-marquee">
          {renderTrain()}
          {renderTrain(true)}
        </div>

        {/* Railway Track */}
        <div className="train-track">
          {Array.from({ length: 20 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className="train-bottom-text">
        <span>BUILD SMARTER</span>
        <i />
        <span>GROW FASTER</span>
        <i />
        <span>GO FURTHER</span>
      </div>

      <style jsx>{`
        .train-services-section {
          padding: 100px 0 85px;
          background: #020617;
          color: #fff;
          overflow: hidden;
          position: relative;
        }

        .train-section-heading {
          text-align: center;
          padding: 0 20px;
          margin-bottom: 65px;
        }

        .train-eyebrow {
          display: inline-block;
          color: #facc15;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 4px;
          margin-bottom: 18px;
        }

        .train-section-heading h2 {
          font-size: clamp(30px, 5vw, 54px);
          font-weight: 900;
          line-height: 1.15;
          margin: 0;
        }

        .train-section-heading h2 span {
          color: #facc15;
        }

        .train-section-heading p {
          color: #94a3b8;
          font-size: 16px;
          margin-top: 18px;
        }

        .train-track-area {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 10px 0 55px;
        }

        .train-marquee {
          display: flex;
          width: max-content;
          animation: train-move 38s linear infinite;
          will-change: transform;
        }

        .train-track-area:hover .train-marquee {
          animation-play-state: paused;
        }

        .service-train {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          padding: 0 35px 0 0;
        }

        /* ENGINE */

        .train-engine {
          position: relative;
          width: 270px;
          height: 185px;
          flex-shrink: 0;
          margin-right: 15px;
        }

        .engine-body {
          position: absolute;
          bottom: 30px;
          left: 15px;
          width: 190px;
          height: 105px;
          background: linear-gradient(145deg, #facc15, #eab308);
          border: 4px solid #fff;
          border-radius: 12px 12px 4px 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #111827;
          box-shadow: 0 10px 25px #facc1520;
        }

        .engine-brand {
          font-size: 17px;
          font-weight: 1000;
          letter-spacing: -0.5px;
        }

        .engine-subtitle {
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1.5px;
          margin-top: 5px;
        }

        .engine-top {
          position: absolute;
          left: 45px;
          bottom: 135px;
          width: 105px;
          height: 35px;
          background: #facc15;
          border: 4px solid #fff;
          border-bottom: 0;
          border-radius: 10px 10px 0 0;
          display: flex;
          align-items: center;
          justify-content: space-evenly;
        }

        .engine-window {
          width: 30px;
          height: 20px;
          background: #0f172a;
          border: 2px solid #fff;
          border-radius: 4px;
        }

        .engine-front {
          position: absolute;
          right: 0;
          bottom: 30px;
          width: 55px;
          height: 55px;
          background: #eab308;
          border: 4px solid #fff;
          border-left: 0;
          border-radius: 0 15px 8px 0;
        }

        .engine-light {
          position: absolute;
          right: -12px;
          top: 42px;
          width: 12px;
          height: 16px;
          background: #fff;
          border-radius: 0 5px 5px 0;
          box-shadow: 0 0 14px #fff;
        }

        .engine-smoke {
          position: absolute;
          left: 70px;
          top: 0;
          color: #94a3b8;
          font-size: 28px;
          animation: smoke 1.5s ease-in-out infinite alternate;
        }

        .train-wheels {
          position: absolute;
          bottom: 14px;
          left: 35px;
          display: flex;
          gap: 35px;
        }

        .train-wheels i,
        .coach-wheels i {
          width: 30px;
          height: 30px;
          border: 5px solid #94a3b8;
          background: #0f172a;
          border-radius: 50%;
          display: block;
        }

        /* SERVICE COACHES */

        .service-coach {
          position: relative;
          width: 250px;
          height: 195px;
          flex-shrink: 0;
          margin-right: 18px;
          padding: 20px 18px 30px;
          background: linear-gradient(145deg, #111c32, #0b1426);
          border: 2px solid #334155;
          border-radius: 13px 13px 7px 7px;
          text-align: center;
          box-shadow: 0 12px 30px #0005;
        }

        .service-coach::before {
          content: "";
          position: absolute;
          top: -8px;
          left: 25px;
          right: 25px;
          height: 8px;
          background: #facc15;
          border-radius: 5px 5px 0 0;
        }

        .coach-number {
          position: absolute;
          top: 10px;
          right: 12px;
          color: #64748b;
          font-size: 10px;
          font-weight: 800;
        }

        .coach-icon {
          font-size: 29px;
          margin-bottom: 8px;
        }

        .service-coach h3 {
          font-size: 16px;
          font-weight: 800;
          margin: 0 0 7px;
          color: #facc15;
        }

        .service-coach p {
          color: #cbd5e1;
          font-size: 11px;
          line-height: 1.5;
          margin: 0 auto 10px;
          max-width: 210px;
        }

        .coach-tags {
          display: flex;
          justify-content: center;
          gap: 5px;
          flex-wrap: wrap;
        }

        .coach-tags span {
          font-size: 9px;
          color: #e2e8f0;
          background: #334155;
          padding: 4px 7px;
          border-radius: 20px;
        }

        .coach-wheels {
          position: absolute;
          bottom: -18px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-evenly;
        }

        .coach-wheels i {
          width: 27px;
          height: 27px;
        }

        /* RAILWAY TRACK */

        .train-track {
          position: absolute;
          bottom: 22px;
          left: 0;
          width: 100%;
          height: 5px;
          background: #64748b;
          display: flex;
          justify-content: space-around;
        }

        .train-track span {
          width: 12px;
          height: 20px;
          background: #475569;
          margin-top: -7px;
          flex-shrink: 0;
        }

        /* BOTTOM TEXT */

        .train-bottom-text {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
          padding: 0 15px;
          color: #94a3b8;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .train-bottom-text i {
          width: 5px;
          height: 5px;
          background: #facc15;
          border-radius: 50%;
        }

        /* ANIMATIONS */

        @keyframes train-move {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @keyframes smoke {
          from {
            transform: translateY(4px);
            opacity: 0.4;
          }

          to {
            transform: translateY(-10px);
            opacity: 1;
          }
        }

        /* MOBILE */

        @media (max-width: 640px) {
          .train-services-section {
            padding: 65px 0 55px;
          }

          .train-section-heading {
            margin-bottom: 40px;
          }

          .train-section-heading p {
            font-size: 13px;
            line-height: 1.7;
          }

          .train-engine {
            transform: scale(0.85);
            transform-origin: right center;
            margin-left: -30px;
            margin-right: 0;
          }

          .service-coach {
            width: 225px;
            height: 190px;
            margin-right: 14px;
          }

          .train-marquee {
            animation-duration: 32s;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .train-marquee {
            animation: none;
          }

          .engine-smoke {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

export default TrainServicesSection;
