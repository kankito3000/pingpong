/*
  Every page is made of these two pieces, on the same split:
  the name of the thing on the left, the thing itself on the right.
*/
export function PageIntro({
  title,
  children,
  before,
}: {
  title: string;
  children?: React.ReactNode;
  before?: React.ReactNode;
}) {
  return (
    <div className="wrap">
      {before && <div className="mb-[var(--close)]">{before}</div>}
      <div className="halves max-md:!gap-y-[var(--apart)]">
        <h1 className="text-title">{title}</h1>
        {children && <div className="max-w-[34rem] text-heading font-normal md:pt-2">{children}</div>}
      </div>
    </div>
  );
}

export function Section({
  title,
  action,
  children,
  id,
}: {
  title: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="wrap halves" aria-labelledby={id}>
      <div>
        <h2 id={id} className="text-heading">
          {title}
        </h2>
        {action && <div className="mt-2 text-steel">{action}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
