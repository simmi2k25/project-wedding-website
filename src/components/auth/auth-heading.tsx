export function AuthHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h1 className="font-display text-4xl leading-tight font-medium text-charcoal md:text-5xl">
        {title}
      </h1>
      {children ? <p className="mt-3 text-charcoal/80">{children}</p> : null}
    </div>
  );
}
