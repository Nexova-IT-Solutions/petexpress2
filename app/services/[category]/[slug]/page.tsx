import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "@/lib/data/services";
import { CheckCircle2, ArrowLeft, Plane } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

type Props = {
  params: Promise<{
    category: string;
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | PetExpress Sri Lanka`,
    description: service.description,
  };
}

export default async function ServicePage({ params }: Props) {
  const { category, slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24">
      {/* Hero Banner */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 opacity-30">
           <div className="absolute inset-0 bg-gradient-to-r from-secondary to-transparent z-10" />
           <Image 
            src="/images/dog-hero.png" 
            alt={service.title}
            fill
            className="object-cover"
           />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full mt-10">
          <Link 
            href="/services" 
            className="inline-flex items-center gap-2 text-white/60 hover:text-primary transition-colors mb-6 text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Back to Services
          </Link>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
            {service.title}
          </h1>
          <p className="text-xl text-white/70 max-w-2xl leading-relaxed uppercase tracking-widest font-semibold text-sm">
            {category.replace("-", " ")} Relocation
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="prose prose-lg max-w-none text-secondary/80 leading-relaxed mb-12">
              <h2 className="text-3xl font-bold text-secondary mb-6">Overview</h2>
              <p>{service.content}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-accent/30 p-8 rounded-3xl">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Plane className="text-primary" />
                  Key Highlights
                </h3>
                <ul className="space-y-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium">
                      <CheckCircle2 size={18} className="text-primary mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-secondary p-8 rounded-3xl text-white">
                <h3 className="text-xl font-bold mb-4">Why Choose Us?</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  We are IPATA members and BOAS certified specialists ensuring the highest standards of animal welfare.
                </p>
                <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-secondary">
                  Our Certifications
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              {/* Quote Form Callout */}
              <div className="bg-white border border-gray-100 shadow-2xl shadow-black/5 p-8 rounded-3xl">
                <h3 className="text-2xl font-bold mb-4 italic">Get a Personalised Relocation Quote</h3>
                <p className="text-secondary/60 text-sm mb-8 leading-relaxed">
                  Tell us about your pet and destination. Our experts will get back to you with a detailed plan.
                </p>
                <form className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full h-12 px-4 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="w-full h-12 px-4 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <Button className="w-full" size="lg">Send Request</Button>
                </form>
              </div>

              {/* Need Help? */}
              <div className="p-8 rounded-3xl bg-primary text-white">
                <h3 className="text-xl font-bold mb-2">Need Immediate Help?</h3>
                <p className="text-white/80 text-sm mb-6">Our experts are available 24/7 for emergency relocation support.</p>
                <a href="tel:+94772743253" className="text-2xl font-bold hover:underline">+94 772 743 253</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
