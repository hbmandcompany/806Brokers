"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const headline = "Systematic Capital. Disciplined Edge.";

const terminalLines = [
  { type: "header", text: "806-TERM v3.2 — OPTIONS CHAIN — LIVE" },
  { type: "divider", text: "────────────────────────────────────────" },
  { type: "row", text: "SPX  5287.50  ▲ +14.25  +0.27%" },
  { type: "row", text: "CALL 5300  BID 42.10  ASK 42.85  Δ 0.48" },
  { type: "row", text: "CALL 5325  BID 28.40  ASK 29.15  Δ 0.39" },
  { type: "row", text: "PUT  5260  BID 18.20  ASK 18.95  Δ -0.31" },
  { type: "row", text: "PUT  5240  BID  9.85  ASK 10.40  Δ -0.22" },
  { type: "divider", text: "────────────────────────────────────────" },
  { type: "header", text: "SESSION P&L — FIRM BOOK" },
  { type: "positive", text: "GROSS P&L    +$284,712.00" },
  { type: "positive", text: "NET P&L      +$241,205.40" },
  { type: "row", text: "POSITIONS    14 LIVE  ·  3 PENDING" },
  { type: "row", text: "EXPOSURE     $12.4M DELTA  ·  $2.1M VEGA" },
  { type: "row", text: "LAST FILL    MOD-0042  SPY PAIR  14:32:08" },
];

const mobileMetrics = [
  { label: "FIRM AUM", value: "$48.2M" },
  { label: "LIVE MODELS", value: "14" },
  { label: "SHARPE (LTM)", value: "2.14" },
  { label: "SESSION P&L", value: "+$241K" },
];

function TerminalPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
      className="hidden border border-terminal-green bg-surface shadow-panel-glow md:block"
      aria-label="Live trading terminal display"
    >
      <div className="border-b border-border px-4 py-2">
        <span className="font-mono text-micro uppercase tracking-widest text-tobacco">
          Firm Terminal — Read Only
        </span>
      </div>
      <div className="h-terminal-panel overflow-hidden p-4 font-mono text-xs leading-relaxed">
        <div className="animate-terminal-scroll space-y-1">
          {[...terminalLines, ...terminalLines].map((line, index) => (
            <div
              key={index}
              className={
                line.type === "header"
                  ? "text-terminal-green"
                  : line.type === "positive"
                    ? "text-gold"
                    : line.type === "divider"
                      ? "text-border"
                      : "text-tan"
              }
            >
              {line.text}
            </div>
          ))}
        </div>
        <span className="inline-block animate-blink text-terminal-green">
          █
        </span>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const words = headline.split(" ");

  return (
    <section
      className="relative min-h-screen overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, #1A2016 0%, #0D0F0C 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-grid grid min-h-[calc(100vh-6rem)] grid-cols-1 items-center gap-12 py-section-y-mobile md:grid-cols-12 md:gap-8 md:py-section-y">
        <div className="md:col-span-7">
          <h1
            id="hero-heading"
            className="font-display text-hero-mobile text-off-white md:text-hero"
          >
            {words.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="mr-1 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            className="mt-6 max-w-copy text-lg text-tan"
          >
            A proprietary trading firm operating on a general partnership model.
            Our traders deploy firm capital through a curated library of
            systematic models — backtested, stored, and executed with
            institutional discipline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link href="/access" className="btn-primary" aria-label="Start trading with 806 Brokers">
              Start Trading
            </Link>
            <Link
              href="/models"
              className="btn-ghost"
              aria-label="View the model library"
            >
              View the Model Library
            </Link>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-4 border border-border bg-background-secondary p-4 md:hidden">
            {mobileMetrics.map((metric) => (
              <div key={metric.label}>
                <p className="mono-label">{metric.label}</p>
                <p className="mt-1 font-mono text-sm text-terminal-green">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          <TerminalPanel />
        </div>
      </div>
    </section>
  );
}
