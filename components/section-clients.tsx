"use client"

import { useLanguage } from "@/hooks/use-language"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SectionHeading } from "@/components/section-heading"

export function ClientsSection() {
  const { content } = useLanguage()

  return (
    <section id="clients" className="border-t bg-muted py-20 md:py-28">
      <div className="container">
        <SectionHeading title={content.clients.title} description={content.clients.description} />
        <div className="grid gap-10 md:grid-cols-3">
          {content.clients.testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col border-t-2 border-flow pt-6">
              <blockquote className="mb-6 text-lg">“{t.text}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={t.image} alt="" />
                  <AvatarFallback>{t.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.company}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
