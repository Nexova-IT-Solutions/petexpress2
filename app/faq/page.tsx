import React from "react";
import { HelpCircle, ChevronDown, CheckCircle2 } from "lucide-react";

export default function FAQPage() {
  const faqs = [
    {
      q: "What are the common requirements for pet export?",
      a: "Exporting a pet usually requires microchipping, rabies vaccinations, and a health certificate issued within a specific window before travel. Destination-specific rules (like blood tests for Australia or Singapore) may apply."
    },
    {
      q: "How long does the relocation process take?",
      a: "Preparation can take anywhere from 1 to 6 months depending on the destination. Some countries require blood tests with a 180-day waiting period, while others can be ready in a few weeks."
    },
    {
      q: "Are my pets traveled in a pressurized cabin?",
      a: "Yes, pets travel in the cargo hold which is pressurized and temperature-controlled, just like the passenger cabin. Our team ensures they are the last to board and first to disembark."
    },
    {
      q: "What is IPATA and why does it matter?",
      a: "IPATA (International Pet and Animal Transportation Association) is the global network of professional pet shippers. Being a member ensures we follow the highest standards of safety and ethics."
    },
    {
      q: "Can you provide travel crates?",
      a: "Yes, we provide IATA-compliant travel crates tailored to your pet's size. Ensuring the correct crate size is critical for airline approval and pet comfort."
    },
    {
      q: "What is BOAS and why is it important?",
      a: "BOAS (Brachycephalic Obstructive Airway Syndrome) affects flat-faced breeds like Pugs and Bulldogs. We are BOAS certified, meaning we have the expertise to provide specialized care for these breeds during high-altitude travel."
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center mb-16">
           <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 inline-block italic">Knowledge Base</span>
           <h1 className="text-5xl md:text-7xl font-extrabold text-secondary mb-8 tracking-tight">
             Frequently Asked <span className="text-primary">Questions</span>.
           </h1>
           <p className="text-xl text-secondary/60 leading-relaxed italic">
             Everything you need to know about international pet relocation in one place.
           </p>
        </div>

        <div className="max-w-3xl mx-auto px-6 space-y-6">
           {faqs.map((faq, i) => (
             <div key={i} className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-xl shadow-black/5 hover:border-primary/20 transition-all group">
                <div className="flex items-center justify-between mb-4">
                   <h3 className="text-xl font-bold italic pr-8">{faq.q}</h3>
                   <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <HelpCircle size={20} />
                   </div>
                </div>
                <p className="text-secondary/60 leading-relaxed text-sm">
                   {faq.a}
                </p>
             </div>
           ))}
        </div>

        <div className="max-w-4xl mx-auto px-6 mt-24 text-center">
           <div className="p-12 rounded-[3.5rem] bg-secondary text-white relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 -z-10 blob-shape rotate-45 scale-125" />
              <h2 className="text-3xl font-extrabold mb-6">Still Have Questions?</h2>
              <p className="text-white/60 mb-10">Our relocation specialists are available 24/7 to provide free consultations.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <button className="h-14 px-10 rounded-full bg-primary text-white font-bold transition-all hover:bg-primary/90">
                    Contact Us Now
                 </button>
                 <button className="h-14 px-10 rounded-full border border-white/20 text-white font-bold transition-all hover:bg-white/10">
                    Learn About BOAS
                 </button>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
