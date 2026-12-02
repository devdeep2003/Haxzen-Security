import { Container } from "@/components/ui/Container";

export type Expert = {
  name: string;
  role: string;
};

type AboutIntroProps = {
  eyebrow: string;
  headline: string;
  expertsTitle: string;
  people: Expert[];
};

/**
 * Dark About Us intro from the screenshot.
 * It is only an eyebrow, a headline, and named roles. There are no portraits
 * or extra value cards in the screenshot, so none are rendered here.
 */
export function AboutIntro({
  eyebrow,
  headline,
  expertsTitle,
  people,
}: AboutIntroProps) {
  return (
    <section className="bg-night text-ink">
      <Container className="py-20 text-center md:py-28">
        <p className="text-xs font-semibold tracking-[0.22em] text-white/70 uppercase">{eyebrow}</p>
        <h1 className="mx-auto mt-6 max-w-5xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:whitespace-nowrap">
          {headline}
        </h1>
      </Container>

      <Container className="pb-24 text-center md:pb-32">
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{expertsTitle}</h2>
        <ul className="mx-auto mt-16 grid max-w-3xl gap-12 sm:grid-cols-2">
          {people.map((person) => (
            <li key={person.name}>
              <p className="text-lg font-bold">{person.name}</p>
              <p className="mt-2 text-sm text-white/55">{person.role}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
