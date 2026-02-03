import { Star, Award, Calendar, Users } from "lucide-react";

export function Trust() {
  const items = [
    { icon: Calendar, label: "Serving Since", value: "1990" },
    { icon: Award, label: "Years of Excellence", value: "35+" },
    { icon: Star, label: "Luxury Events", value: "1000+" },
    { icon: Users, label: "Happy Guests", value: "5M+" },
  ];

  return (
    <section className="bg-primary py-12 border-b border-gold/20 relative overflow-hidden">
       {/* Background pattern overlay could go here */}
       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
       
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="mb-4 p-3 rounded-full border border-gold/20 bg-black/20 group-hover:border-gold/60 transition-colors duration-300">
                <item.icon className="w-6 h-6 text-gold" />
              </div>
              <span className="font-serif text-3xl md:text-4xl font-bold text-white mb-1">
                {item.value}
              </span>
              <span className="text-xs uppercase tracking-widest text-white/60">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}