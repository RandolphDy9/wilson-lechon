import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Calendar, Award, Heart } from "lucide-react"
import Image from "next/image"

export function BentoGrid() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Wilson's? 🤔</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            More than just a restaurant - we're your gateway to authentic Cebuano culture and flavors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Large card - About Us */}
          <Card className="lg:col-span-2 lg:row-span-2 overflow-hidden group hover:shadow-lg transition-shadow">
            <CardContent className="p-0 h-full">
              <div className="relative h-full min-h-[400px]">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/resto-view-1.jpg-xmrX0H5EleyljTptapyKj4TVUlJ3c8.jpeg"
                  alt="Wilson's restaurant interior"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-3">Our Story 📖</h3>
                  <p className="text-lg mb-4 opacity-90">
                    Bringing authentic Cebuano flavors to Toronto since day one. Our family recipes have been passed
                    down through generations 👨‍👩‍👧‍👦
                  </p>
                  <Button variant="secondary" className="bg-primary hover:bg-primary/90">
                    Learn More
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Celebrity Guests */}
          <Card className="group hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Celebrity Guests ⭐</h3>
              <p className="text-muted-foreground mb-4">Trusted by celebrities and food influencers</p>
              <div className="text-2xl font-bold text-primary">50+</div>
              <p className="text-sm text-muted-foreground">Famous visitors</p>
            </CardContent>
          </Card>

          {/* Events */}
          <Card className="group hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <Calendar className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Events & Parties 🎉</h3>
              <p className="text-muted-foreground mb-4">Perfect venue for celebrations</p>
              <div className="text-2xl font-bold text-secondary">200+</div>
              <p className="text-sm text-muted-foreground">Events hosted</p>
            </CardContent>
          </Card>

          {/* Community Love */}
          <Card className="group hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Community Love ❤️</h3>
              <p className="text-muted-foreground mb-4">Serving our neighbors with pride</p>
              <div className="text-2xl font-bold text-red-500">5000+</div>
              <p className="text-sm text-muted-foreground">Happy customers</p>
            </CardContent>
          </Card>

          {/* Catering Services */}
          <Card className="group hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Catering Services 🍽️</h3>
              <p className="text-muted-foreground mb-4">Bringing our flavors to your events</p>
              <Button className="w-full bg-primary hover:bg-primary/90">Book Catering</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
