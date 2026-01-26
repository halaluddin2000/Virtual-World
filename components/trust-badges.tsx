"use client"
import { Truck, CheckCircle2, Lock, Headphones } from "lucide-react"

const badges = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "On all orders over AED 99",
  },
  {
    icon: CheckCircle2,
    title: "100% Satisfaction",
    desc: "Guaranteed quality products",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    desc: "Safe checkout experience",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Expert customer service",
  },
]

export default function TrustBadges() {
  return (
    <section className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {badges.map((badge, idx) => {
            const Icon = badge.icon
            return (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-3 flex-shrink-0">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-foreground text-sm md:text-base">{badge.title}</h3>
                <p className="text-xs md:text-sm text-foreground/60 mt-1">{badge.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
