type FiltersPreviewProps = {
  grayscaleUrl: string | null;
  blurUrl: string | null;
  edgeUrl: string | null;
};

export function FiltersPreview({
  grayscaleUrl,
  blurUrl,
  edgeUrl,
}: FiltersPreviewProps) {
  const cards = [
    { title: "Grayscale", src: grayscaleUrl },
    { title: "Blur", src: blurUrl },
    { title: "Edge", src: edgeUrl },
  ];

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-300">
        Filters Preview
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {cards.map((card) => (
          <article
            key={card.title}
            className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70"
          >
            <div className="border-b border-slate-800 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              {card.title}
            </div>
            {card.src ? (
              <img src={card.src} alt={card.title} className="h-36 w-full object-cover" />
            ) : (
              <div className="flex h-36 items-center justify-center text-xs text-slate-500">
                Run analysis to render output
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
