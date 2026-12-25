const words = ['Strength', 'Conditioning', 'Personal training', 'Fat loss', 'Muscle', 'Discipline']

export function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-border bg-primary py-4" aria-hidden="true">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {row.map((word, i) => (
              <span
                key={`${copy}-${i}`}
                className="flex items-center gap-8 pr-8 font-display text-2xl uppercase tracking-wide text-primary-foreground md:text-3xl"
              >
                {word}
                <span className="size-2 rotate-45 bg-background" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
