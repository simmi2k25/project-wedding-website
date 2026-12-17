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
      Hitsim <span className="text-rose-ink italic">Studio</span>
    </Link>
  );
}
