import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Clock, Facebook, Instagram, Star } from "lucide-react"
import Image from "next/image"

export function Footer() {
  const hours = [
    { day: "Monday", time: "Closed", closed: true },
    { day: "Tuesday", time: "10 a.m.–9 p.m.", closed: false },
    { day: "Wednesday", time: "10 a.m.–9 p.m.", closed: false },
    { day: "Thursday", time: "10 a.m.–9 p.m.", closed: false },
    { day: "Friday", time: "10 a.m.–9 p.m.", closed: false },
    { day: "Saturday", time: "8 a.m.–9 p.m.", closed: false },
    { day: "Sunday", time: "8 a.m.–8 p.m.", closed: false },
  ]

  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://www.facebook.com/wilsonshausoflechon/",
      color: "text-blue-600",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/wilsonshausoflechon/?hl=en",
      color: "text-pink-600",
    },
  ]

  const deliveryLinks = [
    {
      name: "UberEats",
      url: "https://www.ubereats.com/ca/store/wilsons-haus-of-lechon/GwT4Kp-uSFuo1pb7MFDrqA?diningMode=DELIVERY",
      logo: "/uber-eats-logo.png",
    },
    {
      name: "Yelp",
      url: "https://www.yelp.ca/biz/wilsons-haus-of-lechon-toronto",
      logo: "/yelp-logo.png",
    },
    {
      name: "TripAdvisor",
      url: "https://www.tripadvisor.ca/Restaurant_Review-g155019-d21349485-Reviews-Wilson_s_Haus_of_Lechon-Toronto_Ontario.html",
      logo: "/tripadvisor-logo.png",
    },
  ]

  return (
    <footer id="contact" className="bg-[#E48412] pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          {/* Contact Information */}
          <Card className="lg:col-span-1 bg-white/95">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/wilson-logo.jpg-fEqebMs8UMd33xqRVRfIuPxvHH9FhA.jpeg"
                  alt="Wilson's Logo"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <div>
                  <h3 className="text-xl font-bold text-[#191718]">Wilson's Haus of Lechon</h3>
                  <p className="text-sm text-muted-foreground">Authentic Cebuano Food</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E48412] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#191718]">Address</p>
                    <p className="text-muted-foreground">365 Wilson Ave, North York, ON M3H 1T3</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#E48412] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#191718]">Phone</p>
                    <a href="tel:+14167927548" className="text-muted-foreground hover:text-[#E48412] transition-colors">
                      (416) 792-7548
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      asChild
                      className="hover:bg-[#E48412] hover:text-white bg-transparent border-[#E48412] text-[#E48412]"
                    >
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        <social.icon className="w-4 h-4" />
                      </a>
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hours */}
          <Card className="lg:col-span-1 bg-white/95">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-[#E48412]" />
                <h3 className="text-xl font-bold text-[#191718]">Hours of Operation ⏰</h3>
              </div>

              <div className="space-y-2">
                {hours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-1">
                    <span className="font-medium text-[#191718]">{schedule.day}</span>
                    <span
                      className={`text-sm ${schedule.closed ? "text-red-500 font-semibold" : "text-muted-foreground"}`}
                    >
                      {schedule.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-[#E48412]/10 rounded-lg">
                <p className="text-sm text-center text-[#E48412] font-semibold">
                  🎉 Weekend Special Hours! 🎉
                  <br />
                  <span className="text-muted-foreground font-normal">
                    Extended hours on weekends for your convenience
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-1 bg-white/95">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-[#191718] mb-6">Find Us 📍</h3>
              <a
                href="https://www.google.com/maps/place/Wilson's+Haus+of+Lechon+-+North+York/@43.7359994,-79.4375403,16.01z/data=!4m6!3m5!1s0x882b3243313e05b9:0x47d81bd33de42570!8m2!3d43.7364617!4d-79.4371088!16s%2Fg%2F11g7_dyvs4?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:opacity-80 transition-opacity"
              >
                <img
                  src="/images/wilson-map.png"
                  alt="Wilson's Haus of Lechon Location Map"
                  className="w-full h-48 object-cover rounded-lg border-2 border-[#E48412]/20 hover:border-[#E48412] transition-colors"
                />
              </a>
              <p className="text-sm text-muted-foreground mt-3 text-center">
                Click the map to get directions via Google Maps
              </p>
            </CardContent>
          </Card>

          {/* Order & Reviews */}
          <Card className="lg:col-span-1 bg-white/95">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-[#191718] mb-6">Order Online & Reviews 📱</h3>

              <div className="space-y-4 mb-6">
                {deliveryLinks.map((platform, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start hover:bg-[#E48412] hover:text-white bg-transparent border-[#E48412] text-[#E48412]"
                    asChild
                  >
                    <a href={platform.url} target="_blank" rel="noopener noreferrer">
                      <img src={platform.logo || "/placeholder.svg"} alt={platform.name} className="h-6 mr-3" />
                      Order on {platform.name}
                    </a>
                  </Button>
                ))}
              </div>

              <div className="text-center p-4 bg-[#E48412]/10 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-2xl font-bold text-[#191718]">4.8/5</span>
                </div>
                <p className="text-sm text-muted-foreground">Based on 500+ customer reviews across all platforms</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/90 text-center md:text-left">
              © 2024 Wilson's Haus of Lechon. All rights reserved. Made with ❤️ for the Filipino community in Toronto.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-white/80 hover:text-white">
                Privacy Policy
              </Button>
              <Button variant="ghost" size="sm" className="text-white/80 hover:text-white">
                Terms of Service
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
