"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Globe,
  Zap,
  ShieldCheck,
  Smartphone,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Loader2,
  BarChart3,
} from "lucide-react";

export default function FreeSEOAuditPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleAudit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    let websiteUrl = url.trim();

    if (!websiteUrl) {
      setError("Please enter your website URL.");
      return;
    }

    if (!/^https?:\/\//i.test(websiteUrl)) {
      websiteUrl = `https://${websiteUrl}`;
    }

    try {
      new URL(websiteUrl);
    } catch {
      setError("Please enter a valid website URL.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/seo-audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: websiteUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to complete the SEO audit.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const scoreColor = (score) => {
    if (score >= 90) return "text-green-600";
    if (score >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const scoreLabel = (score) => {
    if (score >= 90) return "Excellent";
    if (score >= 75) return "Good";
    if (score >= 50) return "Needs Improvement";
    return "Poor";
  };

  const categories = [
    {
      key: "performance",
      label: "Performance",
      icon: Zap,
      description: "Website loading speed",
    },
    {
      key: "seo",
      label: "SEO",
      icon: Search,
      description: "Search engine optimization",
    },
    {
      key: "accessibility",
      label: "Accessibility",
      icon: Smartphone,
      description: "User accessibility",
    },
    {
      key: "bestPractices",
      label: "Best Practices",
      icon: ShieldCheck,
      description: "Website development standards",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#071426] px-5 pb-24 pt-36 text-white md:pb-32 md:pt-44">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            <Gauge size={16} />
            FREE WEBSITE SEO ANALYZER
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Free SEO Audit Tool
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Analyze Your Website
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Check your website's SEO health, performance, accessibility and best
            practices. Discover improvement opportunities with our free website
            SEO audit tool.
          </p>

          {/* AUDIT FORM */}
          <form
            onSubmit={handleAudit}
            className="mx-auto mt-12 max-w-3xl rounded-2xl border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-xl sm:flex"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Globe className="shrink-0 text-cyan-300" size={22} />

              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter your website URL (example.com)"
                className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400 md:text-base"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 font-bold text-white transition hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60 sm:mt-0 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze Website
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          {error && (
            <p className="mx-auto mt-4 max-w-2xl rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">
              {error}
            </p>
          )}

          <p className="mt-5 text-sm text-slate-400">
            Free website analysis · No registration required
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-[0.2em] text-blue-600">
              Website Analysis
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              What Does Our SEO Audit Check?
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Understand important website quality signals and identify areas
              that may need improvement.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Zap,
                title: "Performance",
                text: "Analyze website loading speed and performance metrics.",
              },
              {
                icon: Search,
                title: "SEO Analysis",
                text: "Review search engine optimization signals.",
              },
              {
                icon: Smartphone,
                title: "Accessibility",
                text: "Check accessibility issues that affect visitors.",
              },
              {
                icon: ShieldCheck,
                title: "Best Practices",
                text: "Identify website quality and security-related recommendations.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AUDIT RESULTS */}
      {result && (
        <section className="bg-slate-50 px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10">
              <p className="font-bold uppercase tracking-widest text-blue-600">
                Your Audit Report
              </p>
              <h2 className="mt-3 text-3xl font-black">
                Website Analysis Results
              </h2>
              <p className="mt-2 break-all text-slate-500">
                {result.url || url}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => {
                const Icon = category.icon;
                const score = Number(result.scores?.[category.key] ?? 0);

                return (
                  <div
                    key={category.key}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={23} className="text-blue-600" />
                      <span className="text-xs font-semibold text-slate-400">
                        {scoreLabel(score)}
                      </span>
                    </div>

                    <p className="mt-5 font-semibold text-slate-600">
                      {category.label}
                    </p>

                    <p
                      className={`mt-2 text-4xl font-black ${scoreColor(score)}`}
                    >
                      {score}
                      <span className="text-lg">/100</span>
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      {category.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* AUDIT FINDINGS */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
              <div className="mb-7 flex items-center gap-3">
                <BarChart3 className="text-blue-600" size={25} />
                <h3 className="text-xl font-bold">Audit Recommendations</h3>
              </div>

              {Array.isArray(result.audits) && result.audits.length > 0 ? (
                <div className="space-y-4">
                  {result.audits.map((audit, index) => (
                    <div
                      key={index}
                      className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      {audit.score === 1 ? (
                        <CheckCircle2
                          className="mt-1 shrink-0 text-green-600"
                          size={21}
                        />
                      ) : (
                        <AlertTriangle
                          className="mt-1 shrink-0 text-yellow-600"
                          size={21}
                        />
                      )}

                      <div>
                        <h4 className="font-bold text-slate-800">
                          {audit.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {audit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500">
                  No additional recommendations were returned by the audit.
                </p>
              )}
            </div>

            <div className="mt-8 rounded-2xl bg-[#071426] p-8 text-center text-white">
              <h3 className="text-2xl font-bold">
                Need Professional SEO Support?
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-slate-300">
                Let KIDIWEBTECH help improve your website's search visibility,
                technical SEO and organic growth.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold transition hover:bg-cyan-500"
              >
                Get SEO Consultation
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-5 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-black md:text-4xl">
            Improve Your Website SEO Today
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            A website audit is a useful starting point for understanding
            performance and SEO opportunities. Use the report to plan your next
            improvements.
          </p>
          <Link
            href="/seo-services"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
          >
            Explore SEO Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
