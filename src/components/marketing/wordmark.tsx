import Link from "next/link";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-display text-[1.6rem] leading-none font-medium tracking-tight whitespace-nowrap text-charcoal",
        className,
      )}
    >
      Vow <span className="text-rose-ink italic">&amp;</span> Venue
    </Link>
  );
}
