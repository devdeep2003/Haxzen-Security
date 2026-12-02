import { Container } from "@/components/ui/Container";

type MethodologyStep = {
  number: string;
  title: string;
  description: string;
  icon: "discovery" | "recon" | "exploit" | "remediation";
};

type MethodologyProps = {
  title: string;
  steps: MethodologyStep[];
};

/**
 * Staggered two-column methodology.
 * The right column sits lower than the left, matching the Web App Pentesting screenshot.
 * Home "How It Works" is a different layout, so it is not reused here.
 */
export function Methodology({ title, steps }: MethodologyProps) {
  const leftSteps = steps.filter((_, index) => index % 2 === 0);
  const rightSteps = steps.filter((_, index) => index % 2 === 1);

  return (
    <section className="bg-ember py-16 text-ink md:py-24">
      <Container>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>

        <div className="mt-14 grid gap-16 md:grid-cols-2 md:gap-20">
          <div className="space-y-16">
            {leftSteps.map((step) => (
              <Step key={step.number} step={step} />
            ))}
          </div>
          <div className="space-y-16 md:pt-28">
            {rightSteps.map((step) => (
              <Step key={step.number} step={step} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Step({ step }: { step: MethodologyStep }) {
  return (
    <article className="max-w-md">
      <h3 className="text-lg font-semibold">
        {step.number}. {step.title}
      </h3>
      <div className="mt-2 h-px w-12 bg-heading" />
      <div className="glass mt-5 flex h-16 w-16 items-center justify-center rounded-full text-heading">
        <StepIcon name={step.icon} />
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{step.description}</p>
    </article>
  );
}

function StepIcon({ name }: { name: MethodologyStep["icon"] }) {
  if (name === "discovery") return <DiscoveryIcon />;
  if (name === "recon") return <ReconIcon />;
  if (name === "exploit") return <LockIcon />;
  return <ShieldIcon />;
}

function DiscoveryIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.4" />
      <path d="M14 24h20M24 14c3 3 3 17 0 20M24 14c-3 3-3 17 0 20" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="16" r="1.3" fill="currentColor" />
      <circle cx="31" cy="22" r="1.3" fill="currentColor" />
      <circle cx="28" cy="30" r="1.3" fill="currentColor" />
      <circle cx="18" cy="29" r="1.3" fill="currentColor" />
      <path d="M24 16l7 6M31 22l-3 8M28 30l-10-1M18 29l6-13" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

function ReconIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden>
      <rect x="12" y="16" width="24" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="1.4" fill="currentColor" />
      <path d="M18 16l2-3h8l2 3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden>
      <rect x="15" y="22" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M19 22v-4a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="24" cy="28" r="1.4" fill="currentColor" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden>
      <path
        d="M24 12 34 16v8c0 6-4.2 10-10 12-5.8-2-10-6-10-12v-8l10-4z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M20.5 24.5 23 27l5-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
