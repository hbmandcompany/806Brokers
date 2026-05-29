export interface TickerItem {
  symbol: string;
  price: number;
  delta: number;
  percent: number;
}

export const tickerData: TickerItem[] = [
  { symbol: "SPY", price: 528.42, delta: 2.18, percent: 0.41 },
  { symbol: "QQQ", price: 451.87, delta: -1.24, percent: -0.27 },
  { symbol: "META", price: 512.33, delta: 8.45, percent: 1.68 },
  { symbol: "TSLA", price: 248.91, delta: -3.12, percent: -1.24 },
  { symbol: "ES1!", price: 5287.5, delta: 14.25, percent: 0.27 },
  { symbol: "NQ1!", price: 18432.0, delta: -42.5, percent: -0.23 },
  { symbol: "AAPL", price: 189.84, delta: 1.02, percent: 0.54 },
  { symbol: "NVDA", price: 875.28, delta: 12.67, percent: 1.47 },
  { symbol: "VIX", price: 14.82, delta: -0.38, percent: -2.5 },
  { symbol: "GLD", price: 204.15, delta: 0.89, percent: 0.44 },
];
