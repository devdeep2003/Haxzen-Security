import type { Metadata } from "next";
import { AboutIntro } from "@/components/sections/AboutIntro";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Haxzen is built around elite defense and absolute security. Meet the experts behind the assessments.",
};

export default function AboutUsPage() {
  return (
    <AboutIntro
      eyebrow="Our Core Values"
      headline="Elite Defense. Absolute Security."
      expertsTitle="The Experts"
      people={[
        {
          name: "Supriyo Gayen",
          role: "Principal Penetration Tester & Security Architect",
        },
        {
          name: "Rishav Yadav",
          role: "API Security Specialist & Threat Analyst",
        },
      ]}
    />
  );
}
