import Link from "next/link";
import { Container } from "@/components/ui/Container";

/**
 * Contact details taken from the Home page footer screenshot.
 * Social profile URLs are not visible in the screenshot, so those
 * icons are buttons without a destination until the real links are provided.
 */
const contacts = [
  { label: "rishav.rishavpersonal@gmail.com", href: "mailto:rishav.rishavpersonal@gmail.com" },
  { label: "gsupriyohacked@gmail.com", href: "mailto:gsupriyohacked@gmail.com" },
  { label: "+91 7439004183", href: "tel:+917439004183" },
  { label: "+91 8777342910", href: "tel:+918777342910" },
];

const legalLinks = [
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#12010e]/55 backdrop-blur-xl">
      <Container className="pt-12 pb-8">
        <div className="grid items-start gap-10 sm:grid-cols-3 sm:gap-8">
          <div id="contact">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-white/90 uppercase">Contact</h2>
            <ul className="mt-4 space-y-2">
              {contacts.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-white/90 uppercase">Legal</h2>
            <ul className="mt-4 space-y-2">
              {legalLinks.map((item) => (
                <li key={item.label}>
                  <LegalLink href={item.href}>{item.label}</LegalLink>
                </li>
              ))}
            </ul>
          </div>

          <div id="follow">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-white/90 uppercase">Follow Us</h2>
            <div className="mt-4 flex gap-2">
              <SocialIcon label="LinkedIn">
                <LinkedInIcon />
              </SocialIcon>
              <SocialIcon label="X">
                <XIcon />
              </SocialIcon>
              <SocialIcon label="Instagram">
                <InstagramIcon />
              </SocialIcon>
            </div>
          </div>
        </div>

        <div className="mt-10 h-[3px] w-full bg-gradient-to-r from-accent-red to-heading" />
        <p className="pt-6 text-center text-sm tracking-wide text-white/55">
          © 2026 HAXZEN.SECURITY. All rights reserved. Every Vulnerability
          Matters. Every Defence Counts.
        </p>
      </Container>
    </footer>
  );
}

function LegalLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className = "text-sm text-white/70 transition-colors hover:text-white hover:underline";

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function SocialIcon({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#follow"
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full transition duration-200 hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
      <circle cx="16" cy="16" r="16" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M9.2 13.2H12v9.6H9.2v-9.6zM10.6 8.6a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM14 13.2h2.7v1.3h.1c.4-.7 1.3-1.5 2.7-1.5 2.9 0 3.4 1.9 3.4 4.3v5.5h-2.8v-4.9c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6v5h-2.8v-9.6z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
      <circle cx="16" cy="16" r="16" fill="#111" />
      <path
        fill="#fff"
        d="M18.7 14.6 24.2 8h-1.3l-4.8 5.7L14.2 8H9l5.8 8.6L9 24h1.3l5.1-6 4.1 6H23l-6.3-9.4zm-1.8 2.1-.6-.9-4.7-6.8h2l3.8 5.5.6.9 4.9 7.1h-2l-4-5.8z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
      <defs>
        <linearGradient id="ig" x1="6" y1="26" x2="26" y2="6">
          <stop stopColor="#f9ce34" />
          <stop offset="0.45" stopColor="#ee2a7b" />
          <stop offset="1" stopColor="#6228d7" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="16" fill="url(#ig)" />
      <rect
        x="9"
        y="9"
        width="14"
        height="14"
        rx="4"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
      />
      <circle cx="16" cy="16" r="3.2" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="20.6" cy="11.5" r="0.9" fill="#fff" />
    </svg>
  );
}
