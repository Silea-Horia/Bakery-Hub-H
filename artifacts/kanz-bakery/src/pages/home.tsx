import * as React from "react"
import { Link } from "wouter"
import { useListMenuItems } from "@workspace/api-client-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Star } from "lucide-react"

// Generate images in the background since they might not be ready yet.
import heroImg from "@assets/generated_images/hero.jpg"
import aboutImg from "@assets/generated_images/about.jpg"

export default function Home() {
  const { data: items, isLoading } = useListMenuItems({ featured: true })

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-secondary/40 z-10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent z-10" />
          <img 
            src={heroImg} 
            alt="Fresh cardamom bread and croissants" 
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=2070&auto=format&fit=crop"
            }}
          />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-primary-foreground tracking-tight drop-shadow-lg">
              Baked with <span className="text-primary italic">Pride</span>.
            </h1>
            <p className="text-lg md:text-2xl text-primary-foreground/90 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              A warm, artisan neighborhood bakery. Smells like cardamom and butter, feels like home.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <Link href="/menu">Browse Our Menu</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground backdrop-blur-sm" asChild>
                <Link href="/catering">Catering & Bulk Orders</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Intro / About Teaser */}
      <section className="py-24 bg-card text-card-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 animate-fade-in-up stagger-1">
              <h2 className="text-3xl md:text-5xl font-serif font-semibold text-secondary">Not just clean.<br/>Crafted.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Kanz, we don't believe in sterile, generic perfection. We believe in the rustic beauty of a perfectly irregular sourdough loaf, the rich aroma of cardamom floating through the air, and the warmth of a community gathering around good food.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every pastry, every loaf, every cake is made by hands that care deeply about the craft.
              </p>
              <div className="pt-4">
                <Button variant="link" className="text-primary font-semibold text-lg p-0 h-auto group" asChild>
                  <Link href="/about" className="flex items-center gap-2">
                    Read Our Story <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-[500px] animate-fade-in-up stagger-2">
               <img 
                  src={aboutImg} 
                  alt="Baker kneading dough" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop"
                  }}
                />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-5xl font-serif font-semibold text-secondary">Our Highlights</h2>
              <p className="text-muted-foreground text-lg">The community favorites.</p>
            </div>
            <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 group hidden md:inline-flex" asChild>
              <Link href="/menu" className="flex items-center gap-2">
                See Full Menu <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden border-none shadow-md animate-pulse">
                  <div className="h-64 bg-muted" />
                  <CardContent className="p-6">
                    <div className="h-6 bg-muted rounded w-2/3 mb-4" />
                    <div className="h-4 bg-muted rounded w-full mb-2" />
                    <div className="h-4 bg-muted rounded w-4/5" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : items && items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.slice(0, 3).map((item, i) => (
                <Link key={item.id} href={`/menu/${item.id}`}>
                  <Card className={`overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer h-full flex flex-col bg-card hover-elevate animate-fade-in-up stagger-${i+1}`}>
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-sm">
                        <Star className="w-4 h-4 fill-primary text-primary" />
                        {item.avgRating.toFixed(1)}
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-serif text-xl font-bold text-secondary group-hover:text-primary transition-colors">{item.name}</h3>
                        <span className="font-semibold text-lg text-primary">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-muted-foreground line-clamp-2 mt-2 flex-1">{item.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No featured items available right now.
            </div>
          )}
          
          <div className="mt-8 text-center md:hidden">
             <Button variant="outline" className="w-full text-primary border-primary hover:bg-primary hover:text-primary-foreground group" asChild>
              <Link href="/menu" className="flex items-center justify-center gap-2">
                See Full Menu <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-secondary text-secondary-foreground text-center">
        <div className="container mx-auto px-4 max-w-2xl space-y-8 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-serif font-semibold">Hosting an event?</h2>
          <p className="text-xl text-secondary-foreground/80 font-serif italic">
            Let Kanz Bakery bring the warmth to your next gathering.
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-14 text-lg mt-4" asChild>
             <Link href="/catering">Request Catering</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
