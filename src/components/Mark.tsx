/*
  The mark: one table seen from above, split by its net.
  The net is the gap; its two ends stick out past the edges, as a real net does.
  Proportions follow the unit, 2740 × 1525.
*/
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 28" className={className} fill="currentColor" aria-hidden="true">
      <rect x="0" y="4" width="18.8" height="20" />
      <rect x="21.2" y="4" width="18.8" height="20" />
      <rect x="18.8" y="0" width="2.4" height="3.2" />
      <rect x="18.8" y="24.8" width="2.4" height="3.2" />
    </svg>
  );
}
