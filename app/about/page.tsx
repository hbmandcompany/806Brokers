import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "806 Brokers is a proprietary trading firm operating as a general partnership. Learn about our structure, philosophy, and global presence.",
};

const principles = [
  {
    title: "Process Over Prediction",
    body: "We do not forecast markets. We design systems that respond to statistical regularities with defined risk parameters, position sizing rules, and exit criteria. Conviction is earned through backtesting, not intuition.",
  },
  {
    title: "Capital Alignment",
    body: "Every partner trades firm capital alongside their colleagues. There is no principal-agent mismatch, no fee extraction from outside investors, and no incentive to gather assets. Performance is the only metric that matters.",
  },
  {
    title: "Infrastructure First",
    body: "Research infrastructure on general.exchange, model storage on floppydisk.cc, and execution through Interactive Brokers form a closed loop. Technology is not a support function — it is the foundation of our edge.",
  },
];

const offices = [
  {
    city: "Dallas",
    role: "Global Headquarters",
    detail:
      "Founded in the Texas Panhandle ethos — area code 806 — and headquartered in the Dallas Arts District. Research, risk, and senior partnership operations.",
  },
  {
    city: "New York",
    role: "Execution & Markets",
    detail:
      "Proximity to US equity and derivatives markets. Real-time monitoring, execution oversight, and institutional counterparty relationships.",
  },
  {
    city: "London",
    role: "European Coverage",
    detail:
      "Cross-asset research, FX and rates strategies, and European session execution. Mayfair-adjacent institutional presence without the theatre.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="The Firm"
        title="Serious People. Serious Capital."
        description="806 Brokers is a proprietary trading firm structured as a general partnership. We deploy systematic strategies on our own capital — no outside investors, no retail product, no compromise on discipline."
      />

      <section id="partnership" className="section-padding">
        <div className="container-grid">
          <SectionReveal>
            <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
              <FadeUpItem className="md:col-span-5">
                <p className="mono-label mb-4">Structure</p>
                <h2 className="display-heading text-4xl">
                  The General Partnership Model
                </h2>
              </FadeUpItem>
              <FadeUpItem className="md:col-span-7">
                <div className="space-y-6 text-tan">
                  <p>
                    806 Brokers operates as a general partnership — a structure
                    as old as modern finance and as relevant today as it was on
                    the trading floors of the 1980s. Partners and employees
                    share in the profits and losses of the firm&apos;s trading
                    book. There is no external capital, no fund administration
                    layer, and no misaligned fee structure.
                  </p>
                  <p>
                    Traders accepted into the partnership receive access to the
                    full model library stored on floppydisk.cc, the research
                    and backtesting environment on general.exchange, and
                    institutional execution through Interactive Brokers. Capital
                    allocation is determined by track record, risk discipline,
                    and contribution to the firm&apos;s systematic edge.
                  </p>
                  <p>
                    This is not a remote prop firm offering funded accounts.
                    This is not a hedge fund raising outside capital. This is a
                    closed partnership of systematic traders deploying
                    proprietary algorithms on firm capital — with the
                    infrastructure, culture, and accountability that structure
                    demands.
                  </p>
                </div>
              </FadeUpItem>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section
        id="philosophy"
        className="bg-background-secondary section-padding"
      >
        <div className="container-grid">
          <SectionReveal>
            <FadeUpItem>
              <p className="mono-label mb-4">Philosophy</p>
              <h2 className="display-heading mb-16 text-4xl">
                What We Believe
              </h2>
            </FadeUpItem>

            <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
              {principles.map((principle) => (
                <FadeUpItem key={principle.title}>
                  <h3 className="display-heading text-xl">{principle.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-tan">
                    {principle.body}
                  </p>
                </FadeUpItem>
              ))}
            </div>

            <FadeUpItem>
              <blockquote className="mx-auto mt-20 max-w-3xl text-center">
                <hr className="mx-auto mb-10 w-16 border-gold" />
                <p className="font-display text-3xl italic text-off-white md:text-pull-quote">
                  &ldquo;We are not in the business of being right. We are in
                  the business of being systematic.&rdquo;
                </p>
                <hr className="mx-auto mt-10 w-16 border-gold" />
              </blockquote>
            </FadeUpItem>
          </SectionReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-grid">
          <SectionReveal>
            <FadeUpItem>
              <p className="mono-label mb-4">Global Presence</p>
              <h2 className="display-heading mb-12 text-4xl">Three Cities</h2>
            </FadeUpItem>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {offices.map((office) => (
                <FadeUpItem key={office.city}>
                  <div className="border border-border bg-surface p-8">
                    <p className="font-display text-3xl text-off-white">
                      {office.city}
                    </p>
                    <p className="mono-label mt-2 text-gold">{office.role}</p>
                    <p className="mt-4 text-sm leading-relaxed text-tan">
                      {office.detail}
                    </p>
                  </div>
                </FadeUpItem>
              ))}
            </div>

            <FadeUpItem>
              <div className="mt-16 border border-border bg-background-secondary p-8 text-center md:p-12">
                <p className="display-heading text-2xl">
                  Interested in the partnership?
                </p>
                <p className="mx-auto mt-4 max-w-lg text-tan">
                  We review a limited number of applications each quarter.
                  Systematic trading experience and institutional temperament
                  are prerequisites.
                </p>
                <Link
                  href="/access"
                  className="btn-primary mt-8 inline-flex"
                  aria-label="Request partnership access"
                >
                  Request Access
                </Link>
              </div>
            </FadeUpItem>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
