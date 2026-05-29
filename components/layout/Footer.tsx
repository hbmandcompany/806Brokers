import Link from "next/link";

const footerLinks = {
  Platform: [
    { href: "/platform", label: "General Exchange" },
    { href: "https://floppydisk.cc", label: "Model Storage", external: true },
    { href: "/models", label: "Model Library" },
  ],
  Firm: [
    { href: "/about", label: "About Us" },
    { href: "/about#partnership", label: "GP Structure" },
    { href: "/about#philosophy", label: "Philosophy" },
  ],
  Legal: [
    { href: "/access", label: "Request Access" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Use" },
  ],
  Contact: [
    { href: "mailto:access@806broker.com", label: "access@806broker.com" },
    { href: "#", label: "Dallas Office" },
    { href: "#", label: "London · New York" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-primary">
      <div className="container-grid section-padding pb-8 pt-16 md:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
          <div>
            <Link
              href="/"
              className="font-display text-2xl text-off-white"
              aria-label="806 Brokers home"
            >
              806 Brokers
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-tan">
              A proprietary trading firm operating systematic strategies on
              firm capital. Serious people, serious capital, serious systems.
            </p>
            <p className="mono-label mt-6 text-tobacco">
              Dallas · New York · London
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-gold">
                  {group}
                </h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-tobacco transition-colors hover:text-tan"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-tobacco transition-colors hover:text-tan"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <p className="font-mono text-xs text-tobacco">
            © {new Date().getFullYear()} 806 Brokers. All rights reserved.
            Proprietary and confidential.
          </p>
        </div>
      </div>
    </footer>
  );
}
