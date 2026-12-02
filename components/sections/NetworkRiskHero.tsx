import Image from "next/image";
import { RiskBanner } from "@/components/sections/RiskBanner";

/**
 * Network Pentesting banner. Reuses RiskBanner from the API page.
 * The photograph fills the same rounded frame.
 */
export function NetworkRiskHero() {
  return (
    <RiskBanner
      title="Network Security Risks"
      caption="HAXZEN.SECURITY identifies and neutralizes critical network vulnerabilities. We protect your infrastructure through meticulous manual testing and professional vulnerability validation, ensuring every defense counts."
    >
      <Image
        src="/images/network-ops.jpg"
        alt="A dark network map with teal connections between servers"
        fill
        className="object-cover"
        sizes="100vw"
      />
    </RiskBanner>
  );
}
