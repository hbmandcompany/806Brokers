import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

interface PageHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-background-secondary pb-section-y-mobile pt-32 md:pb-section-y md:pt-40">
      <div className="container-grid">
        <SectionReveal>
          <FadeUpItem>
            <p className="mono-label mb-4">{label}</p>
            <h1 className="display-heading max-w-4xl text-4xl md:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-lg text-tan">{description}</p>
            )}
          </FadeUpItem>
        </SectionReveal>
      </div>
    </section>
  );
}
