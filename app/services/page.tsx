import React from "react";
import { services } from "@/lib/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Plane, Ship, Briefcase, Dog, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const exportServices = services.filter((s) => s.category === "exporting");
  const importServices = services.filter((s) => s.category === "importing");
  const additionalDetails = services.filter((s) => s.category === "additional");

  return (
    <div className="pt-32 pb-24">
      {/* Header */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 tracking-wide uppercase">
            <Briefcase size={16} /> Our Pet Travel Expertise
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-secondary mb-8 tracking-tight">
            Our Relocation <span className="text-primary">Services</span>.
          </h1>
          <p className="text-xl text-secondary/60 max-w-3xl mx-auto leading-relaxed">
            From comprehensive pet exports to dedicated import assistance, we provide end-to-end solutions for every international pet journey.
          </p>
        </div>
      </section>

      {/* Export Section */}
      <section className="py-20 bg-accent/30 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[100%] bg-white/50 -z-10 blob-shape rotate-12" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white">
                  <Plane size={24} />
               </div>
               <h2 className="text-3xl font-extrabold tracking-tight">Exporting Pets From Sri Lanka</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {exportServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Import Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-white">
                   <Ship size={24} />
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight">Importing Pets To Sri Lanka</h2>
             </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {importServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Care */}
      <section className="py-20 bg-secondary text-white relative overflow-hidden rounded-[4rem] mx-6 my-24">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 -z-10 blob-shape rotate-45 scale-150" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold mb-6">Additional Pet Care & Solutions</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Our commitment to your pet goes beyond just transport. We offer complete care solutions for a stress-free transition.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalDetails.map((service) => (
              <div key={service.id} className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/10 transition-all group">
                 <div className="w-16 h-16 bg-primary rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-primary/20 group-hover:scale-110 transition-transform">
                    <Dog size={32} />
                 </div>
                 <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                 <p className="text-white/60 text-sm leading-relaxed mb-8">{service.description}</p>
                 <Link 
                  href={`/services/${service.category}/${service.slug}`}
                  className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-4 transition-all"
                 >
                   Explore Care Options
                   <ArrowRight size={18} />
                 </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
