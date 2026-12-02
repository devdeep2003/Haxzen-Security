import type { Metadata } from "next";
import { ConsultBand } from "@/components/sections/ConsultBand";
import { RemediationGrid } from "@/components/sections/RemediationGrid";
import { VerifiedFindings } from "@/components/sections/VerifiedFindings";
import { WhyHero } from "@/components/sections/WhyHero";

export const metadata: Metadata = {
  title: "Why Choose Haxzen",
  description:
    "Expert manual testing, verified findings, and practical remediation guidance from Haxzen.",
};

export default function WhyChooseHaxzenPage() {
  return (
    <>
      <WhyHero
        eyebrow="WHY CHOOSE HAXZEN.SECURITY"
        title="Expert manual testing, not automated guesswork"
        description="Our specialists test your systems by hand, the way real attackers would. Every finding is verified before it reaches your report, and each one comes with practical remediation guidance your team can act on."
      />
      <VerifiedFindings
        eyebrow="VERIFIED FINDINGS"
        title="Signal, not noise."
        description="Every issue we report is manually confirmed, so your team spends time fixing real risk instead of chasing false positives."
        items={[
          {
            icon: "check",
            title: "Manually Reproduced",
            body: "Scanner output is a starting point. Our testers reproduce each vulnerability by hand before it reaches your report.",
          },
          {
            icon: "target",
            title: "Proof of Impact",
            body: "Findings include clear evidence and reproduction steps, showing exactly how an issue can be exploited.",
          },
          {
            icon: "alert",
            title: "Risk-Ranked Results",
            body: "Each finding is rated by real-world severity, so you can prioritize the fixes that matter most.",
          },
        ]}
      />
      <RemediationGrid
        title="Actionable Remediation"
        description="Every finding comes with clear, prioritized guidance so your team can fix vulnerabilities fast and with confidence."
        items={[
          {
            icon: "stack",
            title: "Prioritized by Risk",
            body: "Findings are ranked by real-world impact so you fix what matters most first.",
          },
          {
            icon: "stream",
            title: "Step-by-Step Fixes",
            body: "Clear, practical remediation steps your developers can act on immediately.",
          },
          {
            icon: "evidence",
            title: "Verified Evidence",
            body: "Each issue is manually confirmed with reproducible proof, so no time is wasted on false positives.",
          },
          {
            icon: "shield",
            title: "Fix Validation",
            body: "Guidance to help you confirm that remediations close the gap and stay effective.",
          },
        ]}
      />
      <ConsultBand
        title="Ready to Put Your Defenses to the Test?"
        description="Talk to HAXZEN.SECURITY about expert manual testing, verified findings, and practical remediation guidance tailored to your environment."
        actionLabel="Request a Consultation"
        actionHref="/contact-us"
      />
    </>
  );
}
