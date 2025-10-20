import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Reviews() {
  const reviews = [
    {
      name: "Maria Santos",
      rating: 5,
      comment:
        "The lechon here is absolutely incredible! Crispy skin, tender meat - just like back home in Cebu 😍 Will definitely be coming back!",
      initials: "MS",
      date: "2 days ago",
    },
    {
      name: "David Chen",
      rating: 5,
      comment:
        "Best Filipino food in Toronto! The sisig was perfectly seasoned and the service was amazing. Highly recommend! 🔥",
      initials: "DC",
      date: "1 week ago",
    },
    {
      name: "Jennifer Lopez",
      rating: 5,
      comment:
        "Authentic flavors that remind me of my childhood. The kare-kare was phenomenal and the portions are generous! ❤️",
      initials: "JL",
      date: "2 weeks ago",
    },
    {
      name: "Michael Rodriguez",
      rating: 5,
      comment:
        "Stumbled upon this gem and wow! The lechon kawali was crispy perfection. Staff was super friendly too! 🙌",
      initials: "MR",
      date: "3 weeks ago",
    },
    {
      name: "Sarah Kim",
      rating: 5,
      comment:
        "Perfect spot for authentic Filipino cuisine. The adobo chicken was tender and flavorful. Can't wait to try more dishes! ✨",
      initials: "SK",
      date: "1 month ago",
    },
    {
      name: "Antonio Reyes",
      rating: 5,
      comment:
        "Finally found a place that serves real Cebuano food! The pancit canton was exactly how my lola used to make it 🥺👵",
      initials: "AR",
      date: "1 month ago",
    },
  ]

  return (
    <section id="reviews" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">What Our Customers Say 💬</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from our happy customers who keep coming back for more!
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">4.8/5</span>
            <span className="text-muted-foreground">• Based on 500+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-[#FFFAF6]">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-foreground">{review.name}</h4>
                      <Quote className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
