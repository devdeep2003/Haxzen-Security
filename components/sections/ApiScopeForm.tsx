"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";

const fieldClass = "field";

/**
 * OpenAPI, Swagger, and Postman files are JSON or YAML. PDFs are named in the screenshot.
 * Other types are rejected in the browser. Nothing is uploaded.
 */
const allowedExtensions = ["json", "yaml", "yml", "pdf"];

const countryCodes = [
  { value: "+1", label: "US +1" },
  { value: "+44", label: "UK +44" },
  { value: "+91", label: "IN +91" },
  { value: "+61", label: "AU +61" },
  { value: "+49", label: "DE +49" },
  { value: "+971", label: "AE +971" },
  { value: "+65", label: "SG +65" },
];

/**
 * The screenshots show closed menus, not the option lists.
 * REST and GraphQL are named on this page. SOAP is already named on the Home API card.
 * Environment values match the Web App scope form. Authentication choices are the
 * methods implied by the "API keys" and authentication copy, and can be replaced.
 */
const apiTypes = ["REST", "GraphQL", "SOAP"];
const authMethods = ["API Key", "Bearer Token", "Basic Authentication", "OAuth 2.0"];
const environments = ["Production", "Staging"];

type SelectedFile = {
  id: string;
  name: string;
};

/**
 * Centered API scope form. WebAppScopeForm is a two-column web-app form
 * with different fields, so it is not reused.
 * Answers and chosen files stay in the browser. Nothing is stored yet.
 */
export function ApiScopeForm() {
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
      rejected ? "Please upload OpenAPI/Swagger, Postman collections, or PDFs only." : "",
    );
    setFiles((current) => {
      const known = new Set(current.map((file) => file.id));
      return [...current, ...accepted.filter((file) => !known.has(file.id))];
    });
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  }

  return (
    <section id="api-scope" className="py-16 text-ink md:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Define Your API Testing Scope
          </h2>
          <div className="mx-auto mt-5 h-[3px] w-16 bg-[#e23b3b]" />
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted md:text-base">
            Share your objectives, target endpoints and authentication details.
            Attach any scope documents, and our team will review your submission
            and follow up with a tailored engagement plan.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="glass mx-auto mt-10 max-w-4xl rounded-3xl p-6 sm:p-8"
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
            <Field label="Work Email *">
              <input name="email" type="email" required autoComplete="email" className={fieldClass} />
            </Field>
          </div>

          <div className="mt-4">
            <Field label="Company *">
              <input name="company" required autoComplete="organization" className={fieldClass} />
            </Field>
          </div>

          <div className="mt-4">
            <span className="mb-1.5 block text-xs text-muted">Phone</span>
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
                autoComplete="tel"
                aria-label="Phone number"
                className="w-full bg-transparent px-3 py-2.5 text-sm text-ink outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <Field label="Testing Objectives *">
              <textarea
                name="objectives"
                required
                rows={4}
                placeholder="Describe your primary goals for this assessment"
                className={fieldClass}
              />
            </Field>
          </div>

          <div className="mt-4">
            <SelectField label="API Type *" name="apiType" options={apiTypes} required />
          </div>

          <div className="mt-4">
            <Field label="Target Endpoints / Base URLs *">
              <textarea
                name="endpoints"
                required
                rows={4}
                placeholder="List all endpoints or base URLs in scope"
                className={fieldClass}
              />
            </Field>
          </div>

          <div className="mt-4">
            <Field label="Number of Endpoints">
              <input name="endpointCount" inputMode="numeric" className={fieldClass} />
            </Field>
          </div>

          <div className="mt-4">
            <SelectField
              label="Authentication Method *"
              name="authMethod"
              options={authMethods}
              required
            />
          </div>

          <div className="mt-4">
            <Field label="Authentication Details / Test Credentials Notes">
              <textarea
                name="authNotes"
                rows={4}
                placeholder="Provide details on how to authenticate or any specific test account info"
                className={fieldClass}
              />
            </Field>
          </div>

          <div className="mt-4">
            <SelectField
              label="Testing Environment *"
              name="environment"
              options={environments}
              required
            />
          </div>

          <div className="mt-4">
            <Field label="Preferred Start Date">
              <input name="startDate" type="date" className={`${fieldClass} [color-scheme:dark]`} />
            </Field>
          </div>

          <div className="mt-5">
            <p className="text-xs text-muted">Scope Documents</p>
            <label className="mt-2 inline-flex cursor-pointer items-center gap-2 bg-[#0077ee] px-3 py-2 text-sm font-semibold text-white">
              + Upload Files
              <input
                type="file"
                className="sr-only"
                multiple
                accept=".json,.yaml,.yml,.pdf"
                onChange={(event) => {
                  onFilesSelected(event.target.files);
                  event.target.value = "";
                }}
              />
            </label>
            <p className="mt-2 text-xs leading-5 text-white/55">
              Please upload OpenAPI/Swagger, Postman collections, or PDFs only.
            </p>
            {fileMessage ? (
              <p className="mt-2 text-xs text-[#ff8a8a]" role="status">
                {fileMessage}
              </p>
            ) : null}
            {files.length > 0 ? (
              <ul className="mt-3 space-y-1 text-left text-sm text-ink">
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
            <p className="mt-4 text-center text-sm text-white/70" role="status">
              Thank you. Your scope details are held in this browser only and are
              not sent yet.
            </p>
          ) : null}
        </form>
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
    <label className="block text-left">
      <span className="mb-1.5 block text-xs text-muted">{label}</span>
      {children}
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block text-left">
      <span className="mb-1.5 block text-xs text-muted">{label}</span>
      <span className="relative block">
        <select
          name={name}
          required={required}
          defaultValue=""
          className={`${fieldClass} appearance-none pr-10`}
        >
          <option value="" disabled>
            {" "}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronIcon />
      </span>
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

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-white/55" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M4 12h16M12 4c2.2 2.4 2.2 13.6 0 16M12 4c-2.2 2.4-2.2 13.6 0 16"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
