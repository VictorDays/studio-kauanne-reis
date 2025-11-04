"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    text: "Simplesmente perfeito! A maquiagem ficou impecável e durou o dia todo. Super recomendo!",
    rating: 5,
  },
  {
    name: "Ana Costa",
    text: "O design de sobrancelhas transformou meu rosto! Profissional incrível e muito atenciosa.",
    rating: 5,
  },
  {
    name: "Juliana Santos",
    text: "Melhor experiência! Ambiente acolhedor e resultado maravilhoso. Voltarei com certeza!",
    rating: 5,
  },
  {
    name: "Carla Oliveira",
    text: "Profissionalismo e qualidade excepcionais. Me senti linda e confiante!",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="depoimentos" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">O Que Dizem Nossas Clientes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Depoimentos reais de clientes satisfeitas
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 shadow-xl">
            <CardContent className="p-8 md:p-12">
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl text-center font-medium mb-6 leading-relaxed">
                "{testimonials[currentIndex].text}"
              </blockquote>
              <p className="text-center text-muted-foreground font-medium">— {testimonials[currentIndex].name}</p>
            </CardContent>
          </Card>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
