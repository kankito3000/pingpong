import { formatDate } from "@/lib/format";

/* A small square label for things that are true about a page right now. */
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center border border-ink px-1.5 py-px text-note font-medium leading-tight">
      {children}
    </span>
  );
}

export function SpotStatus({ status, checkedOn }: { status: "desk" | "checked"; checkedOn?: string }) {
  if (status === "checked") {
    return <span className="text-steel">{checkedOn ? `Played ${formatDate(checkedOn)}` : "Played in person"}</span>;
  }
  return <span className="text-steel">Not played yet</span>;
}
