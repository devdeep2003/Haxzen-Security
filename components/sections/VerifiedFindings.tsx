import { Container } from "@/components/ui/Container";

export type FindingIcon = "check" | "target" | "alert";

export type FindingItem = {
  icon: FindingIcon;
  title: string;
  body: string;
};

type VerifiedFindingsProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: FindingItem[];
};

/**
 * Stacked proof cards under "Signal, not noise."
 * Each card is a gold mark, a title, and one sentence from the screenshot.
 */
export function VerifiedFindings({
  eyebrow,
  title,
  description,
  items,
}: VerifiedFindingsProps) {
  return (
    <section className="bg-night text-ink">
      <Container className="pb-8">
        <p className="text-sm font-bold tracking-[0.14em] text-white/70">{eyebrow}</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
          {description}
        </p>
        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li
              key={item.title}
              className="glass glass-lift rounded-2xl px-6 py-6 sm:px-8 sm:py-7"
            >
              <FindingMark icon={item.icon} />
              <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{item.title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-white/55">{item.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function FindingMark({ icon }: { icon: FindingIcon }) {
  if (icon === "check") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden className="text-gold">
        <path
          d="M5 15l6 6L23 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "target") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden className="text-gold">
        <circle cx="14" cy="14" r="8" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="14" cy="14" r="2.4" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden className="text-gold">
      <path
        d="M14 5l10 17H4L14 5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
