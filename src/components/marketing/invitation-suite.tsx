import { Bloom, Sprig } from "./botanicals";

/**
 * Hero artwork: a pocket-fold invitation suite built from CSS and SVG.
 * The names are sample content and are labelled as such.
 */
export function InvitationSuite() {
  return (
    <figure className="@container relative mx-auto aspect-[5/4] w-full max-w-[560px] select-none">
      {/* envelope */}
      <div className="absolute top-[30%] right-[1%] h-[52%] w-[46%] rotate-[7deg] rounded-md bg-[#e2bfbd] shadow-[0_18px_40px_-18px_rgba(52,49,47,0.45)]">
        <div className="absolute inset-x-0 top-0 h-[62%] bg-[#d9b0ae] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      </div>

      {/* pocket folder */}
      <div className="absolute top-[7%] left-[8%] h-[84%] w-[60%] -rotate-[3deg] rounded-md bg-[#d8c9b8] shadow-[0_24px_50px_-20px_rgba(52,49,47,0.5)]">
        <div className="absolute inset-y-0 left-0 w-[18%] rounded-l-md bg-[#cbbba8] [clip-path:polygon(0_0,100%_8%,100%_92%,0_100%)]" />

        {/* invitation card */}
        <div className="absolute inset-y-[6%] right-[7%] left-[16%] overflow-hidden rounded-[3px] border-[3px] border-[#e3c3c1] bg-ivory px-[7%] pt-[21%] text-center shadow-sm">
          <Bloom className="absolute -top-[12%] -left-[13%] w-[50%] rotate-[-18deg]" />
          <Bloom className="absolute -top-[13%] right-[-17%] w-[40%] rotate-[24deg] opacity-90" />
          <p className="text-[1.55cqw] tracking-[0.22em] text-charcoal/80 uppercase">
            Together with their families
          </p>
          <p className="mt-[5%] font-display text-[6.4cqw] leading-[0.95] text-rose-ink italic">
            Aanya
          </p>
          <p className="font-display text-[2.8cqw] text-charcoal/80 italic">and</p>
          <p className="font-display text-[6.4cqw] leading-[0.95] text-rose-ink italic">Kabir</p>
          <p className="mt-[6%] text-[1.55cqw] tracking-[0.2em] text-charcoal uppercase">
            Sat · 13 Feb 2027
          </p>
          <p className="mt-[2%] font-display text-[2.6cqw] text-charcoal">Udaipur, Rajasthan</p>
          <div className="mx-auto mt-[7%] h-px w-1/3 bg-rose/70" />
          <p className="mt-[4%] font-display text-[2.2cqw] text-charcoal/80 italic">
            Five functions · RSVP inside
          </p>
        </div>
      </div>

      {/* monogram tag */}
      <div className="absolute top-[38%] right-[19%] grid aspect-square w-[17%] rotate-[4deg] place-items-center rounded-[3px] border-[3px] border-[#e3c3c1] bg-ivory shadow-md">
        <span className="font-display text-[3.6cqw] tracking-wide text-charcoal">A&amp;K</span>
      </div>

      <Sprig className="absolute bottom-[-4%] left-[-2%] w-[14%] rotate-[-30deg]" />
      <Sprig className="absolute top-[-2%] right-[6%] w-[12%] rotate-[150deg]" />

      <figcaption className="absolute right-0 bottom-[-9%] text-xs text-charcoal/70">
        Sample invitation, Floral Blush design
      </figcaption>
    </figure>
  );
}
