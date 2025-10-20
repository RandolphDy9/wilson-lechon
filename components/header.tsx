import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import Image from "next/image"

export function Header() {
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/wilson-logo.jpg-fEqebMs8UMd33xqRVRfIuPxvHH9FhA.jpeg"
              alt="Wilson's Haus of Lechon Logo"
              width={60}
              height={60}
              className="rounded-full"
            />
            <div>
              <h1 className="text-xl font-bold text-primary">Wilson's Haus of Lechon</h1>
              <p className="text-sm text-muted-foreground">Authentic Cebuano Food</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#menu" className="text-foreground hover:text-primary transition-colors">
              Menu
            </a>
            <a href="#reviews" className="text-foreground hover:text-primary transition-colors">
              Reviews
            </a>
            <a href="#celebrities" className="text-foreground hover:text-primary transition-colors">
              Celebrity Guests
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Phone className="w-4 h-4 mr-2" />
              Order Now
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
