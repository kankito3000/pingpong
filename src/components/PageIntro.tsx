/* The top of every index page: a title and one plain paragraph that answers "what is this page?" */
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
    <div className="wrap pt-10 pb-10 md:pt-20 md:pb-16">
      {before && <div className="mb-5 md:mb-8">{before}</div>}
      <div className="grid-page gap-y-6">
        <h1 className="col-span-full text-title md:col-span-7">{title}</h1>
        {children && (
          <div className="col-span-full max-w-[34rem] text-lead md:col-span-5 md:pt-3">{children}</div>
        )}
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
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="wrap" aria-labelledby={id}>
      <div className="mb-5 flex items-baseline justify-between gap-6 md:mb-7">
        <h2 id={id} className="text-heading">
          {title}
        </h2>
        {action && <div className="text-small font-medium md:text-body">{action}</div>}
      </div>
      {children}
    </section>
  );
}
