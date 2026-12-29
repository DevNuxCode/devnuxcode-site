export function SectionHeading({ title, description }: { title?: string; description?: string }) {
  return (
    <div className="mb-12 grid gap-3 md:grid-cols-2 md:items-end md:gap-12">
      <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
      <p className="max-w-md text-lg text-muted-foreground">{description}</p>
    </div>
  )
}
