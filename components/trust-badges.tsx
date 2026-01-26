"use client"
import { Truck, CheckCircle2, Lock, Headphones } from "lucide-react"

const badges = [
    {
        icon: Truck,
        title: "Free Shipping",
        desc: "Free shipping all over the US",
    },
    {
        icon: CheckCircle2,
        title: "100% Satisfaction",
        desc: "Free shipping all over the US",
    },
    {
        icon: Lock,
        title: "Secure Payments",
        desc: "Free shipping all over the US",
    },
    {
        icon: Headphones,
        title: "24/7 Support",
        desc: "Free shipping all over the US",
    },
]

export default function TrustBadges() {
    return (
        <section className="bg-gray-50 border-y border-gray-200">
            <div className="max-w-7xl mx-auto px-4 py-2">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {badges.map((badge, idx) => {
                        const Icon = badge.icon
                        return (
                            <div key={idx} className="flex items-center gap-4 bg-[#E7F9EF] rounded-lg p-4 shadow-sm">
                                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-gray-900 text-sm leading-tight">{badge.title}</h3>
                                    <p className="text-xs text-gray-500 mt-0.5 leading-tight">{badge.desc}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}