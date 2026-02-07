import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import logoImg from "@/assets/images/logo.jpg";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
        scrolled
          ? "bg-background/95 backdrop-blur-md py-3 shadow-md border-border/20"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <img src={logoImg} alt="Raghuwanshi Caters Logo" className="h-10 md:h-12 w-auto object-contain rounded-sm" />
          <div className="flex flex-col">
            <span className={cn(
              "font-serif text-xl md:text-2xl font-bold tracking-wider transition-colors duration-300",
              scrolled ? "text-primary" : "text-white"
            )}>
              RAGHUWANSHI
            </span>
            <span className={cn(
              "text-[0.6rem] tracking-[0.3em] uppercase transition-colors duration-300",
              scrolled ? "text-gold" : "text-white/80"
            )}>
              Caters • Est. 1990
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-widest uppercase hover:text-gold transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full",
                scrolled ? "text-foreground" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="outline"
            className={cn(
              "rounded-none border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 uppercase tracking-wider text-xs px-6",
              !scrolled && "bg-transparent border-white/30 text-white hover:bg-white hover:text-primary"
            )}
            asChild
          >
            <a href="tel:+919827785001">
              <Phone className="w-4 h-4 mr-2" /> Call Now
            </a>
          </Button>
          <Button
            className="rounded-none bg-green-600 hover:bg-green-700 text-white border-none uppercase tracking-wider text-xs px-6"
            asChild
          >
            <a href="https://wa.me/919827785001" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={scrolled ? "text-foreground" : "text-white"}>
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l border-gold/20">
              <div className="flex flex-col space-y-8 mt-12 items-center text-center">
                 <div className="mb-4 flex flex-col items-center">
                  <img src={logoImg} alt="Raghuwanshi Caters Logo" className="h-16 w-auto object-contain rounded-sm mb-2" />
                  <span className="font-serif text-2xl font-bold text-primary">RAGHUWANSHI</span>
                  <p className="text-xs tracking-[0.3em] text-gold mt-1">CATERS</p>
                </div>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-lg font-serif text-foreground hover:text-gold transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="flex flex-col gap-4 w-full px-8 mt-8">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white" asChild>
                    <a href="tel:+919827785001"><Phone className="w-4 h-4 mr-2" /> Call Now</a>
                  </Button>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white" asChild>
                    <a href="https://wa.me/919827785001"><MessageCircle className="w-4 h-4 mr-2" /> WhatsApp</a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}