import React from "react";
import Image from "next/image";
import { Award, ShieldCheck, Heart, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 inline-block italic">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-secondary mb-8 tracking-tight">
              Relocating Pets With <span className="text-primary">Love</span> Since 2014.
            </h1>
            <p className="text-xl text-secondary/70 leading-relaxed mb-6">
              PetExpress was founded on a simple principle: every pet deserves a first-class travel experience. We understand that pets are family, and we treat them as our own.
            </p>
            <p className="text-lg text-secondary/60 leading-relaxed italic border-l-4 border-primary pl-6 py-2">
              "Our mission is to bridge the gap between continents for your furry friends, ensuring safety, comfort, and peace of mind at every step."
            </p>
          </div>
          <div className="relative">
             <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl shadow-black/10">
                <Image 
                 src="/images/cat-hero.png" 
                 alt="Our Mission"
                 fill
                 className="object-cover"
                />
             </div>
             <div className="absolute -bottom-10 -right-10 bg-primary text-white p-10 rounded-[2rem] shadow-xl">
                <p className="text-5xl font-extrabold mb-1 tracking-tighter">10+</p>
                <p className="text-sm font-bold uppercase tracking-widest opacity-80">Years of Care</p>
             </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-accent/30 rounded-[4rem] mx-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold mb-6">Our Core Values</h2>
            <p className="text-secondary/60 max-w-2xl mx-auto italic">What makes PetExpress the most trusted name in Sri Lankan pet relocation.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: ShieldCheck, title: "Safety First", desc: "Rigorous safety protocols and IPATA standards." },
              { icon: Award, title: "Certified Expertise", desc: "BOAS certified handlers for special dog breeds." },
              { icon: Heart, title: "Animal Welfare", desc: "Every decision is made with the pet's health as priority." },
              { icon: Users, title: "Personalised Care", desc: "Unique relocation plans for every unique pet." },
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-xl shadow-black/5 flex flex-col gap-4 hover:-translate-y-2 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-primary">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-secondary/60 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
