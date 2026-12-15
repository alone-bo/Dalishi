"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { categories, getProductBySlug, products } from "@/data/products";
import { contact } from "@/data/company";

type FormValues = {
  fullName: string;
  companyName: string;
  email: string;
  country: string;
  phone: string;
  productInterest: string;
  quantity: string;
  message: string;
  website: string; // honeypot
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY: FormValues = {
  fullName: "",
  companyName: "",
  email: "",
  country: "",
  phone: "",
  productInterest: "",
  quantity: "",
  message: "",
  website: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email address, e.g. name@company.com.";
  if (values.country.trim().length < 2) errors.country = "Please enter your country.";
  if (!values.productInterest.trim()) errors.productInterest = "Please select a product interest.";
  if (values.message.trim().length < 10) errors.message = "Please tell us a little more about your requirement (at least 10 characters).";
  if (values.phone.trim() && values.phone.trim().length > 40) errors.phone = "Phone number is too long.";
  if (values.message.length > 4000) errors.message = "Message is too long — please keep it under 4,000 characters.";
  return errors;
}

export default function InquiryForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");
  const [prefilled, setPrefilled] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const initialized = useRef(false);

  // Prefill from deep links such as /contact?product=angola-black-granite or ?intent=quote
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const productSlug = searchParams.get("product");
    const intent = searchParams.get("intent");
    if (productSlug) {
      const p = getProductBySlug(productSlug);
      if (p) {
        setValues((v) => ({ ...v, productInterest: `product:${p.slug}` }));
        setPrefilled(p.name);
      }
    } else if (intent === "quote") {
      setValues((v) => ({ ...v, productInterest: "quote", message: "I would like a quotation for the following stone requirement:\n\n" }));
    }
  }, [searchParams]);

  const productGroups = useMemo(
    () =>
      categories.map((cat) => ({
        label: cat.name,
        options: products.filter((p) => p.category === cat.slug),
      })),
    [],
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === "error") setStatus("idle");
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    const field = name as keyof FormValues;
    if (field === "website") return;
    const fieldErrors = validate(values);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      const firstKey = Object.keys(nextErrors)[0];
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
      el?.focus();
      return;
    }
    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reference?: string;
        message?: string;
        errors?: FormErrors;
      };
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message || "We could not send your inquiry. Please try again or call our service hotline.");
        setStatus("error");
        return;
      }
      setReference(data.reference || "");
      setStatus("success");
      setValues(EMPTY);
      window.requestAnimationFrame(() => {
        document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch {
      setServerError("Network error — please check your connection and try again, or call our service hotline.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex h-full flex-col justify-center border border-ink/10 bg-paper p-8 md:p-12" role="status" aria-live="polite">
        <CheckCircle2 size={40} strokeWidth={1.3} className="text-brass" aria-hidden />
        <h3 className="mt-6 font-display text-[clamp(2rem,3vw,2.8rem)] leading-[1.05]">Thank you — your inquiry has been received.</h3>
        <p className="mt-4 max-w-lg leading-relaxed text-ink/65">
          Our team will review your requirements and get back to you at the email address you provided. If your inquiry
          is urgent, please call our service hotline.
        </p>
        {reference ? (
          <p className="mt-6 inline-flex w-fit items-center gap-2 border border-ink/15 bg-paper-deep/60 px-4 py-2.5 text-sm">
            <span className="text-[0.66rem] font-semibold tracking-[0.16em] text-ink/45 uppercase">Reference</span>
            <span className="font-semibold">{reference}</span>
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setPrefilled(null);
              window.requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("[name=fullName]")?.focus());
            }}
            className="btn btn-dark"
          >
            Send another inquiry
          </button>
          <a href={contact.phoneHref} className="btn btn-outline">
            Call {contact.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="border border-ink/10 bg-[#fbfaf7] p-6 sm:p-8 md:p-10"
      aria-label="Send an inquiry to BaoTian"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow eyebrow-no-line">Inquiry Form</p>
          <h3 className="mt-3 font-display text-[2rem] leading-tight md:text-[2.4rem]">Tell us what you need.</h3>
        </div>
        {prefilled ? (
          <p className="border border-brass/40 bg-brass/10 px-3 py-2 text-xs text-ink/75">
            Product interest: <span className="font-semibold">{prefilled}</span>
          </p>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink/55">
        Fields marked <span aria-hidden className="text-[#a4432f]">*</span> are required. We use your details only to
        respond to this inquiry.
      </p>

      {status === "error" ? (
        <div role="alert" className="mt-6 border border-[#a4432f]/40 bg-[#a4432f]/8 px-4 py-3 text-sm text-[#8b3524]">
          {serverError}
        </div>
      ) : null}

      {/* Honeypot (hidden from humans, visible to naive bots) */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
      </div>

      <div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="field-label">
            Full Name <span className="text-[#a4432f]" aria-hidden>*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className="field-input"
            placeholder="Your name"
          />
          {errors.fullName ? <p id="fullName-error" className="field-error">{errors.fullName}</p> : null}
        </div>

        <div>
          <label htmlFor="companyName" className="field-label">
            Company Name <span className="font-normal normal-case tracking-normal text-ink/40">(optional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={values.companyName}
            onChange={handleChange}
            onBlur={handleBlur}
            className="field-input"
            placeholder="Company or studio"
          />
        </div>

        <div>
          <label htmlFor="email" className="field-label">
            Email Address <span className="text-[#a4432f]" aria-hidden>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="field-input"
            placeholder="name@company.com"
          />
          {errors.email ? <p id="email-error" className="field-error">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="country" className="field-label">
            Country <span className="text-[#a4432f]" aria-hidden>*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            autoComplete="country-name"
            required
            value={values.country}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? "country-error" : undefined}
            className="field-input"
            placeholder="e.g. United States, UAE, Germany"
          />
          {errors.country ? <p id="country-error" className="field-error">{errors.country}</p> : null}
        </div>

        <div>
          <label htmlFor="phone" className="field-label">
            Phone / WhatsApp <span className="font-normal normal-case tracking-normal text-ink/40">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className="field-input"
            placeholder="Include country code, e.g. +1 …"
          />
          {errors.phone ? <p id="phone-error" className="field-error">{errors.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="quantity" className="field-label">
            Estimated Quantity <span className="font-normal normal-case tracking-normal text-ink/40">(optional)</span>
          </label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            value={values.quantity}
            onChange={handleChange}
            onBlur={handleBlur}
            className="field-input"
            placeholder="e.g. 300 m², 2 slabs, 1 lobby floor"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="productInterest" className="field-label">
            Product Interest <span className="text-[#a4432f]" aria-hidden>*</span>
          </label>
          <select
            id="productInterest"
            name="productInterest"
            required
            value={values.productInterest}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.productInterest)}
            aria-describedby={errors.productInterest ? "productInterest-error" : undefined}
            className="field-input"
          >
            <option value="" disabled>
              Select a material, category or inquiry type…
            </option>
            <option value="quote">Request a Quote — general</option>
            <option value="general">General Inquiry</option>
            <option value="custom-processing">Custom Processing / Fabrication</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={`category:${cat.slug}`}>
                {cat.name} — whole category
              </option>
            ))}
            {productGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((p) => (
                  <option key={p.slug} value={`product:${p.slug}`}>
                    {p.name} ({p.chineseName})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {errors.productInterest ? <p id="productInterest-error" className="field-error">{errors.productInterest}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">
            Message <span className="text-[#a4432f]" aria-hidden>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : "message-hint"}
            className="field-input resize-y"
            placeholder="Tell us the stone, sizes, surface finish, application, destination port and timeline…"
          />
          {errors.message ? (
            <p id="message-error" className="field-error">{errors.message}</p>
          ) : (
            <p id="message-hint" className="mt-2 text-xs text-ink/45">
              Helpful details: project type, dimensions, finish, quantity and delivery destination.
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink/45">
          Prefer to talk? Call{" "}
          <a href={contact.phoneHref} className="font-semibold text-ink/75 underline underline-offset-2 hover:text-brass">
            {contact.phoneDisplay}
          </a>
          {" "}or read our{" "}
          <Link href="/credits" className="underline underline-offset-2 hover:text-brass">
            image credits
          </Link>
          .
        </p>
        <button type="submit" disabled={status === "submitting"} className="btn btn-dark disabled:cursor-not-allowed disabled:opacity-70">
          {status === "submitting" ? (
            <>
              <Loader2 size={15} strokeWidth={1.7} className="animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send Inquiry
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
