"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"

const galleryImages = [
  {
    before: "/before-makeup-natural-face.jpg",
    after: "/after-professional-makeup-elegant-look.jpg",
    alt: "Maquiagem para evento",
  },
  {
    before: "/before-eyebrow-design-natural-brows.jpg",
    after: "/after-eyebrow-design-perfect-shaped-brows.jpg",
    alt: "Design de sobrancelhas",
  },
  {
    before: "/before-makeup-casual-look.jpg",
    after: "/after-bridal-makeup-elegant-bride.jpg",
    alt: "Maquiagem de noiva",
  },
  {
    before: "/before-natural-eyelashes.jpg",
    after: "/after-eyelash-extensions-volume.jpg",
    alt: "Alongamento de cílios",
  },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="galeria" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance">Galeria de Resultados</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Veja a transformação que podemos criar para você
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="group cursor-pointer" onClick={() => setSelectedImage(index)}>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="absolute inset-0 grid grid-cols-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={image.before || "/placeholder.svg"}
                      alt={`${image.alt} - Antes`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      Antes
                    </div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={image.after || "/placeholder.svg"}
                      alt={`${image.alt} - Depois`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 right-2 bg-primary/90 text-white text-xs px-2 py-1 rounded">
                      Depois
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <span className="text-white font-medium">{image.alt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl">
            {selectedImage !== null && (
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <img
                    src={galleryImages[selectedImage].before || "/placeholder.svg"}
                    alt="Antes"
                    className="w-full rounded-lg"
                  />
                  <p className="text-center mt-2 font-medium">Antes</p>
                </div>
                <div>
                  <img
                    src={galleryImages[selectedImage].after || "/placeholder.svg"}
                    alt="Depois"
                    className="w-full rounded-lg"
                  />
                  <p className="text-center mt-2 font-medium text-primary">Depois</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
