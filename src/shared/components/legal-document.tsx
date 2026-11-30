export function LegalDocument({
  eyebrow,
  title,
  paragraphs,
}: {
  eyebrow: string
  title: string
  paragraphs: unknown
}) {
  if (
    !Array.isArray(paragraphs) ||
    !paragraphs.every(
      (paragraph): paragraph is string => typeof paragraph === "string",
    )
  ) {
    throw new Error(`Invalid legal content for "${title}"`)
  }

  return (
    <article className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">{title}</h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-[#A7B8AF]">
        {paragraphs.map((paragraph, index) => (
          <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
