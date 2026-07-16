import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useCreateCateringRequest, CateringEventType } from "@workspace/api-client-react"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { CalendarIcon, PartyPopper, ArrowRight } from "lucide-react"

import cateringImg from "@assets/generated_images/catering.jpg"

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  eventType: z.nativeEnum(CateringEventType, {
    required_error: "Please select an event type",
  }),
  eventDate: z.string().min(1, "Event date is required"),
  guestCount: z.coerce.number().min(1, "Guest count must be at least 1"),
  budget: z.coerce.number().optional().or(z.literal('')),
  itemsNote: z.string().optional(),
  message: z.string().optional(),
})

export default function Catering() {
  const { toast } = useToast()
  const createRequest = useCreateCateringRequest()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      eventDate: "",
      guestCount: 0,
      budget: undefined,
      itemsNote: "",
      message: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Transform empty strings to undefined for API
    const data = {
      ...values,
      budget: values.budget === '' ? undefined : Number(values.budget),
      itemsNote: values.itemsNote || undefined,
      message: values.message || undefined,
    }

    createRequest.mutate(
      { data },
      {
        onSuccess: () => {
          toast({
            title: "Request Received!",
            description: "We'll get back to you within 24 hours to discuss the details.",
          })
          form.reset()
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Something went wrong",
            description: "Please try submitting your request again.",
          })
        }
      }
    )
  }

  const isSuccess = createRequest.isSuccess;

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img 
            src={cateringImg} 
            alt="Catering spread" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center max-w-3xl animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">Gather Around</h1>
          <p className="text-xl text-secondary-foreground/80 font-medium leading-relaxed">
            From intimate morning meetings to grand wedding celebrations, let us fill your table with warmth and craft.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-24 items-start">
            
            {/* Info Column */}
            <div className="lg:col-span-2 space-y-12 animate-fade-in-up stagger-1">
              <div>
                <h2 className="text-3xl font-serif font-bold text-secondary mb-4">How it works</h2>
                <div className="space-y-6 text-muted-foreground">
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0 mt-1">1</div>
                    <div>
                      <h4 className="text-foreground font-bold mb-1">Submit Request</h4>
                      <p className="text-sm">Tell us about your event, headcount, and cravings using the form.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0 mt-1">2</div>
                    <div>
                      <h4 className="text-foreground font-bold mb-1">Consultation</h4>
                      <p className="text-sm">We'll review your needs and finalize the menu and pricing with you.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0 mt-1">3</div>
                    <div>
                      <h4 className="text-foreground font-bold mb-1">Confirmation & Deposit</h4>
                      <p className="text-sm">Secure your date with a 50% deposit. We handle the rest.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-8">
                <h3 className="font-serif text-xl font-bold text-secondary mb-4">Important Details</h3>
                <ul className="space-y-3 text-sm text-muted-foreground list-disc list-inside marker:text-primary">
                  <li>We require at least 72 hours notice for standard bulk orders.</li>
                  <li>Weddings and large events (100+) need a 2-week notice.</li>
                  <li>Delivery is available within a 15-mile radius for an additional fee.</li>
                  <li>Dietary accommodations (GF, Vegan) are available upon request.</li>
                </ul>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-3 bg-card border border-border shadow-xl rounded-3xl p-6 md:p-10 animate-fade-in-up stagger-2">
              {isSuccess ? (
                <div className="text-center py-16 space-y-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                    <PartyPopper size={40} />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-secondary">Request Received!</h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Thank you for thinking of Kanz Bakery for your event. We will review your request and get back to you within 24 hours.
                  </p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => {
                      createRequest.reset()
                      form.reset()
                    }}
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h2 className="text-2xl font-serif font-bold text-secondary mb-2">Event Inquiry</h2>
                    <p className="text-muted-foreground">Fill out the details below and we'll craft a custom proposal.</p>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Jane Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="jane@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="(555) 000-0000" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="eventType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Event Type</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select event type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="wedding">Wedding</SelectItem>
                                  <SelectItem value="corporate">Corporate Event</SelectItem>
                                  <SelectItem value="birthday">Birthday Party</SelectItem>
                                  <SelectItem value="bulk_order">Bulk Order (Office/Meeting)</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-3 gap-6 border-y border-border/50 py-6 my-6">
                        <FormField
                          control={form.control}
                          name="eventDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Date</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Input type="date" {...field} className="pl-10" />
                                  <CalendarIcon className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="guestCount"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Est. Headcount</FormLabel>
                              <FormControl>
                                <Input type="number" min="1" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="budget"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Budget (Optional)</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                                  <Input type="number" min="0" step="50" className="pl-7" placeholder="e.g. 500" {...field} value={field.value ?? ''} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="itemsNote"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>What are you craving?</FormLabel>
                            <FormDescription>
                              List any specific items from our menu, or general ideas (e.g. "mostly pastries and some coffee").
                            </FormDescription>
                            <FormControl>
                              <Textarea 
                                placeholder="I'd love 2 dozen croissants, an assortment of cookies..." 
                                className="min-h-[100px]"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Additional Notes</FormLabel>
                            <FormDescription>
                              Any allergies, venue logistics, or other details we should know?
                            </FormDescription>
                            <FormControl>
                              <Textarea 
                                placeholder="Half the guests are gluten-free..." 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" size="lg" className="w-full text-lg h-14" disabled={createRequest.isPending}>
                        {createRequest.isPending ? "Sending Request..." : (
                          <span className="flex items-center gap-2">Submit Inquiry <ArrowRight size={20} /></span>
                        )}
                      </Button>
                    </form>
                  </Form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
