import Link from "next/link";
import { footerNav, site } from "@/content/site";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-cream/60">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Wordmark />
          <p className="mt-4 font-display text-lg text-charcoal/90 italic">{site.promise}</p>
        </div>
        {Object.entries(footerNav).map(([group, links]) => (
          <nav key={group} aria-label={group}>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-charcoal uppercase">
              {group}
            </h2>
            <ul className="mt-4 space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-charcoal/80 hover:text-rose-ink hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="container-page py-5 text-xs text-charcoal/75">
          © {site.name}. Made with care in India.
        </p>
      </div>
    </footer>
  );
}
