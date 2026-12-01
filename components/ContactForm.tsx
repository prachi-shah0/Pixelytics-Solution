"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircleIcon, ArrowRightIcon, CheckCircleIcon } from "./Icons";
import { MagneticWrapper } from "./MotionPrimitives";

const SERVICE_OPTIONS = [
  "Website Development",
  "Custom Web Application",
  "AI Solutions & Automation",
  "Data Analytics",
  "API Integration",
  "Website Maintenance",
  "Not Sure Yet",
] as const;

const BUDGET_OPTIONS = [
  "Not decided yet",
  "Under ₹50,000 / Under $600",
  "₹50,000 – ₹1,50,000 / $600 – $1,800",
  "₹1,50,000 – ₹4,00,000 / $1,800 – $5,000",
  "Above ₹4,00,000 / Above $5,000",
];

const TIMELINE_OPTIONS = [
  "Flexible / Exploring options",
  "Within 2–4 weeks",
  "1–2 months",
  "2–3+ months",
];

type FormState = {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  budget: string;
  timeline: string;
  website: string; // Honeypot field for spam protection
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

function matchServiceOption(param: string | null): string {
  if (!param) return SERVICE_OPTIONS[0];
  const lower = param.toLowerCase();
  if (lower.includes("web app") || lower.includes("application")) {
    return "Custom Web Application";
  }
  if (lower.includes("ai")) return "AI Solutions & Automation";
  if (lower.includes("data") || lower.includes("analytics")) return "Data Analytics";
  if (lower.includes("api")) return "API Integration";
  if (lower.includes("maintenance")) return "Website Maintenance";
  if (lower.includes("website")) return "Website Development";
  return SERVICE_OPTIONS[0];
}

export default function ContactForm({
  initialService,
}: {
  initialService?: string | null;
}) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    service: matchServiceOption(initialService ?? null),
    description: "",
    budget: "",
    timeline: "",
    website: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "unconfigured"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({
        ...prev,
        service: matchServiceOption(initialService),
      }));
    }
  }, [initialService]);

  function validate(): FieldErrors {
    const nextErrors: FieldErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName =
        "Please enter your full name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.service) {
      nextErrors.service = "Please select a service.";
    }
    if (form.description.trim().length < 15) {
      nextErrors.description =
        "Please share a brief project description (at least 15 characters).";
    }
    if (form.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number or leave it blank.";
    }
    return nextErrors;
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    const endpoint = process.env.NEXT_PUBLIC_API_URL
      ? `${process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")}/api/contact`
      : "/api/contact";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json().catch(() => ({}));

      if (response.ok && payload.ok) {
        setStatus("success");
        setServerMessage(
          payload.message ||
            "Thank you for sharing your project details. Your enquiry has been submitted and we will review it shortly."
        );
        setForm({
          fullName: "",
          organization: "",
          email: "",
          phone: "",
          service: SERVICE_OPTIONS[0],
          description: "",
          budget: "",
          timeline: "",
          website: "",
        });
        setErrors({});
        return;
      }

      if (payload.configRequired) {
        setStatus("unconfigured");
        setServerMessage(
          payload.error ||
            "Email notifications are not yet configured in this environment. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and OWNER_EMAIL in .env.local to enable live submissions."
        );
        return;
      }

      setStatus("error");
      setServerMessage(
        payload.error ||
          "We could not send your enquiry right now. Please check your details and try again."
      );
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to reach the enquiry service. Please check your connection and try again."
      );
    }
  }

  const inputBase =
    "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-neutral-400 transition-colors focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/20";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-charcoal"
          >
            Full Name <span className="text-ember">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBase} ${
              errors.fullName ? "border-red-500" : "border-border-warm"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="organization"
            className="block text-sm font-medium text-charcoal"
          >
            Business or Organization{" "}
            <span className="font-normal text-neutral-grey">(optional)</span>
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            placeholder="Company or studio name"
            value={form.organization}
            onChange={(e) => updateField("organization", e.target.value)}
            className={`${inputBase} border-border-warm`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-charcoal"
          >
            Email Address <span className="text-ember">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${
              errors.email ? "border-red-500" : "border-border-warm"
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-charcoal"
          >
            Phone Number{" "}
            <span className="font-normal text-neutral-grey">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} ${
              errors.phone ? "border-red-500" : "border-border-warm"
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="service"
          className="block text-sm font-medium text-charcoal"
        >
          Service Required <span className="text-ember">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={(e) => updateField("service", e.target.value)}
          className={`${inputBase} border-border-warm`}
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-charcoal"
        >
          Brief Project Description <span className="text-ember">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          placeholder="Tell us what you want to create, what challenge you want to solve, or what workflow you want to improve..."
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          aria-invalid={Boolean(errors.description)}
          className={`${inputBase} resize-y ${
            errors.description ? "border-red-500" : "border-border-warm"
          }`}
        />
        {errors.description && (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            {errors.description}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="budget"
            className="block text-sm font-medium text-charcoal"
          >
            Estimated Budget{" "}
            <span className="font-normal text-neutral-grey">(optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            className={`${inputBase} border-border-warm`}
          >
            <option value="">Select estimated range</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="block text-sm font-medium text-charcoal"
          >
            Preferred Timeline{" "}
            <span className="font-normal text-neutral-grey">(optional)</span>
          </label>
          <select
            id="timeline"
            name="timeline"
            value={form.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            className={`${inputBase} border-border-warm`}
          >
            <option value="">Select preferred timeline</option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Status Messages */}
      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-ember/40 bg-ember-50 p-4 text-sm text-charcoal"
        >
          <CheckCircleIcon
            size={20}
            className="mt-0.5 shrink-0 text-ember-700"
          />
          <div>
            <p className="font-semibold text-charcoal">
              Enquiry Sent Successfully
            </p>
            <p className="mt-0.5 text-neutral-grey">{serverMessage}</p>
          </div>
        </div>
      )}

      {status === "unconfigured" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <AlertCircleIcon
            size={20}
            className="mt-0.5 shrink-0 text-amber-700"
          />
          <div>
            <p className="font-semibold">Email Service Configuration Required</p>
            <p className="mt-1 leading-relaxed">{serverMessage}</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircleIcon size={20} className="mt-0.5 shrink-0 text-red-600" />
          <div>
            <p className="font-semibold">Submission Could Not Be Completed</p>
            <p className="mt-0.5">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="pt-1">
        <MagneticWrapper strength={0.15} className="w-full sm:w-auto">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ember px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-ember/25 transition-all hover:bg-ember-700 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            <span>
              {status === "submitting"
                ? "Sending Enquiry..."
                : "Send Project Enquiry"}
            </span>
            {status !== "submitting" && (
              <ArrowRightIcon
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            )}
          </button>
        </MagneticWrapper>

        <p className="mt-4 text-xs leading-relaxed text-neutral-grey">
          We will use the information you provide to respond to your enquiry and
          discuss your project. See our{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-ember-700 underline decoration-ember/40 underline-offset-2 hover:text-ember"
          >
            Privacy Policy
          </Link>{" "}
          for further information.
        </p>
      </div>
    </form>
  );
}
