"use client";

import { useState, useEffect } from "react";
import { X, ArrowRight, Sparkles } from "lucide-react";

export default function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    service: "Website Development",
    message: "",
  });

  // =====================================
  // AUTOMATIC POPUP TIMER
  // First popup after 10 seconds
  // Then every 10 minutes
  // =====================================

  useEffect(() => {
    let interval;

    const firstTimer = setTimeout(() => {
      setIsOpen(true);

      interval = setInterval(
        () => {
          setIsOpen((current) => {
            if (current) return current;
            return true;
          });
        },
        10 * 60 * 1000,
      );
    }, 10 * 1000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(interval);
    };
  }, []);

  // =====================================
  // PREVENT BACKGROUND SCROLL
  // =====================================

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // =====================================
  // HANDLE INPUT CHANGE
  // =====================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================
  // CLOSE POPUP
  // =====================================

  const closePopup = () => {
    if (!loading) {
      setIsOpen(false);
    }
  };

  // =====================================
  // SUBMIT FORM
  // =====================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message");
      }

      alert("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        mobile: "",
        service: "Website Development",
        message: "",
      });

      setIsOpen(false);
    } catch (error) {
      console.error(error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* =====================================
          AUTOMATIC CONTACT POPUP
      ===================================== */}

      {isOpen && (
        <div
          className="
            fixed inset-0 z-[99999]
            flex items-center justify-center
            bg-slate-950/60
            backdrop-blur-sm
            p-3 sm:p-5
          "
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closePopup();
            }
          }}
        >
          {/* POPUP CONTAINER */}

          <div
            className="
              relative
              flex flex-col
              w-full max-w-[550px]
              max-h-[calc(100dvh-24px)]
              sm:max-h-[calc(100dvh-40px)]
              overflow-hidden
              rounded-2xl sm:rounded-3xl
              bg-white
              shadow-2xl
              animate-in fade-in zoom-in-95 duration-300
            "
          >
            {/* =====================================
                POPUP HEADER
            ===================================== */}

            <div
              className="
                relative shrink-0
                bg-gradient-to-r
                from-blue-600 to-cyan-500
                px-5 py-5
                sm:px-8 sm:py-7
                text-white
              "
            >
              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={closePopup}
                disabled={loading}
                aria-label="Close popup"
                className="
                  absolute right-4 top-4
                  flex items-center justify-center
                  w-9 h-9
                  rounded-full
                  bg-white/20
                  hover:bg-white/30
                  transition
                  disabled:opacity-50
                "
              >
                <X size={21} />
              </button>

              {/* BRAND */}

              <div className="mb-3 flex items-center gap-2 text-sm font-bold">
                <Sparkles size={18} />
                KIDIWEBTECH
              </div>

              {/* TITLE */}

              <h2
                className="
                  pr-8
                  text-2xl sm:text-3xl
                  font-black
                  leading-tight
                "
              >
                Let's Grow Your Business!
              </h2>

              {/* DESCRIPTION */}

              <p className="mt-2 text-sm leading-6 text-white/90">
                Tell us about your project. Our team will get in touch with you.
              </p>
            </div>

            {/* =====================================
                SCROLLABLE FORM SECTION
            ===================================== */}

            <form
              onSubmit={handleSubmit}
              className="
                min-h-0 flex-1
                overflow-y-auto
                overscroll-contain
                space-y-4
                px-5 py-5
                sm:px-8 sm:py-7
              "
            >
              {/* NAME */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="
                    h-12 w-full
                    rounded-xl
                    border border-gray-200
                    bg-white
                    px-4
                    text-sm text-slate-900
                    placeholder:text-gray-400
                    outline-none
                    transition
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                  "
                />
              </div>

              {/* EMAIL + MOBILE */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* EMAIL */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    className="
                      h-12 w-full
                      rounded-xl
                      border border-gray-200
                      bg-white
                      px-4
                      text-sm text-slate-900
                      placeholder:text-gray-400
                      outline-none
                      transition
                      focus:border-blue-500
                      focus:ring-2 focus:ring-blue-100
                    "
                  />
                </div>

                {/* MOBILE */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Mobile Number *
                  </label>

                  <input
                    type="tel"
                    name="mobile"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Mobile number"
                    className="
                      h-12 w-full
                      rounded-xl
                      border border-gray-200
                      bg-white
                      px-4
                      text-sm text-slate-900
                      placeholder:text-gray-400
                      outline-none
                      transition
                      focus:border-blue-500
                      focus:ring-2 focus:ring-blue-100
                    "
                  />
                </div>
              </div>

              {/* SERVICE */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Select Service *
                </label>

                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="
                    h-12 w-full
                    rounded-xl
                    border border-gray-200
                    bg-white
                    px-4
                    text-sm text-slate-900
                    outline-none
                    transition
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                  "
                >
                  <option>Website Development</option>
                  <option>SEO Services</option>
                  <option>Google Ads</option>
                  <option>Branding</option>
                  <option>App Development</option>
                  <option>Digital Marketing</option>
                </select>
              </div>

              {/* PROJECT DETAILS */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Project Details *
                </label>

                <textarea
                  name="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  className="
                    w-full
                    min-h-[100px]
                    rounded-xl
                    border border-gray-200
                    bg-white
                    px-4 py-3
                    text-sm text-slate-900
                    placeholder:text-gray-400
                    outline-none
                    resize-none
                    transition
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                  "
                />
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="
                  group
                  flex items-center justify-center gap-3
                  w-full
                  min-h-[52px]
                  rounded-xl
                  bg-gradient-to-r
                  from-blue-600 to-cyan-500
                  px-5 py-3
                  font-bold text-white
                  shadow-lg shadow-blue-500/20
                  transition duration-300
                  hover:shadow-xl
                  hover:-translate-y-0.5
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {loading ? "Sending..." : "Submit Your Inquiry"}

                {!loading && (
                  <ArrowRight
                    size={19}
                    className="
                      transition-transform
                      group-hover:translate-x-1
                    "
                  />
                )}
              </button>

              {/* FOOTER */}

              <p className="pb-1 text-center text-xs text-gray-500">
                Your information is safe with KIDIWEBTECH.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
