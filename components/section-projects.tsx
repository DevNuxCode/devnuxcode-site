"use client"

import { useLanguage } from "@/hooks/use-language"
import { SectionHeading } from "@/components/section-heading"

export function ProjectsSection() {
  const { content } = useLanguage()

  return (
    <section id="projects" className="border-t py-20 md:py-28">
      <div className="container">
        <SectionHeading title={content.projects.title} description={content.projects.description} />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {content.projects.list.map((project) => (
            <article key={project.name} className="flex flex-col">
              <img src={project.image} alt={project.name} loading="lazy"
                className="mb-4 aspect-video w-full rounded-lg border object-cover" />
              <h3 className="mb-1 text-xl font-semibold">{project.name}</h3>
              <p className="mb-2 text-muted-foreground">{project.description}</p>
              <p className="mb-3 text-sm text-muted-foreground">{project.technologies.join(", ")}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer"
                aria-label={`${content.buttons.viewProject}: ${project.name}`}
                className="mt-auto self-start font-semibold text-primary underline underline-offset-4">
                {content.buttons.viewProject}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
