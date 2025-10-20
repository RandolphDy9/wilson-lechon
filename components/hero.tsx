import { Button } from "@/components/ui/button"
import { MapPin, Clock, Star } from "lucide-react"
import { Facebook, Instagram } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/wilson-hero.jpg-j13QjPcCWQVQQwVPIs2aySRBlTAyjx.jpeg"
          alt="Delicious Filipino feast with lechon"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        {/* 🏆 Badge */}
        <div className="inline-block mb-4 px-5 py-2 rounded-full bg-black border-white border text-primary font-semibold text-sm md:text-base shadow-lg">
          Home of Toronto’s Best Lechon! 🇵🇭
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
          {"Welcome to Wilson's 🔥"}
          <br />
          <span className="text-primary">Haus of Lechon 🐷</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-balance opacity-90">
          {"Experience authentic Cebuano cuisine in the heart of North York 🇵🇭"}
          <br />
          {"Where every bite tells a story of tradition and flavor ✨"}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3" asChild>
            <a
              href="https://www.google.com/maps/place/Wilson's+Haus+of+Lechon+-+North+York/@43.7359994,-79.4375403,16.01z/data=!4m6!3m5!1s0x882b3243313e05b9:0x47d81bd33de42570!8m2!3d43.7364617!4d-79.4371088!16s%2Fg%2F11g7_dyvs4?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Visit Us Today
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white text-foreground px-8 py-3"
            asChild
          >
            <a href="#contact">
              <Clock className="w-5 h-5 mr-2" />
              View Hours
            </a>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-10 mb-6">
          <a
            href="https://www.facebook.com/wilsonshausoflechon"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-primary transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-8 h-8" />
          </a>
          <a
            href="https://www.instagram.com/wilsonshausoflechon/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-primary transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-8 h-8" />
          </a>
          <a
            href="https://tiktok.com/@wilsonshausoflechon"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-primary transition-colors"
            aria-label="TikTok"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-lg">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="font-semibold">4.8/5</span>
          <span className="opacity-75">• 500+ Reviews</span>
        </div>
      </div>
    </section>
  )
}
