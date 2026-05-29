export type ModelStatus = "LIVE" | "BACKTESTING" | "ARCHIVED";
export type StrategyType =
  | "Mean Reversion"
  | "Momentum"
  | "Volatility"
  | "Statistical Arbitrage"
  | "Options"
  | "Macro";

export interface TradingModel {
  id: string;
  label: string;
  name: string;
  strategyType: StrategyType;
  sharpe: number;
  status: ModelStatus;
  sparkline: number[];
  url: string;
}

export const models: TradingModel[] = [
  {
    id: "mod-0042",
    label: "MOD-0042",
    name: "Mean Reversion — Equity Pairs",
    strategyType: "Mean Reversion",
    sharpe: 2.14,
    status: "LIVE",
    sparkline: [42, 45, 43, 48, 52, 50, 55, 58, 56, 61, 64, 62],
    url: "https://floppydisk.cc",
  },
  {
    id: "mod-0118",
    label: "MOD-0118",
    name: "Cross-Sectional Momentum — US Large Cap",
    strategyType: "Momentum",
    sharpe: 1.87,
    status: "LIVE",
    sparkline: [30, 32, 35, 33, 38, 41, 39, 44, 47, 45, 50, 53],
    url: "https://floppydisk.cc",
  },
  {
    id: "mod-0203",
    label: "MOD-0203",
    name: "Volatility Surface — Index Options",
    strategyType: "Volatility",
    sharpe: 1.62,
    status: "LIVE",
    sparkline: [55, 53, 56, 58, 57, 60, 62, 61, 65, 63, 68, 70],
    url: "https://floppydisk.cc",
  },
  {
    id: "mod-0056",
    label: "MOD-0056",
    name: "Stat Arb — ETF Dislocations",
    strategyType: "Statistical Arbitrage",
    sharpe: 2.41,
    status: "LIVE",
    sparkline: [20, 22, 24, 23, 27, 29, 28, 32, 34, 33, 37, 40],
    url: "https://floppydisk.cc",
  },
  {
    id: "mod-0301",
    label: "MOD-0301",
    name: "Gamma Scalping — SPX Weeklys",
    strategyType: "Options",
    sharpe: 1.45,
    status: "BACKTESTING",
    sparkline: [48, 46, 49, 47, 50, 48, 51, 49, 52, 50, 53, 51],
    url: "https://floppydisk.cc",
  },
  {
    id: "mod-0144",
    label: "MOD-0144",
    name: "Rates Curve — Macro Overlay",
    strategyType: "Macro",
    sharpe: 1.73,
    status: "BACKTESTING",
    sparkline: [35, 37, 36, 39, 38, 41, 40, 43, 42, 45, 44, 47],
    url: "https://floppydisk.cc",
  },
  {
    id: "mod-0089",
    label: "MOD-0089",
    name: "Sector Rotation — Factor Timing",
    strategyType: "Momentum",
    sharpe: 1.58,
    status: "BACKTESTING",
    sparkline: [60, 58, 59, 57, 58, 56, 57, 55, 56, 54, 55, 53],
    url: "https://floppydisk.cc",
  },
  {
    id: "mod-0012",
    label: "MOD-0012",
    name: "Pairs Trading — Energy Complex",
    strategyType: "Mean Reversion",
    sharpe: 1.92,
    status: "ARCHIVED",
    sparkline: [70, 68, 65, 62, 58, 55, 52, 48, 45, 42, 38, 35],
    url: "https://floppydisk.cc",
  },
];

export const strategyTypes: StrategyType[] = [
  "Mean Reversion",
  "Momentum",
  "Volatility",
  "Statistical Arbitrage",
  "Options",
  "Macro",
];

export const modelStatuses: ModelStatus[] = [
  "LIVE",
  "BACKTESTING",
  "ARCHIVED",
];
