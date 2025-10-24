type TocItem = {
  id: string;
  title: string;
};

type TableOfContentsProps = {
  items: TocItem[];
};

export function TableOfContents({ items }: TableOfContentsProps) {
  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-24 hidden h-[calc(100vh-6rem)] w-64 shrink-0 overflow-y-auto rounded-xl border border-slate-100 bg-white p-6 shadow-sm lg:block"
    >
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Blueprint
      </h2>
      <ol className="mt-4 space-y-3 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="transition-colors hover:text-slate-900"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
