import type { TemplateFamily } from "@/content/site";
import { cn } from "@/lib/utils";
import { Bloom } from "./botanicals";

/**
 * A phone-sized mood preview of a design direction, drawn in CSS.
 * Replaced by real rendered template screenshots in Phase 3.
 */
export function TemplatePreview({
  family,
  className,
}: {
  family: TemplateFamily;
  className?: string;
}) {
  const [light, soft, mid, deep] = family.palette;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto aspect-[9/16] w-full max-w-[220px] overflow-hidden rounded-[1.6rem] border-[6px] border-charcoal/90 shadow-[0_20px_40px_-22px_rgba(52,49,47,0.6)]",
        className,
      )}
      style={{ background: `linear-gradient(180deg, ${light} 0%, ${soft} 100%)` }}
    >
      <Motif family={family} />
      <div className="absolute inset-x-0 top-[40%] px-4 text-center">
        <p
          className="text-[0.5rem] tracking-[0.25em] uppercase"
          style={{ color: deep, opacity: 0.85 }}
        >
          The wedding of
        </p>
        <p className="mt-1 font-display text-[1.7rem] leading-none italic" style={{ color: deep }}>
          Aanya
        </p>
        <p className="font-display text-sm italic" style={{ color: deep }}>
          &amp;
        </p>
        <p className="font-display text-[1.7rem] leading-none italic" style={{ color: deep }}>
          Kabir
        </p>
        <div className="mx-auto mt-3 h-px w-10" style={{ background: mid }} />
      </div>
      <div className="absolute inset-x-3 bottom-4 space-y-1.5">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5"
            style={{ background: "rgba(255,255,255,0.7)" }}
          >
            <span className="size-4 shrink-0 rounded-full" style={{ background: mid }} />
            <span className="h-1.5 flex-1 rounded-full" style={{ background: soft }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Motif({ family }: { family: TemplateFamily }) {
  const [, soft, mid, deep] = family.palette;
  switch (family.key) {
    case "royal-gulabi":
      return (
        <div className="absolute inset-x-6 top-5 h-[34%]">
          <div
            className="absolute inset-0 rounded-t-full border-[3px]"
            style={{ borderColor: mid, background: `${deep}1a` }}
          />
          <div
            className="absolute inset-x-[22%] top-[18%] bottom-0 rounded-t-full"
            style={{ background: deep, opacity: 0.85 }}
          />
          <div className="absolute inset-y-[30%] left-1/2 w-px" style={{ background: mid }} />
        </div>
      );
    case "floral-blush":
      return (
        <>
          <Bloom className="absolute -top-6 -left-8 w-32 rotate-[-15deg]" />
          <Bloom className="absolute -top-4 -right-10 w-24 rotate-[30deg]" />
        </>
      );
    case "minimal-ivory":
      return (
        <div className="absolute inset-3 rounded-[1rem] border" style={{ borderColor: mid }} />
      );
    case "traditional-indian":
      return (
        <div className="absolute inset-x-0 top-0 flex justify-center gap-1 pt-4">
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              className="block size-5 rotate-45 rounded-[3px]"
              style={{ background: i % 2 ? mid : soft, outline: `2px solid ${deep}33` }}
            />
          ))}
        </div>
      );
    default:
      return (
        <>
          <span
            className="absolute top-6 left-4 size-14 rounded-full"
            style={{ background: mid }}
          />
          <span
            className="absolute top-12 right-5 size-12 rotate-12 rounded-md"
            style={{ background: soft, outline: `2px solid ${deep}` }}
          />
          <span
            className="absolute top-3 right-14 size-6 rounded-sm"
            style={{ background: deep, opacity: 0.8 }}
          />
        </>
      );
  }
}
