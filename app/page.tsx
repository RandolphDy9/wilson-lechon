import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { BentoGrid } from "@/components/bento-grid"
import { Menu } from "@/components/menu"
import { Reviews } from "@/components/reviews"
import { CelebrityShowcase } from "@/components/celebrity-showcase"
import { Footer } from "@/components/footer"
import { CustomerGallery } from "@/components/customer-gallery"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <BentoGrid />
      <Menu />
      <Reviews />
      <CustomerGallery />
      <CelebrityShowcase />
      <Footer />
    </main>
  )
}
