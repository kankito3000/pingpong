/*
  A dimension line, as on a drawing. It runs the width of the page and reads 2740:
  one table length. Used once, in the footer.
*/
export function DimensionLine({ label }: { label: string }) {
  return (
    <div className="flex items-center text-note text-steel nums" aria-hidden="true">
      <span className="h-3 w-px bg-ink" />
      <span className="h-px flex-1 bg-ink" />
      <span className="px-3">{label}</span>
      <span className="h-px flex-1 bg-ink" />
      <span className="h-3 w-px bg-ink" />
    </div>
  );
}
