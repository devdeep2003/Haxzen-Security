import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SecurityStandards } from "@/components/sections/SecurityStandards";
import { ServiceOverview } from "@/components/sections/ServiceOverview";

export default function HomePage() {
  return (
    <>
      <Hero
        title="Every Vulnerability Matters."
        description="Elite cybersecurity consultancy providing meticulous defense strategies and professional penetration testing for modern digital infrastructure."
        primaryAction={{ label: "Get a Free Assessment", href: "/contact-us" }}
        secondaryAction={{ label: "Our Services", href: "/#services" }}
      />
      <ServiceOverview />
      <HowItWorks />
      <SecurityStandards />
    </>
  );
}
