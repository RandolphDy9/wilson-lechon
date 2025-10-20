import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export function CustomerGallery() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Community 📸</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our amazing customers are saying and sharing about their Wilson's experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
            <CardContent className="p-0">
              <div className="relative aspect-square">
                <Image
                  src="/images/customers-1.jpg"
                  alt="Happy customers dining at Wilson's Haus of Lechon - Instagram collage"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
            <CardContent className="p-0">
              <div className="relative aspect-square">
                <Image
                  src="/images/customers-2.jpg"
                  alt="Customer celebrations and gatherings at Wilson's Haus of Lechon - Instagram collage"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <p className="text-muted-foreground mb-4">Tag us on social media to be featured!</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://www.instagram.com/wilsonshausoflechon/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              @wilsonshausoflechon
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
