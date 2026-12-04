import { NextResponse } from "next/server";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

export const runtime = "nodejs";

// Basic per-instance rate limit.
// For production, use a shared store such as Redis.
const requests = new Map();
const RATE_LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

function isPrivateIPv4(ip) {
  const parts = ip.split(".").map(Number);

  if (
    parts.length !== 4 ||
    parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)
  ) {
    return true;
  }

  const [a, b] = parts;

  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 0) ||
    (a === 192 && b === 168) ||
    (a === 198 && (b === 18 || b === 19))
  );
}

function isPrivateIPv6(ip) {
  const value = ip.toLowerCase().split("%")[0];

  // Allow only global-unicast IPv6 addresses (2000::/3).
  const first = parseInt(value.split(":")[0] || "0", 16);

  if (!Number.isFinite(first) || first < 0x2000 || first > 0x3fff) {
    return true;
  }

  return (
    value.startsWith("2001:db8:") ||
    value.startsWith("2001:10:") ||
    value.startsWith("2001:20:")
  );
}

async function validateWebsiteUrl(value) {
  let parsed;

  try {
    parsed = new URL(value);
  } catch {
    throw new Error("Please enter a valid website URL.");
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Only HTTP and HTTPS websites are supported.");
  }

  if (parsed.username || parsed.password) {
    throw new Error("Website URLs cannot contain login credentials.");
  }

  if (parsed.port && !["80", "443"].includes(parsed.port)) {
    throw new Error("Custom website ports are not supported.");
  }

  const hostname = parsed.hostname.toLowerCase();

  if (
    !hostname ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    hostname.endsWith(".test") ||
    hostname.endsWith(".invalid") ||
    hostname.endsWith(".example")
  ) {
    throw new Error("Please enter a publicly accessible website.");
  }

  // Reject IP-literal URLs. Use a public domain name instead.
  if (isIP(hostname)) {
    throw new Error(
      "Please enter a public domain name instead of an IP address.",
    );
  }

  let addresses;

  try {
    addresses = await lookup(hostname, { all: true, verbatim: true });
  } catch {
    throw new Error("The website domain could not be resolved.");
  }

  if (!addresses.length) {
    throw new Error("The website domain could not be resolved.");
  }

  // Reject domains that resolve to private or non-public IP addresses.
  for (const entry of addresses) {
    const privateAddress =
      entry.family === 4
        ? isPrivateIPv4(entry.address)
        : isPrivateIPv6(entry.address);

    if (privateAddress) {
      throw new Error("This website address is not publicly accessible.");
    }
  }

  parsed.hash = "";

  return parsed.toString();
}

function checkRateLimit(ip) {
  const now = Date.now();
  const previous = requests.get(ip);

  if (!previous || now - previous.start > WINDOW_MS) {
    requests.set(ip, { start: now, count: 1 });
    return true;
  }

  if (previous.count >= RATE_LIMIT) {
    return false;
  }

  previous.count += 1;
  return true;
}

export async function POST(request) {
  try {
    // Limit request body size.
    const contentLength = Number(request.headers.get("content-length") || 0);

    if (contentLength > 2048) {
      return NextResponse.json(
        { error: "Request is too large." },
        { status: 413 },
      );
    }

    // Basic per-instance rate limiting.
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { error: "Audit limit reached. Please try again later." },
        { status: 429 },
      );
    }

    const body = await request.json();
    const inputUrl = body?.url;

    if (typeof inputUrl !== "string" || inputUrl.length > 2048) {
      return NextResponse.json(
        { error: "Please provide a valid website URL." },
        { status: 400 },
      );
    }

    const websiteUrl = await validateWebsiteUrl(inputUrl.trim());

    const apiKey = process.env.PAGESPEED_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "SEO audit service is not configured." },
        { status: 500 },
      );
    }

    const categories = [
      "performance",
      "seo",
      "accessibility",
      "best-practices",
    ];

    const params = new URLSearchParams({
      url: websiteUrl,
      key: apiKey,
      strategy: "mobile",
    });

    categories.forEach((category) => {
      params.append("category", category);
    });

    const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params.toString()}`;

    const response = await fetch(apiUrl, {
      method: "GET",
      cache: "no-store",
      signal: AbortSignal.timeout(60000),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("PageSpeed API error:", data);

      return NextResponse.json(
        {
          error:
            data?.error?.message ||
            "Google PageSpeed could not analyze this website.",
        },
        { status: response.status === 429 ? 429 : 502 },
      );
    }

    const lighthouse = data.lighthouseResult;

    if (!lighthouse?.categories || !lighthouse?.audits) {
      return NextResponse.json(
        { error: "No audit results were returned for this website." },
        { status: 502 },
      );
    }

    const categoryScores = lighthouse.categories;

    const getScore = (key) => {
      const score = categoryScores[key]?.score;

      return typeof score === "number" ? Math.round(score * 100) : 0;
    };

    // Collect failed and informative Lighthouse audits.
    const audits = Object.values(lighthouse.audits)
      .filter((audit) => {
        return (
          audit.score !== null &&
          audit.score !== undefined &&
          audit.score < 1 &&
          !["notApplicable", "manual", "informative", "error"].includes(
            audit.scoreDisplayMode,
          )
        );
      })
      .sort((a, b) => {
        return (a.score ?? 1) - (b.score ?? 1);
      })
      .slice(0, 15)
      .map((audit) => ({
        title: audit.title,
        description:
          audit.description?.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1") || "",
        score: audit.score,
      }));

    return NextResponse.json({
      success: true,
      url: websiteUrl,
      strategy: "mobile",
      scores: {
        performance: getScore("performance"),
        seo: getScore("seo"),
        accessibility: getScore("accessibility"),
        bestPractices: getScore("best-practices"),
      },
      audits,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("SEO audit error:", error);

    if (error.name === "TimeoutError" || error.name === "AbortError") {
      return NextResponse.json(
        { error: "The audit timed out. Please try again." },
        { status: 504 },
      );
    }

    return NextResponse.json(
      { error: error.message || "Unable to complete the SEO audit." },
      { status: 400 },
    );
  }
}
