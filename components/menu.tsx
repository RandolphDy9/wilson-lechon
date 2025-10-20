"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Star, Flame, Crown } from "lucide-react"
import { useState } from "react"

export function Menu() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const menuItems = [
    {
      name: "Crispy Lechon",
      description: "Our signature roasted pork with perfectly crispy skin and tender meat 🐷",
      price: "$18.99",
      category: "Signature",
      popular: true,
      spicy: false,
      image: "/crispy-lechon-roasted-pork.png",
    },
    {
      name: "Lechon Kawali",
      description: "Deep-fried pork belly served with liver sauce and rice 🍚",
      price: "$16.99",
      category: "Pork",
      popular: true,
      spicy: false,
      image: "/lechon-kawali-pork-belly.png",
    },
    {
      name: "Sisig",
      description: "Sizzling chopped pork face and liver with onions and peppers 🌶️",
      price: "$14.99",
      category: "Appetizer",
      popular: false,
      spicy: true,
      image: "/sisig-sizzling-pork.png",
    },
    {
      name: "Kare-Kare",
      description: "Oxtail stew in rich peanut sauce with vegetables 🥜",
      price: "$19.99",
      category: "Stew",
      popular: true,
      spicy: false,
      image: "/kare-kare-oxtail-stew.png",
    },
    {
      name: "Adobo Chicken",
      description: "Classic Filipino chicken braised in soy sauce and vinegar 🍗",
      price: "$13.99",
      category: "Chicken",
      popular: false,
      spicy: false,
      image: "/adobo-chicken-filipino.png",
    },
    {
      name: "Pancit Canton",
      description: "Stir-fried noodles with vegetables and choice of meat 🍜",
      price: "$12.99",
      category: "Noodles",
      popular: false,
      spicy: false,
      image: "/pancit-canton-noodles.png",
    },
  ]

  return (
    <section id="menu" className="py-16 bg-[#E48412]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Our Famous Eats 🍽️</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Authentic Cebuano dishes made with love and traditional recipes passed down through generations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white"
            >
              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative h-48 overflow-hidden cursor-pointer">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 px-3 py-1 rounded-full text-sm font-medium">
                        Click to enlarge
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 flex gap-2">
                      {item.popular && (
                        <Badge className="bg-primary text-primary-foreground">
                          <Star className="w-3 h-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                      {item.spicy && (
                        <Badge variant="destructive">
                          <Flame className="w-3 h-3 mr-1" />
                          Spicy
                        </Badge>
                      )}
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="bg-card text-card-foreground">
                        {item.category}
                      </Badge>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-auto rounded-lg" />
                  <div className="p-4">
                    <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                    <p className="text-muted-foreground mb-4">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-primary">{item.price}</span>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <span className="text-lg">{item.name}</span>
                  <span className="text-xl font-bold text-primary">{item.price}</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            <Crown className="w-5 h-5 mr-2" />
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  )
}
