/*
  Facts about a spot, as a two-column list.
  Facts nobody has checked yet are gathered into one last row instead of being hidden,
  so the page is honest about what it does not know without repeating itself.
*/
export function SpecList({ items }: { items: { term: string; value: React.ReactNode | null }[] }) {
  const known = items.filter((i) => i.value !== null && i.value !== "");
  const unknown = items.filter((i) => i.value === null || i.value === "");
  return (
    <dl className="rule-b">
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
    <div className="rule-t grid grid-cols-[7.5rem_1fr] gap-x-4 py-2.5 md:grid-cols-[9rem_1fr]">
      <dt className="text-small text-steel">{term}</dt>
      <dd className="text-small md:text-body">{children}</dd>
    </div>
  );
}
