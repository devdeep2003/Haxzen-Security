"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";

const fieldClass = "field";

/**
 * The service menu was closed in the screenshot.
 * These options match the services already on the site and can be replaced.
 */
const services = [
  "Web Application Pentesting",
  "API Pentesting",
  "Network Pentesting",
  "Security Review",
];

/**
 * Contact page from the Get in Touch screenshots.
 * Submit checks the required fields, then keeps the enquiry in this browser.
 * Nothing is stored or emailed until the form is connected.
 */
export function ContactEnquiry() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  }

  return (
    <section className="bg-night text-ink">
      <Container className="py-16 md:py-24">
        <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Get in Touch</h1>
            <h2 className="mt-12 text-xl font-bold">Email</h2>
            <a href="mailto:security@haxzen.com" className="mt-2 block text-sm text-white/70">
              security@haxzen.com
            </a>
            <h2 className="mt-8 text-xl font-bold">Headquarters</h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-white/70">
              123 Cybernetic Way, Silicon Valley, CA 94025
            </p>
          </div>

          <form onSubmit={onSubmit} className="glass max-w-xl rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First Name *">
                <input name="firstName" required autoComplete="given-name" className={fieldClass} />
              </Field>
              <Field label="Last Name *">
                <input name="lastName" required autoComplete="family-name" className={fieldClass} />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Business Email *">
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="email@company.com"
                  className={fieldClass}
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Company Name *">
                <input name="company" required autoComplete="organization" className={fieldClass} />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Service Required *">
                <span className="relative block">
                  <select name="service" required defaultValue="" className={`${fieldClass} appearance-none`}>
                    <option value="" disabled />
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <ChevronIcon />
                </span>
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Application URL">
                <input
                  name="url"
                  type="url"
                  placeholder="https://api.example.com"
                  className={fieldClass}
                />
              </Field>
              <p className="mt-2 text-xs text-white/55">
                Please provide the target URL for the scope of assessment (optional).
              </p>
            </div>

            <div className="mt-5">
              <Field label="Additional Information">
                <textarea
                  name="details"
                  rows={4}
                  placeholder="Please describe your technical requirements or specific concerns."
                  className={fieldClass}
                />
              </Field>
              <p className="mt-2 text-xs leading-5 text-white/55">
                Include details regarding environment access, compliance requirements, or preferred
                testing windows.
              </p>
            </div>

            <label className="mt-6 flex items-start gap-3 text-sm leading-6 font-medium">
              <input
                name="authorized"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 shrink-0 accent-white"
              />
              <span>
                I confirm that I am authorized to request security testing for the specified assets
                and agree to the consultancy terms of engagement. *
              </span>
            </label>

            <button
              type="submit"
              className="mt-6 w-full rounded-md bg-[#0077ee] py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_10px_28px_rgba(0,119,238,0.35)] transition hover:bg-[#0066d6]"
            >
              Submit Enquiry
            </button>

            {submitted ? (
              <p className="mt-4 text-sm text-white/70" role="status">
                Thank you. Your enquiry is held in this browser only and is not sent yet.
              </p>
            ) : null}
          </form>
        </div>
      </Container>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-white/55"
      fill="none"
      aria-hidden
    >
      <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
