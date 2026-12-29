"use client"

import { useLanguage } from "@/hooks/use-language"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import { Check } from "lucide-react"

export function ProductsSection() {
  const { content } = useLanguage()

  const choosePlan = (planId: string) => {
    window.dispatchEvent(new CustomEvent("select-plan", { detail: planId }))
  }

  return (
    <section id="products" className="border-t py-20 md:py-28">
      <div className="container">
        <SectionHeading title={content.products.title} description={content.products.description} />
        <div className="grid gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-3">
          {content.products.plans.map((plan) => (
            <div key={plan.id} className="flex flex-col bg-card p-7">
              <h3 className="mb-3 text-2xl font-bold">{plan.name}</h3>
              <p className="mb-5 text-muted-foreground lg:min-h-[7.5rem]">{plan.description}</p>
              <p className="mb-6 font-display text-4xl font-extrabold tabular-nums">{plan.price}</p>
              <Button className="mb-7 w-full" asChild>
                <a href="#contact" onClick={() => choosePlan(plan.id)}>{content.hero.cta}</a>
              </Button>
              <ul className="space-y-2.5 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex gap-2.5">
                    <Check size={17} className="mt-0.5 shrink-0 text-flow" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
