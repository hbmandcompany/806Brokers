"use client";

import { tickerData } from "@/lib/data/ticker";

function TickerItem({
  symbol,
  price,
  delta,
  percent,
}: {
  symbol: string;
  price: number;
  delta: number;
  percent: number;
}) {
  const isPositive = delta >= 0;

  return (
    <span className="inline-flex shrink-0 items-center gap-3 px-6 font-mono text-xs">
      <span className="text-tan">{symbol}</span>
      <span className="text-off-white">{price.toFixed(2)}</span>
      <span className={isPositive ? "text-terminal-green" : "text-negative"}>
        {isPositive ? "+" : ""}
        {delta.toFixed(2)}
      </span>
      <span className={isPositive ? "text-terminal-green" : "text-negative"}>
        {isPositive ? "+" : ""}
        {percent.toFixed(2)}%
      </span>
    </span>
  );
}

export function TickerBar() {
  const items = [...tickerData, ...tickerData];

  return (
    <div
      className="group overflow-hidden border-y border-border bg-background-secondary"
      aria-label="Market ticker"
      role="marquee"
    >
      <div className="animate-marquee flex w-max items-center py-2.5 group-hover:[animation-play-state:paused]">
        {items.map((item, index) => (
          <TickerItem key={`${item.symbol}-${index}`} {...item} />
        ))}
      </div>
    </div>
  );
}
