import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "806 Brokers' integrated trading platform: general.exchange for backtesting, floppydisk.cc for model storage, and Interactive Brokers for execution.",
};

const stackLayers = [
  {
    layer: "Layer 01",
    name: "floppydisk.cc",
    title: "Model Storage & Lineage",
    description:
      "Every proprietary algorithm lives on floppydisk.cc with full version history, parameter snapshots, and deployment metadata. Models are immutable once promoted to production — changes require a new version with independent backtesting validation.",
    features: [
      "Git-style version control for strategy parameters and signal logic",
      "Immutable production snapshots with cryptographic checksums",
      "Cross-reference to backtest runs on general.exchange",
      "Role-based access: research, validation, deployment tiers",
    ],
    href: "https://floppydisk.cc",
  },
  {
    layer: "Layer 02",
    name: "general.exchange",
    title: "Research & Backtesting",
    description:
      "The institutional validation layer between research idea and live capital. general.exchange provides tick-level historical data, realistic transaction cost modeling, and walk-forward analysis frameworks that every model must pass before deployment.",
    features: [
      "Tick-level backtesting across equities, futures, and options",
      "Walk-forward and out-of-sample validation frameworks",
      "Slippage and market impact modeling calibrated to IB fills",
      "Automated regression testing on model parameter changes",
    ],
    href: "https://general.exchange",
  },
  {
    layer: "Layer 03",
    name: "Interactive Brokers",
    title: "Execution & Settlement",
    description:
      "All live orders route through Interactive Brokers with institutional connectivity. Real-time position, margin, and P&L data feeds directly into the firm terminal. Fill reconciliation runs continuously against expected model signals.",
    features: [
      "Sub-second order routing for equities and derivatives",
      "Real-time margin and exposure monitoring",
      "Automated fill reconciliation against model signals",
      "Multi-account structure for strategy-level P&L attribution",
    ],
    href: "#",
  },
];

const pipelineSteps = [
  "Research hypothesis formulated and coded",
  "Initial backtest on general.exchange with in-sample data",
  "Walk-forward validation and out-of-sample testing",
  "Risk committee review and parameter finalization",
  "Model promoted to floppydisk.cc production registry",
  "Capital allocated and live deployment via Interactive Brokers",
  "Continuous monitoring, attribution, and performance review",
];

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        label="Infrastructure"
        title="The Platform Stack"
        description="Three integrated systems form the closed loop from research to execution. No gaps, no manual handoffs, no room for discretionary override."
      />

      <section className="section-padding">
        <div className="container-grid space-y-24">
          {stackLayers.map((layer, index) => (
            <SectionReveal key={layer.name}>
              <div
                className={`grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16 ${index % 2 === 1 ? "md:[direction:rtl]" : ""}`}
              >
                <FadeUpItem className="md:col-span-5 md:[direction:ltr]">
                  <p className="mono-label mb-2 text-gold">{layer.layer}</p>
                  <p className="font-mono text-sm text-terminal-green">
                    {layer.name}
                  </p>
                  <h2 className="display-heading mt-4 text-3xl md:text-4xl">
                    {layer.title}
                  </h2>
                  <p className="mt-6 leading-relaxed text-tan">
                    {layer.description}
                  </p>
                  {layer.href !== "#" && (
                    <a
                      href={layer.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-block font-mono text-xs uppercase tracking-widest text-terminal-green transition-colors hover:text-off-white"
                    >
                      Visit {layer.name} →
                    </a>
                  )}
                </FadeUpItem>

                <FadeUpItem className="md:col-span-7 md:[direction:ltr]">
                  <div className="border border-border bg-background-secondary p-8">
                    <ul className="space-y-4" role="list">
                      {layer.features.map((feature) => (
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
                  </div>
                </FadeUpItem>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      <section className="bg-background-secondary section-padding">
        <div className="container-grid">
          <SectionReveal>
            <FadeUpItem>
              <p className="mono-label mb-4">Deployment Pipeline</p>
              <h2 className="display-heading mb-12 text-4xl">
                Research to Live Capital
              </h2>
            </FadeUpItem>

            <div className="space-y-0">
              {pipelineSteps.map((step, index) => (
                <FadeUpItem key={step}>
                  <div className="flex gap-6 border-l border-border py-6 pl-8">
                    <span className="font-display text-2xl text-gold opacity-60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="font-mono text-sm text-tan">{step}</p>
                  </div>
                </FadeUpItem>
              ))}
            </div>

            <FadeUpItem>
              <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-border bg-surface p-8 md:flex-row md:items-center">
                <div>
                  <p className="display-heading text-xl">
                    Explore the model library
                  </p>
                  <p className="mt-2 text-sm text-tan">
                    Browse live, backtesting, and archived strategies with full
                    performance metrics.
                  </p>
                </div>
                <Link
                  href="/models"
                  className="btn-ghost shrink-0"
                  aria-label="View model library"
                >
                  View Models
                </Link>
              </div>
            </FadeUpItem>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
