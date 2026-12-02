import { Container } from "@/components/ui/Container";

const standards = [
  {
    title: "Manual Testing",
    description:
      "Expert-led manual exploration to uncover complex vulnerabilities that automated tools often miss.",
    icon: <ManualTestingIcon />,
  },
  {
    title: "Vulnerability Validation",
    description:
      "Comprehensive verification of identified risks to ensure your systems are truly hardened and secure.",
    icon: <ValidationIcon />,
  },
  {
    title: "Remediation Guidance",
    description:
      "Strategic professional reports and actionable remediation plans to protect your digital assets.",
    icon: <RemediationIcon />,
  },
];

/**
 * Three standards shown under the process section.
 * Each item is a glass card with the same icon-and-text stack.
 */
export function SecurityStandards() {
  return (
    <section className="bg-page py-16 md:py-24">
      <Container>
        <h2 className="text-center text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Elite Security Standards
        </h2>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {standards.map((item) => (
            <li key={item.title} className="glass glass-lift rounded-3xl px-6 py-8 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/5 text-heading">
                {item.icon}
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-copy-blue">{item.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function ManualTestingIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden>
      <rect x="9" y="11" width="30" height="20" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M15 18h10M15 22h18M15 26h14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M20 31v3h8v-3" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function ValidationIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="11" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M18.5 24.5 22.2 28l7.3-8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 7v3.5M24 37.5V41M7 24h3.5M37.5 24H41"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RemediationIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden>
      <circle cx="24" cy="16" r="5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M14.5 32c1.4-5.2 5.2-7.5 9.5-7.5s8.1 2.3 9.5 7.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <text
        x="24"
        y="42"
        textAnchor="middle"
        fill="currentColor"
        fontSize="5.2"
        fontFamily="sans-serif"
      >
        REMEDIATION
      </text>
    </svg>
  );
}
