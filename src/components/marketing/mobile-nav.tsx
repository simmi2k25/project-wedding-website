"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { marketingNav } from "@/content/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon-xl" className="lg:hidden" aria-label="Open menu" />
        }
      >
        <MenuIcon className="size-5" />
      </SheetTrigger>
      <SheetContent side="right" className="w-[82%] bg-ivory p-6">
        <SheetTitle className="font-display text-2xl font-medium">Menu</SheetTitle>
        <nav aria-label="Mobile" className="mt-4 flex flex-col">
          {marketingNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="border-b border-border py-4 text-lg text-charcoal"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/explore"
          onClick={close}
          className={buttonVariants({ size: "xl", className: "mt-6 w-full" })}
        >
          Create invitation
        </Link>
        <Link
          href="/login"
          onClick={close}
          className={buttonVariants({ variant: "outline", size: "xl", className: "mt-3 w-full" })}
        >
          Sign in
        </Link>
      </SheetContent>
    </Sheet>
  );
}
