function Part({ label, text, items, table }) {
  return (
    <div>
      {label && <h5 className="font-semibold text-ink">{label}</h5>}
      {text && <p className="mt-1">{text}</p>}
      {items && (
        <ol className="mt-1 list-decimal space-y-1 pl-5">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )}
      {table && (
        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                {table[0].map((cell) => (
                  <th key={cell} className="border border-peach-line bg-peach-soft px-2 py-1">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.slice(1).map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i} className="border border-peach-line px-2 py-1">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function KitGuide({ sections }) {
  return (
    <div className="mt-4 divide-y divide-peach-line border-t border-peach-line">
      {sections.map((section) => (
        <section key={section.title} className="py-6 last:pb-0">
          <h4 className="font-heading text-lg font-semibold text-peach-deep">
            {section.title}
          </h4>
          <div className="mt-3 space-y-3 text-sm text-navy/80">
            {section.parts.map((part, i) => (
              <Part key={i} {...part} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
