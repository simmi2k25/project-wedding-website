export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-border bg-cream/50">
      <div className="container-page py-14 text-center md:py-20">
        {eyebrow ? (
          <p className="text-xs font-semibold tracking-[0.22em] text-rose-ink uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mx-auto mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-medium text-charcoal md:text-6xl">
          {title}
        </h1>
        {children ? (
          <div className="mx-auto mt-5 max-w-2xl text-base text-charcoal/85 md:text-lg">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  id,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.22em] text-rose-ink uppercase">{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className="mt-3 font-display text-3xl leading-tight font-medium text-charcoal md:text-5xl"
      >
        {title}
      </h2>
      {children ? <p className="mt-4 text-charcoal/80 md:text-lg">{children}</p> : null}
    </div>
  );
}
