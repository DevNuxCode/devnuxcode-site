"use client"

import { useState } from "react"
import { useLanguage } from "@/hooks/use-language"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const { content } = useLanguage()
  const [active, setActive] = useState(0)
  const hero = content.hero
  const flow = hero.flows[active]

  return (
    <section id="home" className="flex min-h-screen items-center pt-24 pb-16">
      <div className="container grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="mb-6 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">
            {hero.title}
          </h1>
          <p className="mb-9 max-w-xl text-lg text-muted-foreground md:text-xl">{hero.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="#contact">{hero.cta}</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#developments">{hero.secondary}</a>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-6 md:p-8">
          <p className="mb-4 font-display text-xl font-semibold">{hero.flowTitle}</p>
          <div className="mb-8 flex flex-wrap gap-2">
            {hero.flows.map((f, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  i === active ? "border-primary bg-primary text-primary-foreground" : "hover:bg-accent"
                )}
              >
                {f.name}
              </button>
            ))}
          </div>

          <ol key={active} aria-live="polite">
            {flow.steps.map((step, i) => (
              <li
                key={i}
                className="flow-step relative flex gap-4 pb-6 last:pb-0"
                style={{ animationDelay: `${i * 110}ms` }}
              >
                {i < flow.steps.length - 1 && (
                  <span aria-hidden className="absolute left-[7px] top-5 h-full w-0.5 bg-flow/50" />
                )}
                <span aria-hidden className="relative mt-1.5 h-4 w-4 shrink-0 rounded-full border-4 border-flow bg-card" />
                <div>
                  <p className="font-semibold leading-snug">{step.title}</p>
                  <p className="text-sm text-muted-foreground">{step.tool}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
