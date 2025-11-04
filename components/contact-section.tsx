"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Instagram, MessageCircle, Mail, Phone, MapPin } from "lucide-react"

export function ContactSection() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/5563992072549", "_blank")
  }

  const handleInstagram = () => {
    window.open("https://instagram.com/studio.kauannereisdesigner", "_blank")
  }

  return (
    <section id="contato" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">Entre em Contato</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Agende seu horário e descubra sua melhor versão
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          <Card className="border-2 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif font-bold text-lg mb-2">WhatsApp</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Fale conosco diretamente pelo WhatsApp para agendamentos rápidos
                  </p>
                  <Button onClick={handleWhatsApp} variant="outline" className="rounded-full bg-transparent">
                    Abrir WhatsApp
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif font-bold text-lg mb-2">Instagram</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Siga-nos no Instagram para ver nossos trabalhos e novidades
                  </p>
                  <Button onClick={handleInstagram} variant="outline" className="rounded-full bg-transparent">
                    Seguir no Instagram
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm">Rua Exemplo, 123 - Centro, São Paulo - SP</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-sm">(63) 9 9207-2549</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}