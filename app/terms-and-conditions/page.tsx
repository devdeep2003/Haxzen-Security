import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Haxzen cybersecurity consultancy, covering scope, client duties, confidentiality, liability, and governing law.",
};

const clauses = [
  {
    title: "1. Scope of Services",
    body: "HAXZEN.SECURITY provides professional penetration testing for web applications and APIs. Our services include manual vulnerability discovery, technical validation, and comprehensive remediation guidance. All assessments are conducted with a focus on meticulous defense strategies and high-end security protocols.",
  },
  {
    title: "2. Client Responsibilities",
    body: "Clients must provide accurate application URLs and authorization details. Unauthorized access attempts or attempts to exploit vulnerabilities discovered during testing will result in immediate termination of the engagement and potential legal action.",
  },
  {
    title: "3. Reporting and Confidentiality",
    body: "We deliver professional reports detailing findings and remediation steps. All technical data and vulnerability information obtained during testing is strictly confidential and subject to our Non-Disclosure Agreement (NDA).",
  },
  {
    title: "4. Limitation of Liability",
    body: "HAXZEN.SECURITY provides expert consultancy. We are not liable for indirect, incidental, or consequential damages arising from the use of our services. Our liability is limited to the fees paid for the specific engagement.",
  },
  {
    title: "5. Governing Law",
    body: "These terms are governed by and construed in accordance with the laws of the jurisdiction where the consultancy is registered. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in that jurisdiction.",
  },
];

export default function TermsPage() {
  return (
    <LegalDocument title="Terms of Service">
      <p>
        Welcome to HAXZEN.SECURITY. These Terms of Service govern your engagement with our
        cybersecurity consultancy services. By accessing our platform, you agree to be bound by
        these terms. If you do not agree, please refrain from using our services.
      </p>
      {clauses.map((clause) => (
        <section key={clause.title}>
          <h2 className="font-bold">{clause.title}</h2>
          <p className="mt-1">{clause.body}</p>
        </section>
      ))}
    </LegalDocument>
  );
}
