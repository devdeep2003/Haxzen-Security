import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

type ConsultBandProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
};

/**
 * Closing invitation on Why Choose Haxzen.
 * The button opens the contact page, where the enquiry form lives.
 */
export function ConsultBand({
  title,
  description,
  actionLabel,
  actionHref,
}: ConsultBandProps) {
  return (
    <section className="bg-night pb-16 text-ink">
      <Container>
        <div className="glass glass-lift rounded-[28px] px-6 py-16 text-center sm:px-10 sm:py-20">
          <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            {description}
          </p>
          <div className="mt-8">
            <ButtonLink href={actionHref} className="px-6 py-3">
              {actionLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
