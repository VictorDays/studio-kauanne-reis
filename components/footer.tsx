import { Instagram, MessageCircle, Music } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C11.5 2 11 2.19 10.59 2.59L2.59 10.59C1.8 11.37 1.8 12.63 2.59 13.41C3.37 14.2 4.63 14.2 5.41 13.41L12 6.83L18.59 13.41C19.37 14.2 20.63 14.2 21.41 13.41C22.2 12.63 22.2 11.37 21.41 10.59L13.41 2.59C13 2.19 12.5 2 12 2M12 5.83L17.88 11.71C17.96 11.79 18.04 11.86 18.12 11.93C16.41 13.12 15 15.12 15 17.5C15 19.03 15.62 20.42 16.61 21.45C14.32 22.5 11.68 22.5 9.39 21.45C10.38 20.42 11 19.03 11 17.5C11 15.12 9.59 13.12 7.88 11.93C7.96 11.86 8.04 11.79 8.12 11.71L12 5.83Z" />
            </svg>
            <span className="text-2xl font-serif font-bold">Studio Kauanne Reis</span>
          </div>
          <p className="text-center text-sm opacity-80 font-serif italic">"Beleza é confiança refletida."</p>
          <p className="text-center text-xs opacity-60">
            © {new Date().getFullYear()} Studio Kauanne Reis. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
