"use client";

import { FormEvent, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionReveal, FadeUpItem } from "@/components/ui/SectionReveal";

export function AccessForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHeader
        label="Partnership Inquiry"
        title="Request Access"
        description="806 Brokers accepts a limited number of general partners each year. Complete the form below and our partnership committee will review your application."
      />

      <section className="section-padding">
        <div className="container-grid">
          <SectionReveal>
            <FadeUpItem>
              <div className="mx-auto max-w-xl">
                {submitted ? (
                  <div
                    className="border border-terminal-green bg-surface p-8 text-center"
                    role="status"
                  >
                    <p className="display-heading text-2xl">
                      Application Received
                    </p>
                    <p className="mt-4 text-tan">
                      Thank you for your interest in 806 Brokers. A member of
                      our partnership committee will contact you within ten
                      business days if your profile aligns with our current
                      requirements.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6 border border-border bg-background-secondary p-8"
                    aria-label="Request access form"
                  >
                    <div>
                      <label
                        htmlFor="name"
                        className="mono-label mb-2 block"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        className="w-full border border-border bg-background-primary px-4 py-3 font-body text-tan placeholder:text-tobacco focus:border-terminal-green focus:outline-none"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="firm"
                        className="mono-label mb-2 block"
                      >
                        Current Firm / Affiliation
                      </label>
                      <input
                        type="text"
                        id="firm"
                        name="firm"
                        required
                        className="w-full border border-border bg-background-primary px-4 py-3 font-body text-tan placeholder:text-tobacco focus:border-terminal-green focus:outline-none"
                        placeholder="Firm name or independent"
                      />
                    </div>

                    <div>
                      <label htmlFor="aum" className="mono-label mb-2 block">
                        Assets Under Management
                      </label>
                      <select
                        id="aum"
                        name="aum"
                        required
                        className="w-full border border-border bg-background-primary px-4 py-3 font-mono text-sm text-tan focus:border-terminal-green focus:outline-none"
                        aria-label="Select assets under management range"
                      >
                        <option value="">Select range</option>
                        <option value="under-10m">Under $10M</option>
                        <option value="10m-50m">$10M — $50M</option>
                        <option value="50m-100m">$50M — $100M</option>
                        <option value="100m-500m">$100M — $500M</option>
                        <option value="500m-plus">$500M+</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="strategy"
                        className="mono-label mb-2 block"
                      >
                        Strategy Focus
                      </label>
                      <textarea
                        id="strategy"
                        name="strategy"
                        required
                        rows={4}
                        className="w-full resize-none border border-border bg-background-primary px-4 py-3 font-body text-tan placeholder:text-tobacco focus:border-terminal-green focus:outline-none"
                        placeholder="Describe your systematic trading experience, strategy focus, and why you are interested in the GP structure."
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-primary w-full"
                      aria-label="Submit access request"
                    >
                      Submit Application
                    </button>

                    <p className="mono-label text-center">
                      No payment required. Institutional inquiries only.
                    </p>
                  </form>
                )}
              </div>
            </FadeUpItem>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
