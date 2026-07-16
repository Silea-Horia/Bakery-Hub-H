import { Link } from "wouter"
import { Button } from "@/components/ui/button"

import aboutImg from "@assets/generated_images/about.jpg"

export default function About() {
  return (
    <div className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        
        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-secondary mb-6 tracking-tight">Our Story</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Kanz started with a simple belief: the best bread doesn't come from a factory. It comes from flour, water, salt, and time.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Named after the Arabic word for "treasure", we opened our doors in 2018 to bring artisan baking back to the neighborhood. We wanted to build a place that smelled like butter and cardamom the moment you walked in — a place where neighbors run into each other and linger over a morning coffee.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We source our grains locally, laminate our pastry dough by hand, and bake everything fresh every single morning. We don't take shortcuts, because you can taste a shortcut.
            </p>
          </div>
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up stagger-1">
            <img 
              src={aboutImg} 
              alt="Baker preparing dough" 
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop"
              }}
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-secondary text-secondary-foreground rounded-3xl p-10 md:p-20 text-center animate-fade-in-up stagger-2">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-16">The Kanz Philosophy</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="text-primary font-serif italic text-2xl mb-4">01. Patience</div>
              <h3 className="text-xl font-bold">Slow Fermentation</h3>
              <p className="text-secondary-foreground/80 leading-relaxed">
                Our sourdough starter has been alive for years. We let our doughs rest and develop complex flavors naturally, never rushing the process.
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-primary font-serif italic text-2xl mb-4">02. Integrity</div>
              <h3 className="text-xl font-bold">No Compromises</h3>
              <p className="text-secondary-foreground/80 leading-relaxed">
                Real butter, high-protein flour, local eggs. If an ingredient isn't good enough to eat on its own, it doesn't go into our bakes.
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-primary font-serif italic text-2xl mb-4">03. Community</div>
              <h3 className="text-xl font-bold">Rooted Here</h3>
              <p className="text-secondary-foreground/80 leading-relaxed">
                A bakery should be an anchor for a neighborhood. We are proud to feed this community, hire locally, and create a warm space for everyone.
              </p>
            </div>
          </div>
        </div>

        {/* Visit CTA */}
        <div className="text-center mt-24 max-w-2xl mx-auto space-y-6 animate-fade-in-up stagger-3">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary">Come say hello</h2>
          <p className="text-xl text-muted-foreground">
            We pull our first batch of croissants from the oven at 7:00 AM. Come grab one while they're warm.
          </p>
          <div className="pt-6">
            <Button size="lg" className="px-8" asChild>
              <Link href="/menu">See What's Baking</Link>
            </Button>
          </div>
        </div>

      </div>
    </div>
  )
}
