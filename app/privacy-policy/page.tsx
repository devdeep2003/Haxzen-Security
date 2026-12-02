import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Haxzen collects, uses, and safeguards personal information for cybersecurity consultancy services.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument title="Privacy Policy">
      <p>
        At HAXZEN.SECURITY, we are committed to protecting the integrity of your digital assets.
        This policy outlines how we collect, use, and safeguard your personal information when you
        engage with our cybersecurity consultancy services.
      </p>
      <p>
        We collect information necessary for our penetration testing and security assessments,
        including your full name, business email address, company name, and service requirements.
        This data is used exclusively to provide professional reports and remediation guidance.
      </p>
      <p>
        Your data is processed in accordance with strict cybersecurity protocols. We use it to
        validate vulnerabilities, conduct manual testing, and communicate findings. We do not share
        your information with third parties without your explicit authorization.
      </p>
      <p>
        We implement advanced encryption and secure server environments to ensure your data remains
        confidential. HAXZEN.SECURITY adheres to international data protection standards to maintain
        the highest level of defense for our clients.
      </p>
      <p>
        If you have any questions regarding this policy, please contact us at{" "}
        <a href="mailto:security@haxzen.security" className="hover:underline">
          security@haxzen.security
        </a>
        . We are dedicated to providing transparent and professional security services for every
        organization we serve.
      </p>
    </LegalDocument>
  );
}
