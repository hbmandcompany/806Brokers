import { buildSparklinePath } from "@/lib/utils/sparkline";
import type { ModelStatus } from "@/lib/data/models";

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
}

export function Sparkline({
  data,
  width = 120,
  height = 32,
  className = "",
}: SparklineProps) {
  const path = buildSparklinePath(data, width, height);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
    >
      <path
        d={path}
        fill="none"
        stroke="#4AFF6B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StatusBadge({ status }: { status: ModelStatus }) {
  const styles: Record<ModelStatus, string> = {
    LIVE: "text-terminal-green border-terminal-muted bg-terminal-muted/20",
    BACKTESTING: "text-gold border-gold/40 bg-gold/10",
    ARCHIVED: "text-tobacco border-border bg-surface",
  };

  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 font-mono text-micro uppercase tracking-widest ${styles[status]}`}
    >
      {status}
    </span>
  );
}
