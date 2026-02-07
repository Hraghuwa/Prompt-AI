import { Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImg from "@/assets/images/logo.jpg";

export function Footer() {
  return (
    <footer className="bg-royal text-royal-foreground pt-20 pb-10 border-t border-gold/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex flex-col items-center md:items-start">
              <img src={logoImg} alt="Raghuwanshi Caters Logo" className="h-16 w-auto object-contain rounded-sm mb-3" />
              <span className="font-serif text-3xl font-bold tracking-wider text-white">
                RAGHUWANSHI
              </span>
              <span className="text-xs tracking-[0.4em] uppercase text-gold mt-2">
                Caters • Est. 1990
              </span>
            </div>
            <p className="text-white/60 font-light leading-relaxed max-w-sm mx-auto md:mx-0">
              Defining luxury weddings with unforgettable flavors, flawless service, and royal hospitality for over three decades.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <Button size="icon" variant="ghost" className="text-white/60 hover:text-gold hover:bg-transparent">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-white/60 hover:text-gold hover:bg-transparent">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-white/60 hover:text-gold hover:bg-transparent">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl text-gold">Services</h3>
            <ul className="space-y-4 text-white/70 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Grand Weddings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporate Events</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Private Celebrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Live Counters</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl text-gold">Contact Us</h3>
            <div className="space-y-4 text-white/70 font-light">
              <p>Apna Supermarket, Rasuliya, Narmadapuram, 461001</p>
              <p className="text-xl text-white font-serif">+91 98277 85001</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="font-serif text-2xl text-white/20 italic mb-4">"Excellence is our tradition."</p>
          <p className="text-xs text-white/40 uppercase tracking-widest">
            © {new Date().getFullYear()} Raghuwanshi Caters. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}