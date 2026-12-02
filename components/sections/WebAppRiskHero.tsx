import Image from "next/image";
import { RiskBanner } from "@/components/sections/RiskBanner";

/**
 * Web App Pentesting banner. The shell is RiskBanner, same as API and Network.
 * The photograph fills the rounded frame behind the caption.
 */
export function WebAppRiskHero() {
  return (
    <RiskBanner
      title="Web Application Security Risks"
      caption="HAXZEN.SECURITY identifies and neutralizes critical web application vulnerabilities. We protect your applications through meticulous manual testing and professional vulnerability validation, ensuring every defense counts."
    >
      <Image
        src="/images/web-testing.jpg"
        alt="Monitors on a dark desk used for web application testing"
        fill
        className="object-cover"
        sizes="100vw"
      />
    </RiskBanner>
  );
}
