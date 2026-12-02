import { Container } from "@/components/ui/Container";

type RiskBannerProps = {
  title: string;
  caption: string;
  children: React.ReactNode;
};

/**
 * Orange title band with a rounded visual and a caption on the lower left.
 * Shared by API Pentesting and Network Pentesting. The visual is passed in
 * because each service has its own graphic.
 */
export function RiskBanner({ title, caption, children }: RiskBannerProps) {
  return (
    <section className="bg-ember pt-8 pb-14 md:pt-12 md:pb-20">
      <Container>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {title}
        </h1>
        <div className="relative mt-8 min-h-[280px] overflow-hidden rounded-3xl bg-[#071018] shadow-[0_24px_60px_rgba(80,20,0,0.18)] ring-1 ring-black/20 sm:min-h-[380px]">
          {children}
          <p className="glass absolute right-4 bottom-4 left-4 z-10 max-w-md rounded-2xl p-4 text-sm leading-6 text-ink sm:right-auto sm:bottom-6 sm:left-6">
            {caption}
          </p>
        </div>
      </Container>
    </section>
  );
}
