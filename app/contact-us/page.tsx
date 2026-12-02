import type { Metadata } from "next";
import { ContactEnquiry } from "@/components/sections/ContactEnquiry";

export const metadata: Metadata = {
  title: "Get in Touch",
  description:
    "Contact Haxzen about a security assessment. Share your details and the service you need.",
};

export default function ContactUsPage() {
  return <ContactEnquiry />;
}
