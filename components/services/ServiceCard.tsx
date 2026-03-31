import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { Service } from "@/lib/data/services";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  className?: string;
};

export function ServiceCard({ service, className }: ServiceCardProps) {
  return (
    <div className={cn(
      "group bg-white p-8 rounded-[2.5rem] shadow-xl shadow-black/5 flex flex-col gap-6",
      "hover:-translate-y-2 hover:shadow-2xl transition-all duration-300",
      className
    )}>
      {/* Icon/Category Badge */}
      <div className="flex items-center justify-between">
        <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
           <Plane size={24} />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-secondary/40">
           {service.category.replace("-", " ")}
        </span>
      </div>

      <div className="space-y-3">
        <h3 className="text-2xl font-bold group-hover:text-primary transition-colors leading-tight">
          {service.title}
        </h3>
        <p className="text-secondary/60 text-sm leading-relaxed line-clamp-3">
          {service.description}
        </p>
      </div>

      <div className="mt-auto pt-4 border-t border-gray-50">
        <Link 
          href={`/services/${service.category}/${service.slug}`}
          className="inline-flex items-center gap-2 text-primary font-bold text-sm tracking-tight hover:gap-4 transition-all"
        >
          View Service Details
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
