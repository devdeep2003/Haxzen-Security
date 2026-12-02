import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type StatementBandProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Full-width orange statement under the navbar.
 * The paragraph is the only content. Later service pages can pass different copy.
 */
export function StatementBand({ children, className }: StatementBandProps) {
  return (
    <section className="bg-ember">
      <Container className={cn("py-14 md:py-16", className)}>
        <p className="text-base leading-7 text-ink md:text-lg md:leading-8">
          {children}
        </p>
      </Container>
    </section>
  );
}
