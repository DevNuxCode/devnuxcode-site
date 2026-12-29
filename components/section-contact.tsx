"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/hooks/use-language"
import { 
  Card, 
  CardContent 
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import { toast } from "sonner"

export function ContactSection() {
  const { content } = useLanguage()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [plan, setPlan] = useState("")
  const [isFormValid, setIsFormValid] = useState(false)

  useEffect(() => {
    // Plan elegido desde la sección de planes
    const onSelect = (e: Event) => setPlan((e as CustomEvent<string>).detail)
    window.addEventListener("select-plan", onSelect)
    return () => window.removeEventListener("select-plan", onSelect)
  }, [])

  useEffect(() => {
    // Validate form
    setIsFormValid(
      name.trim() !== "" && 
      phone.trim() !== "" && 
      email.trim() !== "" && 
      plan !== ""
    )
  }, [name, phone, email, plan])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!isFormValid) {
      toast.error(content.contact.form.error)
      return
    }

    // Get the plan name based on the selected plan id
    let planName = ""
    if (content?.products?.plans) {
      const selectedPlan = content.products.plans.find(p => p.id === plan)
      if (selectedPlan) {
        planName = selectedPlan.name
      }
    }

    // Prepare the WhatsApp message
    const message = encodeURIComponent(`Nombre: ${name}\nTeléfono: ${phone}\nEmail: ${email}\nPlan: ${planName}`)
    const whatsappUrl = `https://wa.me/${content?.contact?.info?.phone.replace(/\+/g, '')}?text=${message}`

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank")

    // Reset form
    setName("")
    setPhone("")
    setEmail("")
    setPlan("")

    // Show toast
    toast.success(content.contact.form.success)
  }

  return (
    <section id="contact" className="border-t py-20 md:py-28">
      <div className="container">
        <SectionHeading title={content.contact.title} description={content.contact.description} />

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Card className="h-full">
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">{content?.contact?.form?.name}</Label>
                    <Input 
                      id="name" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">{content?.contact?.form?.phone}</Label>
                    <Input 
                      id="phone" 
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">{content?.contact?.form?.email}</Label>
                    <Input 
                      id="email" 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="plan">{content?.contact?.form?.plan}</Label>
                    <Select 
                      value={plan}
                      onValueChange={setPlan}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={content?.contact?.form?.planOptions[0]} />
                      </SelectTrigger>
                      <SelectContent>
                        {content?.products?.plans.map((p) => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={!isFormValid}
                  >
                    {content?.contact?.form?.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center">
            <div className="w-full h-[400px] rounded-xl overflow-hidden border relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.3325395304414!2d-122.01116148469805!3d37.33463524513264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb59127ce078f%3A0x18e1c3ce7becf1b!2sApple%20Park!5e0!3m2!1sen!2sus!4v1623501891756!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="DevNuxCode location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}