import { formatDate } from "@/lib/format";

/** Whether anyone has played here, in words. */
export function spotStatus({ status, checkedOn }: { status: "desk" | "checked"; checkedOn?: string }) {
  if (status === "desk") return "Not played yet";
  return checkedOn ? `Played ${formatDate(checkedOn)}` : "Played in person";
}
