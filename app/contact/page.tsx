import React from "react";
import { Mail, Phone, MapPin, Globe, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          {/* Left Side: Info */}
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 inline-block italic tracking-widest">Get in Touch</span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-secondary mb-8 tracking-tight">
              Let's Talk About Your <span className="text-primary">Pet's</span> Journey.
            </h1>
            <p className="text-xl text-secondary/70 leading-relaxed mb-12">
               Our specialists are ready to answer any questions you have about international relocation. We are available 24/7 for urgent consultations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
               {[
                 { icon: Phone, title: "Phone/WhatsApp", value: "+94 772 743 253", sub: "+94 77 22 88 181" },
                 { icon: Mail, title: "Email Address", value: "info@petexpress.lk", sub: "relocations@petexpress.lk" },
                 { icon: MapPin, title: "Our Location", value: "Terminal 2, Air Cargo Village", sub: "Bandaranaike Int Airport (CMB)" },
                 { icon: Clock, title: "Operating Hours", value: "24/7 Operations", sub: "Daily Support" },
               ].map((info, i) => (
                 <div key={i} className="flex flex-col gap-3 group">
                   <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                     <info.icon size={24} />
                   </div>
                   <h3 className="font-bold text-lg mb-1">{info.title}</h3>
                   <p className="text-secondary font-bold hover:text-primary transition-colors cursor-pointer">{info.value}</p>
                   <p className="text-secondary/50 text-sm italic">{info.sub}</p>
                 </div>
               ))}
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-2xl shadow-black/5 relative overflow-hidden">
             <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary/5 -z-10 blob-shape rotate-12" />
             <h3 className="text-3xl font-extrabold mb-8 italic">Send Us a Message</h3>
             <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold secondary/60">Full Name</label>
                      <input type="text" className="h-14 px-5 rounded-2xl border border-gray-50 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="John Doe" />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold secondary/60">Email Address</label>
                      <input type="email" className="h-14 px-5 rounded-2xl border border-gray-50 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="john@example.com" />
                   </div>
                </div>
                <div className="flex flex-col gap-2">
                   <label className="text-sm font-bold secondary/60">How Can We Help?</label>
                   <select className="h-14 px-5 rounded-2xl border border-gray-50 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                      <option>Export Relocation</option>
                      <option>Import Relocation</option>
                      <option>Veterinary Support</option>
                      <option>Other / General Inquiry</option>
                   </select>
                </div>
                <div className="flex flex-col gap-2">
                   <label className="text-sm font-bold secondary/60">Your Message</label>
                   <textarea rows={5} className="p-5 rounded-2xl border border-gray-50 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Tell us more about your pet's journey..."></textarea>
                </div>
                <Button size="lg" className="w-full">
                  Send Message
                  <Send size={18} className="ml-2" />
                </Button>
             </form>
          </div>
        </div>
      </section>
    </div>
  );
}
