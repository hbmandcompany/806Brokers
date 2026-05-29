import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

const features = [
  "Full historical backtesting with tick-level fidelity across equities, futures, and options",
  "Version-controlled model deployment with audit trails from research to production",
  "Real-time slippage modeling and transaction cost analysis before live capital allocation",
  "Integrated risk overlays: position limits, sector exposure caps, and drawdown circuit breakers",
  "Direct pipeline to floppydisk.cc for model storage, lineage tracking, and parameter snapshots",
  "Interactive Brokers execution bridge with sub-second order routing and fill reconciliation",
];

export function GeneralExchange() {
  return (
    <section
      className="section-padding"
      aria-labelledby="general-exchange-heading"
    >
      <div className="container-grid">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
            <FadeUpItem className="md:col-span-5">
              <p className="mono-label mb-4">Research Infrastructure</p>
              <h2
                id="general-exchange-heading"
                className="display-heading text-section-title"
              >
                General Exchange Integration
              </h2>
              <p className="mt-6 text-tan">
                Every model in our library passes through general.exchange before
                a single dollar of firm capital is allocated. It is the
                institutional-grade backtesting and validation layer that
                separates research from deployment.
              </p>
            </FadeUpItem>

            <FadeUpItem className="md:col-span-7">
              <ul className="space-y-4" role="list">
                {features.map((feature) => (
                  <li key={feature} className="flex gap-4">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 bg-terminal-green"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-sm leading-relaxed text-tan">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeUpItem>
          </div>

          <FadeUpItem>
            <hr className="mt-16 border-border" />
            <p className="mt-8 text-center font-mono text-sm text-tan">
              Explore the full research stack at{" "}
              <a
                href="https://general.exchange"
                target="_blank"
                rel="noopener noreferrer"
                className="text-terminal-green transition-colors hover:text-off-white"
              >
                general.exchange
              </a>
              — where systematic strategies earn their right to trade live capital.
            </p>
          </FadeUpItem>
        </SectionReveal>
      </div>
    </section>
  );
}
