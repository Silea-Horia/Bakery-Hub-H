import { useState } from "react"
import { useRoute, Link } from "wouter"
import { useGetMenuItem, useListMenuItemRatings, useCreateMenuItemRating } from "@workspace/api-client-react"
import { useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Star, MessageSquare, ShoppingCart, Plus, Minus } from "lucide-react"
import { formatDate } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/contexts/cart-context"

const ratingSchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
  stars: z.number().min(1, "Please select a rating").max(5),
  comment: z.string().max(500).optional(),
})

export default function MenuItemDetail() {
  const [, params] = useRoute("/menu/:id")
  const id = Number(params?.id)
  const [quantity, setQuantity] = useState(1)
  
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const { addItem } = useCart()
  
  const { data: item, isLoading: isLoadingItem, error } = useGetMenuItem(id, { query: { enabled: !isNaN(id) } })
  const { data: ratings, isLoading: isLoadingRatings } = useListMenuItemRatings(id, { query: { enabled: !isNaN(id) } })
  
  const createRating = useCreateMenuItemRating()

  const handleAddToCart = () => {
    if (!item) return
    addItem(
      {
        menuItemId: item.id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
      },
      quantity
    )
    toast({
      title: "Added to cart",
      description: `${quantity} × ${item.name} added to your cart.`,
    })
    setQuantity(1)
  }

  const form = useForm<z.infer<typeof ratingSchema>>({
    resolver: zodResolver(ratingSchema),
    defaultValues: {
      name: "",
      stars: 0,
      comment: "",
    },
  })

  function onSubmit(values: z.infer<typeof ratingSchema>) {
    createRating.mutate(
      { id, data: values },
      {
        onSuccess: () => {
          toast({
            title: "Rating submitted",
            description: "Thank you for your feedback!",
          })
          form.reset()
          // Invalidate queries to refresh data
          queryClient.invalidateQueries({ queryKey: [`/api/menu-items/${id}/ratings`] })
          queryClient.invalidateQueries({ queryKey: [`/api/menu-items/${id}`] })
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "There was a problem submitting your rating.",
          })
        }
      }
    )
  }

  if (isNaN(id)) {
    return <div className="container py-20 text-center">Invalid item ID</div>
  }

  if (isLoadingItem) {
    return (
      <div className="container mx-auto px-4 py-12 animate-pulse">
        <div className="h-8 w-24 bg-muted rounded mb-8" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="h-[400px] md:h-[600px] bg-muted rounded-2xl" />
          <div className="space-y-6 pt-4">
            <div className="h-12 w-3/4 bg-muted rounded" />
            <div className="h-6 w-1/4 bg-muted rounded" />
            <div className="h-32 w-full bg-muted rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !item) {
    return (
      <div className="container py-20 text-center space-y-4">
        <h2 className="text-2xl font-serif text-secondary">Item not found</h2>
        <Button variant="outline" asChild>
          <Link href="/menu">Back to Menu</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <Link href="/menu" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 group transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" /> Back to Menu
      </Link>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Image */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl bg-muted aspect-square md:aspect-[4/5] sticky top-28 animate-fade-in-up">
          <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="w-full h-full object-cover"
          />
          {item.isFeatured && (
            <div className="absolute top-6 left-6">
              <Badge variant="secondary" className="shadow-lg text-sm px-3 py-1 bg-background/90 backdrop-blur text-foreground border-none">
                Featured
              </Badge>
            </div>
          )}
        </div>

        {/* Details & Reviews */}
        <div className="space-y-12 animate-fade-in-up stagger-1">
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="outline" className="capitalize text-primary border-primary/30 bg-primary/5">{item.category}</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4 tracking-tight">{item.name}</h1>
            <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
              <span className="text-3xl font-semibold text-primary">${item.price.toFixed(2)}</span>
              <div className="flex items-center gap-2 bg-secondary/5 px-4 py-2 rounded-full">
                <div className="flex items-center text-primary">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="ml-1.5 font-bold text-lg">{item.avgRating.toFixed(1)}</span>
                </div>
                <span className="text-muted-foreground text-sm font-medium">({item.ratingCount} reviews)</span>
              </div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed pt-6 border-t border-border">
              {item.description}
            </p>

            {/* Add to Cart Section */}
            <div className="mt-8 bg-card border border-border rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground">Quantity:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      data-testid="button-decrease-quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="text-lg font-semibold w-12 text-center" data-testid="text-quantity">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <Button 
                  size="lg" 
                  className="flex-1 sm:flex-none sm:min-w-[200px]"
                  onClick={handleAddToCart}
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>

          {/* Leave a Rating Form */}
          <div className="bg-card border border-border p-6 md:p-8 rounded-2xl shadow-sm">
            <h3 className="font-serif text-2xl font-semibold mb-6 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-primary" /> Leave a Review
            </h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Doe" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="stars"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rating</FormLabel>
                        <FormControl>
                          <div className="flex gap-1 h-10 items-center">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                type="button"
                                key={star}
                                onClick={() => field.onChange(star)}
                                className={`p-1 transition-transform hover:scale-110 focus:outline-none ${
                                  star <= field.value ? "text-primary" : "text-muted"
                                }`}
                              >
                                <Star className={`w-8 h-8 ${star <= field.value ? "fill-current" : ""}`} />
                              </button>
                            ))}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="comment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Review (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="How was it? We'd love to hear your thoughts." 
                          className="resize-none bg-background min-h-[100px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  size="lg"
                  className="w-full md:w-auto px-8" 
                  disabled={createRating.isPending}
                >
                  {createRating.isPending ? "Submitting..." : "Submit Review"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Reviews List */}
          <div className="space-y-8">
            <h3 className="font-serif text-3xl font-semibold text-secondary pb-4 border-b border-border">Customer Reviews</h3>
            
            {isLoadingRatings ? (
              <div className="space-y-6 animate-pulse">
                {[1, 2].map(i => (
                  <div key={i} className="h-32 bg-muted rounded-xl" />
                ))}
              </div>
            ) : ratings && ratings.length > 0 ? (
              <div className="space-y-6">
                {ratings.map((rating) => (
                  <div key={rating.id} className="bg-background rounded-xl p-6 border border-border shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="font-semibold text-secondary text-lg block">{rating.name}</span>
                        <span className="text-xs text-muted-foreground">{formatDate(rating.createdAt)}</span>
                      </div>
                      <div className="flex gap-0.5 text-primary">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-4 h-4 ${star <= rating.stars ? "fill-current" : "text-muted"}`} 
                          />
                        ))}
                      </div>
                    </div>
                    {rating.comment && (
                      <p className="text-muted-foreground leading-relaxed italic border-l-2 border-primary/30 pl-4 mt-4">
                        "{rating.comment}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-muted/50 rounded-xl border border-dashed border-border">
                <p className="text-muted-foreground">No reviews yet. Be the first to try it!</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
