import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      data-reveal=""
      className={cn(
        'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground',
        className,
      )}
    >
      <span className="h-px w-10 bg-primary" aria-hidden="true" />
      {children}
    </p>
  )
}

export function DisplayHeading({
  lines,
  as: Tag = 'h2',
  className,
}: {
  lines: React.ReactNode[]
  as?: 'h2' | 'h3'
  className?: string
}) {
  return (
    <Tag
      data-reveal-lines=""
      className={cn(
        'font-display text-[clamp(2.75rem,7vw,6rem)] uppercase leading-[0.9] tracking-tight text-balance text-foreground',
        className,
      )}
    >
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <span style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
