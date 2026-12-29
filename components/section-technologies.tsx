"use client"

import { useLanguage } from "@/hooks/use-language"
import { SectionHeading } from "@/components/section-heading"
import TechIcon from "@/components/tech-icon"

export function TechnologiesSection() {
  const { content } = useLanguage()

  return (
    <section id="technologies" className="border-t py-20 md:py-28">
      <div className="container">
        <SectionHeading title={content.technologies.title} description={content.technologies.description} />
        <dl className="divide-y border-y">
          {content.technologies.categories.map((category) => (
            <div key={category.name} className="grid gap-4 py-7 md:grid-cols-[1fr_3fr] md:items-center">
              <dt className="font-display text-xl font-semibold">{category.name}</dt>
              <dd className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                {category.techs.map((tech) => (
                  <span key={tech} className="flex items-center gap-3">
                    <TechIcon name={tech} className="text-2xl text-primary" />
                    <span className="font-medium">{tech}</span>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
