"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Organic Background Blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[120%] bg-accent/50 -z-10 blob-shape rotate-12 transition-all duration-700" />
      <div className="absolute top-[20%] right-[10%] w-[45%] h-[80%] bg-primary/5 -z-10 blob-shape -rotate-12 transition-all duration-700" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold self-start tracking-wide uppercase">
            <CheckCircle2 size={16} />
            IPATA Accredited Pet Relocation
          </div>
          
          <h1 className="text-6xl lg:text-7xl font-extrabold text-secondary leading-[1.1] tracking-tight">
            Safe Travels for Your <span className="text-primary">Furriest</span> Family Members.
          </h1>
          
          <p className="text-xl text-secondary/70 leading-relaxed max-w-xl">
            We provide stress-free, end-to-end international pet relocation services. From documentation to door-to-door delivery, your pet's comfort is our priority.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="group">
              Get a Free Quote
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline">
              Explore Services
            </Button>
          </div>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
             <div className="flex -space-x-4">
                {[1,2,3,4].map((i) => (
                   <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <div className="w-full h-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">PET</div>
                   </div>
                ))}
             </div>
             <p className="text-sm font-medium text-secondary/60">
                <span className="text-secondary font-bold">5,000+</span> pets relocated worldwide successfully.
             </p>
          </div>
        </motion.div>

        {/* Right Side: Imagery */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          {/* Main Pet Image Overlay */}
          <div className="relative z-10 w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl shadow-primary/20">
            <Image 
              src="/images/dog-hero.png" 
              alt="Happy Golden Retriever"
              fill
              className="object-cover object-center transform hover:scale-110 transition-transform duration-1000"
              priority
            />
          </div>
          
          {/* Small Floating Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-3xl shadow-xl shadow-black/5 flex items-center gap-4 max-w-xs"
          >
             <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                <CheckCircle2 size={24} />
             </div>
             <div>
                <h4 className="font-bold text-secondary">Verified Safety</h4>
                <p className="text-xs text-secondary/60 font-medium leading-normal">Every relocation is monitored 24/7 with our live tracking system.</p>
             </div>
          </motion.div>

          {/* Decorative Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 -z-10 blob-shape rotate-45 scale-125 opacity-50" />
        </motion.div>
      </div>
    </section>
  );
}
