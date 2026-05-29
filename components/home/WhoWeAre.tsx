import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

export function WhoWeAre() {
  return (
    <section
      className="bg-background-secondary section-padding"
      aria-labelledby="who-we-are-heading"
    >
      <div className="container-grid">
        <SectionReveal>
          <FadeUpItem>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mono-label mb-4">General Partnership</p>
              <h2
                id="who-we-are-heading"
                className="display-heading text-4xl md:text-5xl"
              >
                We Trade Our Own Capital
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-tan">
                806 Brokers operates as a general partnership — partners and
                employees trade the firm&apos;s proprietary capital using the
                firm&apos;s own algorithmic systems. There are no outside
                investors, no fund-of-funds structure, and no retail product.
                Access to our model library, research infrastructure, and
                execution stack is reserved for firm partners who meet our
                standards of systematic discipline.
              </p>
            </div>
          </FadeUpItem>

          <FadeUpItem>
            <blockquote className="mx-auto mt-20 max-w-4xl text-center">
              <hr className="mx-auto mb-10 w-16 border-gold" />
              <p className="font-display text-3xl italic text-off-white md:text-pull-quote">
                &ldquo;Markets reward process long before they reward conviction.&rdquo;
              </p>
              <hr className="mx-auto mt-10 w-16 border-gold" />
            </blockquote>
          </FadeUpItem>
        </SectionReveal>
      </div>
    </section>
  );
}
