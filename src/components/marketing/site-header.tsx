import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { marketingNav } from "@/content/site";
import { MobileNav } from "./mobile-nav";
import { NavLink } from "./nav-link";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-ivory/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {marketingNav.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={buttonVariants({
              variant: "ghost",
              size: "xl",
              className: "hidden md:inline-flex",
            })}
          >
            Sign in
          </Link>
          <Link
            href="/explore"
            className={buttonVariants({ size: "xl", className: "hidden md:inline-flex" })}
          >
            Create invitation
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
