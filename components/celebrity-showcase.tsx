import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Calendar } from "lucide-react"

export function CelebrityShowcase() {
  const celebrities = [
    {
      name: "Chef Joey",
      type: "Celebrity Chef",
      event: "Food Network Special",
      description: "Praised our lechon as 'absolutely brilliant' during his Toronto food tour! 👨‍🍳",
      image: "/celebrity-chef-dining-filipino-food.png",
    },
    {
      name: "Donny",
      type: "Music Artist",
      event: "Private Dinner",
      description: "The Tiktok influencer himself enjoyed our authentic Cebuano feast with his crew! 🎤",
      image: "/music-artist-enjoying-filipino-meal.png",
    },
    {
      name: "Sam Vouche",
      type: "Actor",
      event: "Birthday Celebration",
      description: "Celebrity Sam Vouche celebrated his birthday with our famous lechon spread! 🎬",
      image: "/actor-birthday-party-filipino-restaurant.png",
    },
  ]

  const events = [
    {
      title: "Wedding Receptions",
      count: "150+",
      description: "Beautiful Filipino wedding celebrations 💒",
      icon: "💍",
    },
    {
      title: "Corporate Events",
      count: "75+",
      description: "Team building and company parties 🏢",
      icon: "🤝",
    },
    {
      title: "Birthday Parties",
      count: "200+",
      description: "Memorable birthday celebrations 🎂",
      icon: "🎉",
    },
    {
      title: "Cultural Events",
      count: "50+",
      description: "Filipino community gatherings 🇵🇭",
      icon: "🎭",
    },
  ]

  return (
    <section id="celebrities" className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Celebrity Guests Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Celebrity Guests & VIP Diners ⭐</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Wilson's Haus of Lechon has been honored to serve celebrities, influencers, and VIP guests from around the
            world
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {celebrities.map((celebrity, index) => (
            <Card
              key={index}
              className="overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={celebrity.image || "/placeholder.svg"}
                  alt={`${celebrity.name} dining experience`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    <Star className="w-3 h-3 mr-1" />
                    VIP Guest
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{celebrity.name}</h3>
                  <p className="text-sm opacity-90 mb-2">
                    {celebrity.type} • {celebrity.event}
                  </p>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed">{celebrity.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Events & Celebrations Section */}
        <div className="bg-muted/30 rounded-2xl">
          <div className="text-center mb-12 max-w-7xl">
            <h3 className="text-3xl font-bold text-foreground mb-4">Events & Celebrations 🎊</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From intimate gatherings to grand celebrations, we've hosted hundreds of memorable events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {events.map((event, index) => (
              <Card
                key={index}
                className="text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="text-4xl mb-3">{event.icon}</div>
                  <h4 className="text-lg font-bold text-foreground mb-2">{event.title}</h4>
                  <div className="text-3xl font-bold text-primary mb-2">{event.count}</div>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
              <Calendar className="w-5 h-5 mr-2" />
              Book Your Event
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
