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
 * Dark rounded hero used on the Home page.
 * The primary button opens the contact page. The secondary button stays on Home.
 */
export function Hero({
  title,
  description,
  primaryAction,
  secondaryAction,
}: HeroProps) {
  return (
    <section className="pb-6 mt-8">
      <Container>
        <div className="relative min-h-[540px] overflow-hidden rounded-[28px] shadow-[0_30px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/10 md:min-h-[580px]">
          <Image
            src="/images/hero-ops.jpg"
            alt="A dark operations room with cyan network maps on the screens"
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1280px) 1120px, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/25" />
          <Reveal className="relative flex min-h-[540px] flex-col justify-end px-6 pt-28 pb-10 sm:px-10 md:min-h-[580px] md:px-14 md:pb-14">
            <h1 className="max-w-xl text-5xl leading-[0.95] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={primaryAction.href}>{primaryAction.label}</ButtonLink>
              {secondaryAction ? (
                <ButtonLink href={secondaryAction.href} variant="outline">
                  {secondaryAction.label}
                </ButtonLink>
              ) : null}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
