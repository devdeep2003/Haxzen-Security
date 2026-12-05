import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type HeroAction = {
  label: string;
  href: string;
};

type HeroProps = {
  title: string;
  description: string;
  primaryAction: HeroAction;
  secondaryAction?: HeroAction;
};

/**
 * Home opening, laid out like a product site: headline and actions first,
 * then a wide framed photograph underneath.
 * The primary button opens the contact page. The secondary button stays on Home.
 */
export function Hero({
  title,
  description,
  primaryAction,
  secondaryAction,
}: HeroProps) {
  return (
    <section className="pt-16 pb-8 md:pt-24 md:pb-14">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/60 md:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={primaryAction.href}>{primaryAction.label}</ButtonLink>
            {secondaryAction ? (
              <ButtonLink href={secondaryAction.href} variant="outline">
                {secondaryAction.label}
              </ButtonLink>
            ) : null}
          </div>
        </Reveal>

        <div className="relative mx-auto mt-14 aspect-[16/8] overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
          <Image
            src="/images/hero-ops.jpg"
            alt="A dark operations room with cyan network maps on the screens"
            fill
            priority
            className="object-cover object-[center_35%]"
            sizes="(min-width: 1280px) 1120px, 100vw"
          />
        </div>
      </Container>
    </section>
  );
}
