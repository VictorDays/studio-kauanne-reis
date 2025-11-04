"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-white animate-float" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C11.5 2 11 2.19 10.59 2.59L2.59 10.59C1.8 11.37 1.8 12.63 2.59 13.41C3.37 14.2 4.63 14.2 5.41 13.41L12 6.83L18.59 13.41C19.37 14.2 20.63 14.2 21.41 13.41C22.2 12.63 22.2 11.37 21.41 10.59L13.41 2.59C13 2.19 12.5 2 12 2M12 5.83L17.88 11.71C17.96 11.79 18.04 11.86 18.12 11.93C16.41 13.12 15 15.12 15 17.5C15 19.03 15.62 20.42 16.61 21.45C14.32 22.5 11.68 22.5 9.39 21.45C10.38 20.42 11 19.03 11 17.5C11 15.12 9.59 13.12 7.88 11.93C7.96 11.86 8.04 11.79 8.12 11.71L12 5.83Z" />
            </svg>
            <span className={`text-xl font-serif font-bold ${isScrolled ? "text-white" : "text-foreground"}`}>
              Studio Kauanne Reis
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className={`text-sm font-medium transition-colors ${
                isScrolled ? "text-white/90 hover:text-white" : "text-foreground hover:text-primary"
              }`}
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className={`text-sm font-medium transition-colors ${
                isScrolled ? "text-white/90 hover:text-white" : "text-foreground hover:text-primary"
              }`}
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className={`text-sm font-medium transition-colors ${
                isScrolled ? "text-white/90 hover:text-white" : "text-foreground hover:text-primary"
              }`}
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("depoimentos")}
              className={`text-sm font-medium transition-colors ${
                isScrolled ? "text-white/90 hover:text-white" : "text-foreground hover:text-primary"
              }`}
            >
              Depoimentos
            </button>
          </nav>

          <Button
            onClick={() => scrollToSection("contato")}
            className={`hidden md:inline-flex rounded-full shadow-lg hover:shadow-xl transition-all ${
              isScrolled ? "bg-white text-purple-600 hover:bg-white/90" : ""
            }`}
          >
            Agende seu horário
          </Button>

          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-white" : ""}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-white" : ""}`} />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("inicio")}
              className={`text-sm font-medium transition-colors text-left ${
                isScrolled ? "text-white/90 hover:text-white" : "text-foreground hover:text-primary"
              }`}
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className={`text-sm font-medium transition-colors text-left ${
                isScrolled ? "text-white/90 hover:text-white" : "text-foreground hover:text-primary"
              }`}
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className={`text-sm font-medium transition-colors text-left ${
                isScrolled ? "text-white/90 hover:text-white" : "text-foreground hover:text-primary"
              }`}
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("depoimentos")}
              className={`text-sm font-medium transition-colors text-left ${
                isScrolled ? "text-white/90 hover:text-white" : "text-foreground hover:text-primary"
              }`}
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className={`text-sm font-medium transition-colors text-left ${
                isScrolled ? "text-white/90 hover:purple-600" : "text-foreground hover:text-primary"
              }`}
            >
              Contato
            </button>
            <Button 
              onClick={() => scrollToSection("contato")} 
              className={`rounded-full w-full ${
                isScrolled ? "bg-white text-purple-600 hover:bg-white/90" : ""
              }`}
            >
              Agende seu horário
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}