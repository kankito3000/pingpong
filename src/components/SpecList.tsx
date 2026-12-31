/*
  Facts about a spot. Facts nobody has checked yet are gathered into one last row instead of being hidden,
  so the page is honest about what it does not know without repeating itself.
*/
export function SpecList({ items }: { items: { term: string; value: React.ReactNode | null }[] }) {
  const known = items.filter((i) => i.value !== null && i.value !== "");
  const unknown = items.filter((i) => i.value === null || i.value === "");
  return (
    <dl className="max-w-[38rem] space-y-4">
      {known.map(({ term, value }) => (
        <Row key={term} term={term}>
          {value}
        </Row>
      ))}
      {unknown.length > 0 && (
        <Row term="Still to check">
          <span className="text-steel">{unknown.map((u) => u.term.toLowerCase()).join(", ")}</span>
        </Row>
      )}
    </dl>
  );
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[8.5rem_1fr] gap-x-4 sm:grid-cols-[11rem_1fr]">
      <dt className="text-steel">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}
