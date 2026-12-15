import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { products } from "@/data/products";

export const runtime = "nodejs";

type Payload = {
  fullName?: unknown;
  companyName?: unknown;
  email?: unknown;
  country?: unknown;
  phone?: unknown;
  productInterest?: unknown;
  quantity?: unknown;
  message?: unknown;
  website?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory rate limiter (best-effort; resets on server restart).
const RATE_LIMIT = 8;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function describeInterest(value: string): string {
  if (value === "quote") return "Request a Quote — general";
  if (value === "general") return "General Inquiry";
  if (value === "custom-processing") return "Custom Processing / Fabrication";
  if (value.startsWith("product:")) {
    const slug = value.slice("product:".length);
    const p = products.find((x) => x.slug === slug);
    return p ? `${p.name} (${p.chineseName}) — ${p.categoryName}` : "Product inquiry";
  }
  if (value.startsWith("category:")) {
    const slug = value.slice("category:".length);
    const label = products.find((x) => x.category === slug)?.categoryName;
    return label ? `${label} — whole category` : "Category inquiry";
  }
  return value;
}

function makeReference(): string {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BT-${ymd}-${rand}`;
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept and discard bot submissions.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, reference: "BT-RECEIVED" });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many inquiries from this connection. Please wait a few minutes or call our service hotline." },
      { status: 429 },
    );
  }

  const values = {
    fullName: str(body.fullName, 120),
    companyName: str(body.companyName, 160),
    email: str(body.email, 160),
    country: str(body.country, 80),
    phone: str(body.phone, 60),
    productInterest: str(body.productInterest, 160),
    quantity: str(body.quantity, 160),
    message: str(body.message, 4000),
  };

  const errors: Record<string, string> = {};
  if (values.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.country.length < 2) errors.country = "Please enter your country.";
  if (!values.productInterest) errors.productInterest = "Please select a product interest.";
  if (values.message.length < 10) errors.message = "Please provide at least 10 characters about your requirement.";

  if (Object.keys(errors).length) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields and try again.", errors },
      { status: 400 },
    );
  }

  const reference = makeReference();
  const record = {
    reference,
    receivedAt: new Date().toISOString(),
    ...values,
    productInterestLabel: describeInterest(values.productInterest),
  };

  // 1) Persist locally as a JSON line (works in local/VPS deployments with a writable disk).
  try {
    const dir = path.join(process.cwd(), "data", "inquiries");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, "inquiries.jsonl"), JSON.stringify(record) + "\n", "utf8");
  } catch (err) {
    console.error("[inquiry] Failed to persist inquiry locally:", err);
  }

  console.info(`[inquiry] ${reference} — ${values.fullName} <${values.email}> — ${record.productInterestLabel}`);

  // 2) Optional webhook / CRM forwarding.
  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6000);
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        signal: controller.signal,
      }).finally(() => clearTimeout(timer));
    } catch (err) {
      console.error("[inquiry] Webhook forwarding failed:", err);
    }
  }

  return NextResponse.json({ ok: true, reference });
}
