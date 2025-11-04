import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Feather } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "Maquiagem Profissional",
    description:
      "Maquiagem personalizada para qualquer ocasião, realçando sua beleza natural com técnicas profissionais.",
  },
  {
    icon: Feather,
    title: "Design de Sobrancelhas",
    description:
      "Modelagem perfeita que harmoniza com seu rosto, usando técnicas modernas de design e micropigmentação.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">Nossos Serviços</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Oferecemos uma gama completa de serviços de beleza para realçar sua confiança
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}