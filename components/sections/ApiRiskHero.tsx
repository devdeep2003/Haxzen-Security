import Image from "next/image";
import { RiskBanner } from "@/components/sections/RiskBanner";

/**
 * API Pentesting banner. The shell is RiskBanner.
 * The photograph fills the rounded frame behind the caption.
 */
export function ApiRiskHero() {
  return (
    <RiskBanner
      title="API Security Risks"
      caption="HAXZEN.SECURITY identifies and neutralizes critical API vulnerabilities. We protect your data interfaces through meticulous manual testing and professional vulnerability validation, ensuring every defense counts."
    >
      <Image
        src="/images/api-testing.jpg"
        alt="Glowing nodes suggesting connected application interfaces"
        fill
        className="object-cover"
        sizes="100vw"
      />
    </RiskBanner>
  );
}
