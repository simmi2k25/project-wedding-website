import { Bloom, Sprig } from "@/components/marketing/botanicals";
import { Wordmark } from "@/components/marketing/wordmark";
import { site } from "@/content/site";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <aside
        aria-hidden="true"
        className="relative hidden overflow-hidden bg-blush/60 lg:flex lg:flex-col lg:justify-end lg:p-14"
      >
        <Bloom className="absolute -top-20 -left-16 w-96 rotate-[-12deg] opacity-90" />
        <Bloom className="absolute top-40 -right-24 w-72 rotate-[30deg] opacity-70" />
        <Sprig className="absolute bottom-24 left-1/2 w-24 rotate-[-10deg]" />
        <p className="relative max-w-sm font-display text-4xl leading-tight text-charcoal italic">
          {site.promise}
        </p>
      </aside>
      <div className="flex flex-col">
        <header className="flex h-16 items-center px-6 md:px-10">
          <Wordmark />
        </header>
        <main
          id="main"
          className="flex flex-1 items-start justify-center px-6 pt-8 pb-16 md:items-center md:pt-0"
        >
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}
