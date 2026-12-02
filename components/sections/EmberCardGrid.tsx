import { Container } from "@/components/ui/Container";

export type EmberCard = {
  eyebrow: string;
  title: string;
  body: string;
};

type EmberCardGridProps = {
  title?: string;
  cards: EmberCard[];
};

/**
 * Pair of dark cards on the orange band.
 * Used twice on API Pentesting. Methodology is a different layout, so it is not reused.
 */
export function EmberCardGrid({ title, cards }: EmberCardGridProps) {
  return (
    <section className="bg-ember py-14 md:py-20">
      <Container>
        {title ? (
          <h2 className="mb-10 text-center text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h2>
        ) : null}
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <article key={card.title} className="glass glass-lift rounded-2xl p-7 text-ink sm:p-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-white/70">
                {card.eyebrow}
              </p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                {card.title}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">{card.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
