import { Container } from "@/components/ui/Container";
import { EvidenceArt, ShieldArt, StackArt, StreamArt } from "@/components/sections/WhyArt";

export type RemedyIcon = "stack" | "stream" | "evidence" | "shield";

export type RemedyItem = {
  icon: RemedyIcon;
  title: string;
  body: string;
};

type RemediationGridProps = {
  title: string;
  description: string;
  items: RemedyItem[];
};

const icons = {
  stack: StackArt,
  stream: StreamArt,
  evidence: EvidenceArt,
  shield: ShieldArt,
};

/**
 * Four guidance cards under the centered "Actionable Remediation" heading.
 * The gold title sits beside a small cyan illustration.
 */
export function RemediationGrid({ title, description, items }: RemediationGridProps) {
  return (
    <section className="bg-night text-ink">
      <Container className="py-20 text-center lg:py-28">
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
          {description}
        </p>
        <ul className="mt-12 grid gap-4 text-left md:grid-cols-2">
          {items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.title}
                className="glass glass-lift flex items-center gap-4 rounded-2xl p-4 sm:gap-5 sm:p-5"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                  <Icon />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white sm:text-lg">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/55">{item.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
