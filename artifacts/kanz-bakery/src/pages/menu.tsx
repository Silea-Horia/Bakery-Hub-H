import { useState, useMemo } from "react"
import { Link } from "wouter"
import { useListMenuCategories, useListMenuItems } from "@workspace/api-client-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Loader2, ArrowRight, ShoppingCart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const { addItem } = useCart()
  const { toast } = useToast()
  
  const { data: categories, isLoading: isLoadingCats } = useListMenuCategories()
  const { data: allItems, isLoading: isLoadingItems } = useListMenuItems()

  const filteredItems = useMemo(() => {
    if (!allItems) return []
    if (!activeCategory) return allItems
    return allItems.filter(item => item.category === activeCategory)
  }, [allItems, activeCategory])

  const handleAddToCart = (e: React.MouseEvent, item: typeof allItems[0]) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    })
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
    })
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-3xl mb-12 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-secondary mb-4 tracking-tight">Our Menu</h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          Baked fresh daily. Crafted with patience, high-quality ingredients, and a touch of magic.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 flex-shrink-0 animate-fade-in-up stagger-1">
          <div className="sticky top-28 bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-serif font-semibold text-xl mb-4 text-secondary">Categories</h3>
            {isLoadingCats ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="h-10 bg-muted rounded animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`flex items-center justify-between text-left px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                    activeCategory === null
                      ? "bg-primary text-primary-foreground font-medium"
                      : "hover:bg-primary/10 text-secondary hover:text-primary"
                  }`}
                >
                  <span>All Items</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full hidden md:inline-flex ${
                    activeCategory === null ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground"
                  }`}>
                    {categories?.reduce((acc, cat) => acc + cat.itemCount, 0) || 0}
                  </span>
                </button>
                {categories?.map((cat) => (
                  <button
                    key={cat.category}
                    onClick={() => setActiveCategory(cat.category)}
                    className={`flex items-center justify-between text-left px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                      activeCategory === cat.category
                        ? "bg-primary text-primary-foreground font-medium"
                        : "hover:bg-primary/10 text-secondary hover:text-primary"
                    }`}
                  >
                    <span className="capitalize">{cat.label}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full hidden md:inline-flex ${
                      activeCategory === cat.category ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground"
                    }`}>
                      {cat.itemCount}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1">
          {isLoadingItems ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                 <div key={i} className="h-[360px] bg-card border border-border rounded-xl animate-pulse" />
              ))}
            </div>
          ) : filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, i) => (
                <Link key={item.id} href={`/menu/${item.id}`}>
                  <Card className="h-full overflow-hidden border-border bg-card shadow-sm hover:shadow-md transition-all group cursor-pointer flex flex-col hover-elevate animate-fade-in-up" style={{ animationDelay: `${(i % 6) * 100}ms` }}>
                    <div className="relative h-48 overflow-hidden bg-muted">
                      <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {item.isFeatured && (
                        <div className="absolute top-3 left-3">
                          <Badge variant="secondary" className="shadow-sm font-medium tracking-wide">Featured</Badge>
                        </div>
                      )}
                      <div className="absolute bottom-3 right-3 bg-background/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-sm font-semibold flex items-center gap-1.5 shadow-sm border border-border/50">
                        <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                        <span>{item.avgRating.toFixed(1)}</span>
                        <span className="text-muted-foreground font-normal text-xs ml-0.5">({item.ratingCount})</span>
                      </div>
                    </div>
                    <CardContent className="p-5 flex-1 flex flex-col">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h3 className="font-serif text-lg font-bold text-secondary group-hover:text-primary transition-colors line-clamp-1">{item.name}</h3>
                        <span className="font-semibold text-primary shrink-0">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-muted-foreground text-sm line-clamp-2 mt-1 flex-1">{item.description}</p>
                      <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-primary flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                          View Details <ArrowRight className="w-4 h-4 ml-1" />
                        </span>
                        <Button 
                          size="sm" 
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => handleAddToCart(e, item)}
                          data-testid={`button-add-to-cart-${item.id}`}
                        >
                          <ShoppingCart className="w-4 h-4 mr-1.5" />
                          Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border-2 border-dashed border-border rounded-xl bg-card">
              <h3 className="text-xl font-serif font-semibold text-secondary mb-2">No items found</h3>
              <p className="text-muted-foreground">We couldn't find any items in this category.</p>
              <button 
                onClick={() => setActiveCategory(null)}
                className="mt-4 text-primary font-medium hover:underline"
              >
                Clear filter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
