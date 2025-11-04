export function AboutSection() {
  return (
    <section id="sobre" className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img src="/professional-makeup-artist-portrait-in-elegant-stu.jpg" alt="Sobre a profissional" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 -z-10 translate-x-6 translate-y-6" />
          </div>

          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">Sobre Mim</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Com mais de 10 anos de experiência em maquiagem profissional e design de sobrancelhas, dedico-me a
                realçar a beleza única de cada cliente.
              </p>
              <p>
                Minha missão é fazer você se sentir confiante e radiante, utilizando técnicas modernas e produtos de
                alta qualidade para resultados impecáveis.
              </p>
              <p>
                Cada atendimento é personalizado, respeitando suas características naturais e desejos, para criar um
                visual que reflita sua verdadeira essência.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">Certificada Profissionalmente</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">+10 Anos de Experiência</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium">+500 Clientes Satisfeitas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
