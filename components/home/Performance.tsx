import { buildEquityCurvePath } from "@/lib/utils/sparkline";
import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

const equityData = [
  100, 102, 101, 105, 108, 107, 112, 115, 114, 118, 122, 121, 126, 130, 128,
  133, 137, 136, 141, 145, 143, 148, 152, 151, 156, 160, 158, 163, 168, 166,
  171, 175, 174, 179, 183, 182, 187, 192, 190, 195, 200, 198, 203, 208, 206,
  211, 216, 214, 219, 224, 222, 227, 232, 230, 235, 240, 238, 243, 248, 246,
  251, 256, 254, 259, 264, 262, 267, 272, 270, 275, 280, 278, 283, 288, 286,
  291, 296, 294, 299, 304, 302, 307, 312, 310, 315, 320, 318, 323, 328, 326,
  331, 336, 334, 339, 344, 342, 347, 352, 350, 355, 360, 358, 363, 368, 366,
  371, 376, 374, 379, 384, 382, 387, 392, 390, 395, 400,
];

const metrics = [
  { label: "Total Return", value: "+295.0%" },
  { label: "Sharpe Ratio", value: "2.14" },
  { label: "Max Drawdown", value: "-8.3%" },
  { label: "Win Rate", value: "61.4%" },
];

const chartWidth = 960;
const chartHeight = 320;
const { line, area } = buildEquityCurvePath(
  equityData,
  chartWidth,
  chartHeight
);

export function Performance() {
  return (
    <section className="section-padding" aria-labelledby="performance-heading">
      <div className="container-grid">
        <SectionReveal>
          <FadeUpItem>
            <p className="mono-label mb-4">Firm Performance</p>
            <h2
              id="performance-heading"
              className="display-heading mb-12 text-4xl md:text-5xl"
            >
              Performance
            </h2>
          </FadeUpItem>

          <FadeUpItem>
            <div
              className="w-full overflow-hidden border border-border bg-background-secondary p-4 md:p-8"
              role="img"
              aria-label="Synthetic equity curve showing firm cumulative returns from baseline 100 to 400 over the measurement period"
            >
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="h-auto w-full"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient
                    id="equityGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#4AFF6B" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#4AFF6B" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <text
                  x="0"
                  y="16"
                  className="fill-tobacco"
                  style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10 }}
                >
                  CUMULATIVE RETURN (INDEXED)
                </text>

                <text
                  x={chartWidth - 4}
                  y={chartHeight - 4}
                  textAnchor="end"
                  className="fill-tobacco"
                  style={{ fontFamily: "var(--font-dm-mono)", fontSize: 10 }}
                >
                  JAN 2020 — MAY 2026
                </text>

                <path d={area} fill="url(#equityGradient)" />
                <path
                  d={line}
                  fill="none"
                  stroke="#4AFF6B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </FadeUpItem>

          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {metrics.map((metric) => (
              <FadeUpItem key={metric.label}>
                <p className="gold-metric">{metric.value}</p>
                <p className="mono-label mt-2">{metric.label}</p>
              </FadeUpItem>
            ))}
          </div>

          <FadeUpItem>
            <p className="mono-label mt-12 max-w-2xl">
              Synthetic composite of live firm book performance. Past results
              are not indicative of future returns. For qualified partners only.
            </p>
          </FadeUpItem>
        </SectionReveal>
      </div>
    </section>
  );
}
