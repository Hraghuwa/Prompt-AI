import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin } from "lucide-react";

import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  phone: z.string().min(10, {
    message: "Please enter a valid phone number.",
  }),
  date: z.string().min(1, {
    message: "Please select a tentative date.",
  }),
  guestCount: z.string().min(1, {
    message: "Please enter estimated guest count.",
  }),
  message: z.string().optional(),
});

export function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      date: "",
      guestCount: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const res = await apiRequest("POST", "/api/inquiries", {
        ...values,
        eventDate: values.date,
      });
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent",
        description: "We will contact you shortly to discuss your royal celebration.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send inquiry. Please call us directly.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutation.mutate(values);
  }

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
             <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">Get in Touch</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-6 text-foreground">
              Let’s Craft a Celebration <br />
              <span className="italic text-primary">Your Guests Will Never Forget</span>
            </h2>
            <p className="text-muted-foreground mb-12 font-light text-lg">
              Serving the finest culinary experiences across Narmadapuram, Bhopal, and Harda. Reach out to our experts to discuss your event.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/5 rounded-full">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-foreground">Call Us</h4>
                  <p className="text-muted-foreground">+91 98277 85001</p>
                  <p className="text-xs text-gold mt-1 uppercase tracking-widest">Available 9 AM - 9 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/5 rounded-full">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold text-foreground">Office</h4>
                  <p className="text-muted-foreground">Apna Supermarket, Rasuliya, Narmadapuram, 461001</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card p-8 md:p-10 shadow-2xl border-t-4 border-gold rounded-sm relative">
             <div className="absolute top-0 right-0 w-20 h-20 bg-gold/10 rounded-bl-full" />
             
            <h3 className="font-serif text-2xl font-bold mb-6 text-foreground">Send an Inquiry</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-widest text-muted-foreground">Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-muted/20 border-border/50 focus:border-gold rounded-none h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs tracking-widest text-muted-foreground">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 987..." {...field} className="bg-muted/20 border-border/50 focus:border-gold rounded-none h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs tracking-widest text-muted-foreground">Event Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} className="bg-muted/20 border-border/50 focus:border-gold rounded-none h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="guestCount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-widest text-muted-foreground">Approx Guests</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 500" {...field} className="bg-muted/20 border-border/50 focus:border-gold rounded-none h-12" />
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
                      <FormLabel className="uppercase text-xs tracking-widest text-muted-foreground">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your event..." 
                          className="bg-muted/20 border-border/50 focus:border-gold rounded-none min-h-[120px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  disabled={mutation.isPending}
                  className="w-full bg-primary hover:bg-primary/90 text-white h-14 uppercase tracking-widest text-sm rounded-none"
                >
                  {mutation.isPending ? "Sending..." : "Request Callback"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}