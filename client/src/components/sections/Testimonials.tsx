import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    text: "People still remember the food at our wedding. The presentation was royal, and the taste was authentic. Raghuwanshi Caters truly made our day unforgettable.",
    author: "Aditi & Rahul Sharma",
    event: "Royal Wedding, Udaipur"
  },
  {
    text: "Professionalism at its peak. They handled our corporate gala for 500 guests with such grace. The live counters were a massive hit.",
    author: "Vikram Malhotra",
    event: "Corporate Gala, Mumbai"
  },
  {
    text: "We wanted a traditional menu with a modern touch, and they delivered perfection. Every guest asked us about the caterer.",
    author: "Mrs. Kapoor",
    event: "Golden Anniversary"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background border-t border-gold/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">Testimonials</span>
          <h2 className="font-serif text-4xl font-bold mt-3 text-foreground">
            Words from our <span className="italic text-primary">Patrons</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {testimonials.map((t, i) => (
                <CarouselItem key={i} className="md:basis-1/1 lg:basis-1/1">
                  <div className="p-4">
                    <Card className="bg-muted/30 border-none shadow-none">
                      <CardContent className="flex flex-col items-center text-center p-10">
                        <Quote className="w-12 h-12 text-gold/30 mb-6" />
                        <p className="text-xl md:text-2xl font-serif text-foreground/80 italic mb-8 leading-relaxed">
                          "{t.text}"
                        </p>
                        <div className="border-t border-gold/20 w-16 mb-6" />
                        <h4 className="font-bold text-primary tracking-wide uppercase text-sm">
                          {t.author}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">
                          {t.event}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex border-gold text-gold hover:bg-gold hover:text-white" />
            <CarouselNext className="hidden md:flex border-gold text-gold hover:bg-gold hover:text-white" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}