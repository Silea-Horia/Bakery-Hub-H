import { Link } from "wouter"
import { Coffee, Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-20 py-16">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-6 group inline-flex">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
              <Coffee size={20} />
            </div>
            <span className="font-serif font-bold text-2xl tracking-tight">Kanz</span>
          </Link>
          <p className="text-secondary-foreground/80 max-w-sm text-lg font-serif italic mb-6">
            A warm, artisan neighborhood bakery. Where every loaf tells a story and every pastry is crafted with pride.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 bg-secondary-foreground/10 rounded-full hover:bg-primary transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-2 bg-secondary-foreground/10 rounded-full hover:bg-primary transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-2 bg-secondary-foreground/10 rounded-full hover:bg-primary transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>
        
        <div>
          <h3 className="font-serif font-semibold text-xl mb-6">Visit Us</h3>
          <address className="not-italic text-secondary-foreground/80 space-y-2">
            <p>124 Artisan Way</p>
            <p>Portland, OR 97205</p>
            <p className="pt-4">hello@kanzbakery.com</p>
            <p>(503) 555-0199</p>
          </address>
        </div>

        <div>
          <h3 className="font-serif font-semibold text-xl mb-6">Hours</h3>
          <div className="text-secondary-foreground/80 space-y-2">
            <div className="flex justify-between">
              <span>Mon - Fri</span>
              <span>7am - 4pm</span>
            </div>
            <div className="flex justify-between">
              <span>Saturday</span>
              <span>8am - 5pm</span>
            </div>
            <div className="flex justify-between">
              <span>Sunday</span>
              <span>8am - 3pm</span>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 mt-16 pt-8 border-t border-secondary-foreground/10 flex flex-col md:flex-row items-center justify-between text-sm text-secondary-foreground/60">
        <p>© {new Date().getFullYear()} Kanz Bakery. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}
