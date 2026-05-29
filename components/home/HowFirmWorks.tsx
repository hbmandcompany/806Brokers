import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

const steps = [
  {
    number: "01",
    title: "Deploy Firm Capital",
    description:
      "Partners trade the firm's proprietary capital through a general partnership structure. No outside investors. No retail accounts. Every position is sized, risk-managed, and monitored against firm-wide limits.",
  },
  {
    number: "02",
    title: "Execute Systematic Models",
    description:
      "Traders select from a curated library of proprietary algorithms stored on floppydisk.cc. Each model is backtested on general.exchange before deployment, with full lineage and version control.",
  },
  {
    number: "03",
    title: "Settle Through IB",
    description:
      "All execution routes through Interactive Brokers with institutional-grade connectivity. Real-time P&L, margin, and exposure reporting integrated into the firm terminal. Discipline is enforced by systems, not sentiment.",
  },
];

export function HowFirmWorks() {
  return (
    <section
      className="section-padding"
      aria-labelledby="how-firm-works-heading"
    >
      <div className="container-grid">
        <SectionReveal>
          <FadeUpItem>
            <p className="mono-label mb-4">Operations</p>
            <h2
              id="how-firm-works-heading"
              className="display-heading mb-16 max-w-2xl text-4xl md:text-5xl"
            >
              How the Firm Works
            </h2>
          </FadeUpItem>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {steps.map((step) => (
              <FadeUpItem key={step.number}>
                <div className="relative">
                  <span
                    className="pointer-events-none absolute -left-2 -top-8 select-none font-display text-decorative-number leading-none text-gold opacity-8 md:text-decorative-number-lg"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>
                  <div className="relative pt-8">
                    <span className="font-display text-2xl text-gold">
                      {step.number}
                    </span>
                    <h3 className="display-heading mt-4 text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-tan">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeUpItem>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
