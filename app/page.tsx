import { Hero } from "@/components/home/Hero";
import { Globe, Shield, Plane, Clock, ArrowRight } from "lucide-react";
import { services } from "@/lib/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  const featuredServices = services.slice(0, 3);

  return (
    <div>
      <Hero />
      
      {/* Features Overview */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { 
                icon: Globe, 
                title: "Global Reach", 
                desc: "Relocating pets to and from over 150 countries worldwide." 
              },
              { 
                icon: Shield, 
                title: "Safety First", 
                desc: "IPATA accredited and BOAS certified specialists." 
              },
              { 
                icon: Plane, 
                title: "Expert Logistics", 
                desc: "Specialized flight arrangements and ground transport." 
              },
              { 
                icon: Clock, 
                title: "24/7 Support", 
                desc: "Constant monitoring and support during the entire journey." 
              },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col gap-4 group">
                <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-secondary/60 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-accent/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40%] h-[100%] bg-white/40 -z-10 blob-shape rotate-12 scale-150" />
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight italic">Our Specialised Services</h2>
          <p className="text-secondary/60 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
            Tailored solutions for every unique pet relocation need, ensuring peace of mind for you and your furry friends.
          </p>
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <Link href="/services">
              <Button size="lg" variant="outline" className="group">
                View All Services
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Quote Section */}
      <section className="py-24 bg-secondary text-white text-center rounded-[3rem] mx-6 my-24 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 -z-10 blob-shape rotate-45 scale-125 opacity-30" />
        <div className="max-w-4xl mx-auto px-6">
           <span className="text-primary font-bold uppercase tracking-widest text-sm mb-6 inline-block">Trusted by Thousands</span>
           <h2 className="text-4xl md:text-6xl font-extrabold mb-10 italic leading-tight">
             "They treated our dog like family. The safest relocation experience we've ever had."
           </h2>
           <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-200 border-2 border-primary" />
              <div>
                 <p className="font-bold">Sarah & Max (Golden Retriever)</p>
                 <p className="text-white/40 text-sm italic">Relocated from Sri Lanka to Australia</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
