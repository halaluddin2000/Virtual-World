"use client"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">EcoMarket</h3>
            <p className="text-sm opacity-70">Premium fashion and essentials delivered with care.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Shop</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Women's
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Men's
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Accessories
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Support</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Track Order
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-70">
          <p>&copy; 2026 EcoMarket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
