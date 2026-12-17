"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function NavLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "text-[0.95rem] text-charcoal/80 transition-colors hover:text-rose-ink aria-[current=page]:text-rose-ink aria-[current=page]:underline aria-[current=page]:decoration-rose aria-[current=page]:underline-offset-8",
        className,
      )}
    >
      {children}
    </Link>
  );
}
