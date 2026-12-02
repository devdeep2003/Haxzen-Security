import { Container } from "@/components/ui/Container";

type LegalDocumentProps = {
  title: string;
  children: React.ReactNode;
};

/**
 * Dark legal page used for Privacy Policy and Terms of Service.
 * The heading and paragraphs stay in a narrow left-aligned column.
 */
export function LegalDocument({ title, children }: LegalDocumentProps) {
  return (
    <section className="bg-night text-ink">
      <Container className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <div className="glass rounded-3xl p-8 text-sm leading-7 sm:p-10 sm:text-[15px] sm:leading-8">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
