import Link from "next/link";
import { models } from "@/lib/data/models";
import { Sparkline, StatusBadge } from "@/components/ui/Sparkline";
import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

export function ModelLibraryPreview() {
  const previewModels = models.filter((m) => m.status === "LIVE").slice(0, 4);

  return (
    <section
      className="bg-background-secondary section-padding"
      aria-labelledby="model-library-heading"
    >
      <div className="container-grid">
        <SectionReveal>
          <FadeUpItem>
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mono-label mb-4">Proprietary Systems</p>
                <h2
                  id="model-library-heading"
                  className="display-heading text-4xl md:text-5xl"
                >
                  The Model Library
                </h2>
              </div>
              <Link
                href="/models"
                className="font-mono text-xs uppercase tracking-widest text-terminal-green transition-colors hover:text-off-white"
              >
                View All Models →
              </Link>
            </div>
          </FadeUpItem>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {previewModels.map((model) => (
              <FadeUpItem key={model.id}>
                <Link
                  href={model.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-border bg-background-primary p-6 transition-all duration-200 ease-out hover:scale-101 hover:border-terminal-green hover:bg-surface"
                  aria-label={`View ${model.name} on floppydisk.cc`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-tobacco">
                      {model.label}
                    </span>
                    <StatusBadge status={model.status} />
                  </div>
                  <h3 className="display-heading mt-4 text-lg leading-snug">
                    {model.name}
                  </h3>
                  <div className="mt-6 flex items-end justify-between">
                    <Sparkline data={model.sparkline} width={100} height={28} />
                    <div className="text-right">
                      <p className="mono-label">Sharpe</p>
                      <p className="font-mono text-sm text-gold">
                        {model.sharpe.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </Link>
              </FadeUpItem>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
