import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type WhyHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

/**
 * Opening block on Why Choose Haxzen.
 * Cyan label, large headline, and the circuit panel sit on the dark page.
 */
export function WhyHero({ eyebrow, title, description }: WhyHeroProps) {
  return (
    <section className="bg-night text-ink">
      <Container className="py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,28rem)_1fr] lg:gap-16">
          <Reveal>
            <p className="text-[13px] font-semibold tracking-[0.16em] text-white/70">
              {eyebrow}
            </p>
            <h1 className="mt-5 text-5xl leading-[0.92] font-bold tracking-tight sm:text-6xl lg:text-[4.35rem]">
              {title}
            </h1>
            <p className="mt-8 max-w-md text-sm leading-7 text-white/55 sm:text-[15px]">
              {description}
            </p>
          </Reveal>
          <Reveal delay={120} className="relative aspect-[16/10] overflow-hidden rounded-[28px] ring-1 ring-white/10">
            <Image
              src="/images/circuit-panel.jpg"
              alt="A hand pressing a glowing control on a circuit panel"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 640px, 100vw"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
