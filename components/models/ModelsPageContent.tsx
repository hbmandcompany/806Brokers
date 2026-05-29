"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  models,
  strategyTypes,
  modelStatuses,
  type StrategyType,
  type ModelStatus,
} from "@/lib/data/models";
import { Sparkline, StatusBadge } from "@/components/ui/Sparkline";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

export function ModelsPageContent() {
  const [strategyFilter, setStrategyFilter] = useState<StrategyType | "ALL">(
    "ALL"
  );
  const [statusFilter, setStatusFilter] = useState<ModelStatus | "ALL">("ALL");

  const filteredModels = useMemo(() => {
    return models.filter((model) => {
      const matchesStrategy =
        strategyFilter === "ALL" || model.strategyType === strategyFilter;
      const matchesStatus =
        statusFilter === "ALL" || model.status === statusFilter;
      return matchesStrategy && matchesStatus;
    });
  }, [strategyFilter, statusFilter]);

  return (
    <>
      <PageHeader
        label="Proprietary Systems"
        title="Model Library"
        description="A curated collection of systematic strategies — each versioned, backtested, and stored on floppydisk.cc before deployment to live firm capital."
      />

      <section className="section-padding">
        <div className="container-grid">
          <SectionReveal>
            <FadeUpItem>
              <div
                className="mb-12 flex flex-col gap-6 border border-border bg-surface p-6 md:flex-row md:items-end md:justify-between"
                role="search"
                aria-label="Filter models"
              >
                <div>
                  <label
                    htmlFor="strategy-filter"
                    className="mono-label mb-3 block"
                  >
                    Strategy Type
                  </label>
                  <select
                    id="strategy-filter"
                    value={strategyFilter}
                    onChange={(e) =>
                      setStrategyFilter(
                        e.target.value as StrategyType | "ALL"
                      )
                    }
                    className="w-full border border-border bg-background-primary px-4 py-2.5 font-mono text-sm text-tan focus:border-terminal-green focus:outline-none md:w-64"
                    aria-label="Filter by strategy type"
                  >
                    <option value="ALL">All Strategies</option>
                    {strategyTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="status-filter"
                    className="mono-label mb-3 block"
                  >
                    Status
                  </label>
                  <select
                    id="status-filter"
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as ModelStatus | "ALL")
                    }
                    className="w-full border border-border bg-background-primary px-4 py-2.5 font-mono text-sm text-tan focus:border-terminal-green focus:outline-none md:w-64"
                    aria-label="Filter by model status"
                  >
                    <option value="ALL">All Statuses</option>
                    {modelStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="font-mono text-xs text-tobacco">
                  {filteredModels.length} model
                  {filteredModels.length !== 1 ? "s" : ""} shown
                </p>
              </div>
            </FadeUpItem>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredModels.map((model) => (
                <FadeUpItem key={model.id}>
                  <Link
                    href={model.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full border border-border bg-background-secondary p-6 transition-all duration-200 ease-out hover:scale-101 hover:border-terminal-green hover:bg-surface"
                    aria-label={`View ${model.name} on floppydisk.cc`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-xs text-tobacco">
                        {model.label}
                      </span>
                      <StatusBadge status={model.status} />
                    </div>
                    <p className="mono-label mt-3">{model.strategyType}</p>
                    <h2 className="display-heading mt-2 text-xl leading-snug">
                      {model.name}
                    </h2>
                    <div className="mt-8 flex items-end justify-between">
                      <Sparkline
                        data={model.sparkline}
                        width={120}
                        height={32}
                      />
                      <div className="text-right">
                        <p className="mono-label">Sharpe</p>
                        <p className="font-mono text-lg text-gold">
                          {model.sharpe.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </Link>
                </FadeUpItem>
              ))}
            </div>

            {filteredModels.length === 0 && (
              <FadeUpItem>
                <p className="mt-8 text-center font-mono text-sm text-tobacco">
                  No models match the selected filters.
                </p>
              </FadeUpItem>
            )}
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
