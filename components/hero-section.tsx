"use client"

import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contato")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />

      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "rgb(236, 72, 153)", stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: "rgb(168, 85, 247)", stopOpacity: 0.3 }} />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="15" fill="url(#grad1)" />
          <circle cx="80" cy="80" r="20" fill="url(#grad1)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-balance leading-tight">
              Realce sua beleza natural com um toque profissional
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Transforme seu visual com maquiagem profissional e design de sobrancelhas personalizado
            </p>
            <Button
              onClick={scrollToContact}
              size="lg"
              className="rounded-full shadow-lg hover:shadow-xl transition-all text-lg px-8 py-6"
            >
              Agende seu horário
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/professional-makeup-artist-working-on-client-with-.jpg"
                alt="Maquiadora profissional"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
