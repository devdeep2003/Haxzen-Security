"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";

const fieldClass = "field";

/**
 * Documents, images, and archives named on the screenshot.
 * Other file types are rejected in the browser. Nothing is uploaded.
 */
const allowedExtensions = ["pdf", "doc", "docx", "png", "jpg", "jpeg", "zip"];

const countryCodes = [
  { value: "+1", label: "US +1" },
  { value: "+44", label: "UK +44" },
  { value: "+91", label: "IN +91" },
  { value: "+61", label: "AU +61" },
  { value: "+49", label: "DE +49" },
  { value: "+971", label: "AE +971" },
  { value: "+65", label: "SG +65" },
];

type SelectedFile = {
  id: string;
  name: string;
};

/**
 * Scope form from the Web App Pentesting screenshots.
 * `files` and `submitted` live in the browser only.
 * Submit checks the required fields, then shows a confirmation.
 * Answers are not stored or emailed. That connection comes after the UI is approved.
 */
export function WebAppScopeForm() {
  const [dialCode, setDialCode] = useState("");
  const [files, setFiles] = useState<SelectedFile[]>([]);
  const [fileMessage, setFileMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function onFilesSelected(fileList: FileList | null) {
    if (!fileList) return;

    const accepted: SelectedFile[] = [];
    let rejected = false;

    Array.from(fileList).forEach((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (!allowedExtensions.includes(extension)) {
        rejected = true;
        return;
      }
      accepted.push({ id: `${file.name}-${file.size}`, name: file.name });
    });

    setFileMessage(
      rejected ? "Please upload documents, images, or archives only." : "",
    );
    setFiles((current) => {
      const known = new Set(current.map((file) => file.id));
      return [...current, ...accepted.filter((file) => !known.has(file.id))];
    });
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    // The browser blocks submit until required fields, email, and URL are valid.
    if (!form.reportValidity()) return;

    setSubmitted(true);
  }

  return (
    <section id="scope" className="py-16 text-ink md:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <h1 className="max-w-sm text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Define your scope. We’ll map the attack surface.
            </h1>
            <div className="mt-6 h-[3px] w-16 bg-[#e23b3b]" />
            <p className="mt-6 max-w-md text-sm leading-7 text-muted md:text-base">
              Share your web application scope details and upload any supporting
              documentation. Our team reviews every submission to plan a tailored
              security assessment.
            </p>
          </div>

          <form
            onSubmit={onSubmit}
            className="glass rounded-3xl p-6 sm:p-8"
            noValidate={false}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First Name *">
                <input name="firstName" required autoComplete="given-name" className={fieldClass} />
              </Field>
              <Field label="Last Name *">
                <input name="lastName" required autoComplete="family-name" className={fieldClass} />
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Company *">
                <input name="company" required autoComplete="organization" className={fieldClass} />
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Work Email *">
                <input name="email" type="email" required autoComplete="email" className={fieldClass} />
              </Field>
            </div>

            <div className="mt-4">
              <span className="mb-1.5 block text-xs text-muted">Phone *</span>
              <div className="flex overflow-hidden rounded-lg border border-heading/20 bg-black/35 focus-within:border-heading focus-within:shadow-[0_0_0_3px_rgba(0,132,255,0.18)]">
                <label className="relative flex items-center gap-1 border-r border-neutral-700 pr-7 pl-2">
                  <GlobeIcon />
                  <select
                    name="dialCode"
                    aria-label="Country code"
                    value={dialCode}
                    onChange={(event) => setDialCode(event.target.value)}
                    className="w-[4.5rem] appearance-none bg-transparent py-2.5 text-sm text-ink outline-none"
                  >
                    <option value=""> </option>
                    {countryCodes.map((country) => (
                      <option key={country.value} value={country.value}>
                        {country.label}
                      </option>
                    ))}
                  </select>
                  <ChevronIcon />
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  aria-label="Phone number"
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-ink outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <Field label="Target Application URL *">
                <input
                  name="targetUrl"
                  type="url"
                  required
                  placeholder="https://example.com"
                  className={fieldClass}
                />
              </Field>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2 text-xs text-muted">Environment *</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <Radio name="environment" value="Production" label="Production" />
                <Radio name="environment" value="Staging" label="Staging" />
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="mb-2 text-xs text-muted">Testing Type *</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                <Radio name="testingType" value="Black Box" label="Black Box" />
                <Radio name="testingType" value="Grey Box" label="Grey Box" />
                <Radio name="testingType" value="White Box" label="White Box" />
              </div>
            </fieldset>

            <div className="mt-5">
              <Field label="In-scope Items *">
                <textarea
                  name="inScope"
                  required
                  rows={4}
                  placeholder="List specific modules, endpoints, or features to be tested"
                  className={fieldClass}
                />
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Out-of-scope Items">
                <textarea
                  name="outOfScope"
                  rows={3}
                  placeholder="List any restricted areas or third-party services"
                  className={fieldClass}
                />
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Preferred Testing Window">
                <input
                  name="testingWindow"
                  placeholder="e.g., Oct 1st - Oct 15th"
                  className={fieldClass}
                />
              </Field>
            </div>

            <div className="mt-5">
              <p className="text-xs text-muted">Scope Documents</p>
              <label className="mt-2 inline-flex h-10 w-12 cursor-pointer items-center justify-center bg-[#0077ee] text-2xl leading-none font-medium text-white">
                +
                <input
                  type="file"
                  className="sr-only"
                  multiple
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip"
                  onChange={(event) => {
                    onFilesSelected(event.target.files);
                    event.target.value = "";
                  }}
                />
              </label>
              <p className="mt-2 text-xs leading-5 text-white/55">
                Upload API docs, architecture diagrams, or other relevant files.
              </p>
              <p className="text-xs leading-5 text-white/55">
                Please upload documents, images, or archives only.
              </p>
              {fileMessage ? (
                <p className="mt-2 text-xs text-[#ff8a8a]" role="status">
                  {fileMessage}
                </p>
              ) : null}
              {files.length > 0 ? (
                <ul className="mt-3 space-y-1 text-sm text-ink">
                  {files.map((file) => (
                    <li key={file.id} className="flex items-center justify-between gap-3">
                      <span className="truncate">{file.name}</span>
                      <button
                        type="button"
                        className="shrink-0 text-xs text-white/55 underline"
                        onClick={() =>
                          setFiles((current) => current.filter((item) => item.id !== file.id))
                        }
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="mt-4">
              <Field label="Additional Notes">
                <textarea name="notes" rows={4} className={fieldClass} />
              </Field>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-md bg-[#0077ee] py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_10px_28px_rgba(0,119,238,0.35)] transition hover:bg-[#0066d6]"
            >
              Submit Scope
            </button>

            {submitted ? (
              <p className="mt-4 text-sm text-white/70" role="status">
                Thank you. Your scope details are held in this browser only and
                are not sent yet.
              </p>
            ) : null}
          </form>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs text-muted">{label}</span>
      {children}
    </label>
  );
}

function Radio({
  name,
  value,
  label,
}: {
  name: string;
  value: string;
  label: string;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-ink">
      <input
        type="radio"
        name={name}
        value={value}
        required
        className="h-4 w-4 accent-white"
      />
      {label}
    </label>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="pointer-events-none absolute right-2 h-4 w-4 text-white/55"
      fill="none"
      aria-hidden
    >
      <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-white/55" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 12h16M12 4c2.2 2.4 2.2 13.6 0 16M12 4c-2.2 2.4-2.2 13.6 0 16" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
