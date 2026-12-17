import { Badge } from "@/components/ui/badge";
import type { TemplateFamily } from "@/content/site";
import { TemplatePreview } from "./template-preview";

/**
 * Pre-launch design card. There's no detail page or "choose" action yet
 * (Phase 3), so the card is informational, not a dead link.
 */
export function TemplateCard({ family }: { family: TemplateFamily }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-ivory p-6">
      <div className="rounded-xl bg-cream/70 px-6 py-8">
        <TemplatePreview
          family={family}
          className="transition-transform duration-500 group-hover:-translate-y-1"
        />
      </div>
      <div className="mt-6 flex items-center gap-2">
        <Badge variant="secondary" className="bg-cream text-charcoal">
          {family.tier}
        </Badge>
        <Badge variant="outline" className="text-charcoal/80">
          In the studio
        </Badge>
      </div>
      <h3 className="mt-3 font-display text-2xl font-medium text-charcoal">{family.name}</h3>
      <p className="text-sm text-rose-ink">{family.mood}</p>
      <p className="mt-3 text-charcoal/80">{family.description}</p>
    </article>
  );
}
