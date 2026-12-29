"use client"

import { useLanguage } from "@/hooks/use-language"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

type Development = {
  name: string
  description: string
  link: string
  helpLink?: string
  tags: string[]
}

export function DevelopmentsSection() {
  const { content } = useLanguage()
  const list: Development[] = content.developments.list

  return (
    <section id="developments" className="border-t bg-muted py-20 md:py-28">
      <div className="container">
        <SectionHeading title={content.developments.title} description={content.developments.description} />
        <div className="grid gap-6 lg:grid-cols-2">
          {list.map((item, index) => (
            <article key={item.name} className="flex flex-col rounded-2xl border bg-card p-7 md:p-9">
              {/* Bloques tipo "módulo" con lo que incluye cada desarrollo */}
              <ul className="mb-8 grid grid-cols-2 content-start gap-2 sm:grid-cols-3 lg:min-h-[7rem]">
                {item.tags.map((tag, i) => (
                  <li
                    key={tag}
                    className={cn(
                      "rounded-md border border-dashed px-3 py-3 text-sm font-medium",
                      i % 3 === index ? "border-flow bg-flow/10" : "border-primary/50 bg-primary/5"
                    )}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <h3 className="mb-3 text-3xl font-bold tracking-tight">{item.name}</h3>
              <p className="mb-8 text-lg text-muted-foreground">{item.description}</p>
              <div className="mt-auto flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <a href={item.link} target="_blank" rel="noopener noreferrer"
                    aria-label={`${content.buttons.visit} ${item.name}`}>
                    {content.buttons.visit}
                  </a>
                </Button>
                {item.helpLink && (
                  <Button size="lg" variant="outline" asChild>
                    <a href={item.helpLink} target="_blank" rel="noopener noreferrer">
                      {content.buttons.help}
                    </a>
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
