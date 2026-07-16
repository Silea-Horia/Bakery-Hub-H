import { useState } from "react"
import { Link, useLocation } from "wouter"
import { useCart } from "@/contexts/cart-context"
import { useCreateOrder } from "@workspace/api-client-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowLeft, CheckCircle2, ShoppingBag } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import type { Order } from "@workspace/api-client-react"

const checkoutSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().min(3, "Email is required").email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  notes: z.string().optional(),
})

export default function Checkout() {
  const [, setLocation] = useLocation()
  const { items, clearCart, subtotal, itemCount } = useCart()
  const { toast } = useToast()
  const createOrder = useCreateOrder()
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null)

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      notes: "",
    },
  })

  function onSubmit(values: z.infer<typeof checkoutSchema>) {
    if (items.length === 0) {
      toast({
        variant: "destructive",
        title: "Cart is empty",
        description: "Please add items to your cart before checking out.",
      })
      return
    }

    const orderData = {
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      notes: values.notes || undefined,
      items: items.map((item) => ({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
      })),
    }

    createOrder.mutate(
      { data: orderData },
      {
        onSuccess: (order) => {
          setCompletedOrder(order)
          clearCart()
          toast({
            title: "Order placed successfully!",
            description: `Order #${order.id} has been received.`,
          })
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Order failed",
            description: "There was a problem placing your order. Please try again.",
          })
        },
      }
    )
  }

  if (completedOrder) {
    return (
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">
              Order Confirmed!
            </h1>
            <p className="text-lg text-muted-foreground mb-2">
              Thank you for your order, {completedOrder.fullName}
            </p>
            <p className="text-sm text-muted-foreground">
              Order #{completedOrder.id} • {new Date(completedOrder.createdAt).toLocaleString()}
            </p>
          </div>

          <Card className="text-left">
            <CardHeader>
              <CardTitle className="font-serif">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {completedOrder.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-medium text-secondary">{item.itemName}</p>
                      <p className="text-sm text-muted-foreground">
                        ${item.unitPrice.toFixed(2)} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-secondary">
                      ${item.lineTotal.toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="flex justify-between items-center text-lg">
                <span className="font-serif font-semibold text-secondary">Total</span>
                <span className="text-2xl font-bold text-primary">
                  ${completedOrder.subtotal.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="text-left">
            <CardHeader>
              <CardTitle className="font-serif">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">Email:</span>{" "}
                <span className="font-medium">{completedOrder.email}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Phone:</span>{" "}
                <span className="font-medium">{completedOrder.phone}</span>
              </div>
              {completedOrder.notes && (
                <div>
                  <span className="text-muted-foreground">Notes:</span>{" "}
                  <span className="font-medium">{completedOrder.notes}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/menu">Continue Shopping</Link>
            </Button>
            <Button size="lg" asChild>
              <Link href="/">Return Home</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <Link href="/menu" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 group transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" /> Back to Menu
      </Link>

      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-12 animate-fade-in-up">
          Checkout
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-border rounded-xl bg-card">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-serif font-semibold text-secondary mb-2">
              Your cart is empty
            </h3>
            <p className="text-muted-foreground mb-6">
              Add some items to your cart before checking out
            </p>
            <Button asChild>
              <Link href="/menu">Browse Menu</Link>
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3 animate-fade-in-up">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Contact Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} data-testid="input-fullname" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@example.com" {...field} data-testid="input-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="(555) 123-4567" {...field} data-testid="input-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Order Notes (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Any special instructions or notes..."
                                className="resize-none min-h-[100px]"
                                {...field}
                                data-testid="input-notes"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full"
                        disabled={createOrder.isPending}
                        data-testid="button-place-order"
                      >
                        {createOrder.isPending ? "Placing Order..." : "Place Order"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2 animate-fade-in-up stagger-1">
              <Card className="sticky top-28">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 max-h-[400px] overflow-auto">
                    {items.map((item) => (
                      <div key={item.menuItemId} className="flex gap-3">
                        <div className="w-16 h-16 rounded-md overflow-hidden bg-muted flex-shrink-0">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-secondary text-sm truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ${item.price.toFixed(2)} × {item.quantity}
                          </p>
                        </div>
                        <p className="font-semibold text-secondary text-sm">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Items ({itemCount})</span>
                      <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="font-serif text-lg font-semibold text-secondary">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-primary" data-testid="text-checkout-total">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
