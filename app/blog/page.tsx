import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane, Clock, User } from "lucide-react";

export default function BlogPage() {
  const posts = [
    {
      title: "How to Prepare Your Pet for a Long-Distance Flight",
      excerpt: "Relocating your pet overseas requires careful preparation. Here is a guide on how to get started.",
      date: "Oct 12, 2026",
      author: "Relocation Expert",
      image: "/images/dog-hero.png"
    },
    {
      title: "Understanding UK Pet Travel Rules for 2026",
      excerpt: "The UK recently updated its requirements for imported pets. Make sure you stay compliant with our latest tips.",
      date: "Sep 28, 2026",
      author: "Compliance Officer",
      image: "/images/cat-hero.png"
    },
    {
      title: "Selecting the Perfect Travel Crate for Your Pet",
      excerpt: "IATA-compliant crates are mandatory for pet relocation. Here's a guide on how to measure your pet correctly.",
      date: "Aug 15, 2026",
      author: "Logistics Team",
      image: "/images/dog-hero.png"
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 inline-block italic">Pet Travel Insights</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-secondary mb-8 tracking-tight">
            Our Latest <span className="text-primary">Journal</span>.
          </h1>
          <p className="text-xl text-secondary/60 max-w-2xl mx-auto leading-relaxed">
            Stay updated with the latest news, regulations and expert tips for international pet relocation.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
           {posts.map((post, i) => (
             <article key={i} className="group flex flex-col gap-6">
                <div className="aspect-[16/10] rounded-[2.5rem] bg-accent/30 overflow-hidden relative shadow-2xl shadow-black/5">
                   <Image 
                    src={post.image} 
                    alt={post.title}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                   />
                </div>
                
                <div className="flex items-center gap-4 text-sm font-medium text-secondary/40">
                   <div className="flex items-center gap-1">
                      <Clock size={16} />
                      {post.date}
                   </div>
                   <div className="flex items-center gap-1">
                      <User size={16} />
                      {post.author}
                   </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-2xl font-bold italic group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                   </h3>
                   <p className="text-secondary/60 text-sm leading-relaxed mb-6">
                      {post.excerpt}
                   </p>
                   <Link 
                    href="/blog" 
                    className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-4 transition-all"
                   >
                     Read Article
                     <ArrowRight size={18} />
                   </Link>
                </div>
             </article>
           ))}
        </div>

        {/* Newsletter Signup (Placeholder) */}
        <div className="max-w-7xl mx-auto px-6 mt-32">
           <div className="bg-accent/50 p-16 rounded-[4rem] flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
              <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[30%] h-full bg-white/40 -z-10 blob-shape rotate-12" />
              <div className="max-w-xl">
                 <h2 className="text-4xl font-extrabold mb-4 italic">Subscribe to Our Newsletter</h2>
                 <p className="text-secondary/60 font-medium italic">Join our community for expert relocation tips and global travel advice.</p>
              </div>
              <div className="flex w-full lg:w-auto h-16 bg-white p-2 rounded-full shadow-xl shadow-black/5">
                 <input type="email" placeholder="Enter your email address" className="flex-1 px-8 rounded-full focus:outline-none text-sm font-semibold" />
                 <button className="h-full px-10 rounded-full bg-primary text-white font-bold transition-all hover:bg-primary/90">
                    Subscribe
                 </button>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
