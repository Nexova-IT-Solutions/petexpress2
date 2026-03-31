export type Service = {
  id: string;
  title: string;
  slug: string;
  category: "exporting" | "importing" | "additional";
  description: string;
  content: string;
  image: string;
  features: string[];
};

export const services: Service[] = [
  {
    id: "export-uk",
    title: "Pet Export to United Kingdom",
    slug: "uk",
    category: "exporting",
    description: "Specialized pet relocation from Sri Lanka to the UK with full compliance to UK pet travel rules.",
    content: "Moving your pet to the UK requires careful planning, including microchipping, rabies vaccinations, and specific health certificate timings. Our team handles every detail to ensure your pet enters the UK smoothly.",
    image: "/images/service-export.jpg",
    features: ["Rabies Vaccination Guidance", "UK Health Certificates", "Approved Airline Routes", "Customs Clearance in UK"],
  },
  {
    id: "export-usa",
    title: "Pet Export to USA",
    slug: "usa",
    category: "exporting",
    description: "Stress-free pet transport to any state in the USA with expert documentation handling.",
    content: "The USA has specific requirements for importing pets, vary by state and species. We provide customized plans for your pet's journey to the US, ensuring they meet all CDC and USDA requirements.",
    image: "/images/service-export-usa.jpg",
    features: ["CDC Compliance", "USDA Health Certificates", "Major US Hub Support", "State-Specific Advice"],
  },
  {
    id: "import-general",
    title: "Importing Pets to Sri Lanka",
    slug: "to-sri-lanka",
    category: "importing",
    description: "Complete assistance for bringing your pets home to Sri Lanka from anywhere in the world.",
    content: "Importing a pet to Sri Lanka involves obtaining import permits from the DAPH and ensuring all vaccinations are up to date. We handle the local bureaucracy so you can focus on your move.",
    image: "/images/service-import.jpg",
    features: ["Import Permit Processing", "DAPH Documentation", "Airport Clearance", "Home Delivery"],
  },
  {
    id: "vet-care",
    title: "Veterinary & Health Services",
    slug: "veterinary",
    category: "additional",
    description: "Professional veterinary check-ups, microchipping, and certifications required for travel.",
    content: "Travel-ready pets need specialized medical attention. Our partner vets provide microchipping, blood tests, and health certifications specifically for international relocation.",
    image: "/images/service-vet.jpg",
    features: ["ISO Microchipping", "Rabies Titre Tests", "Health Check-ups", "Travel Fit Certification"],
  },
  {
    id: "boarding",
    title: "Pet Boarding & Comfort",
    slug: "boarding",
    category: "additional",
    description: "Safe and comfortable boarding facilities for your pets before or after their journey.",
    content: "Sometimes travel schedules don't align perfectly. Our premium boarding facilities provide a stress-free environment for your pets while waiting for their flights.",
    image: "/images/service-boarding.jpg",
    features: ["Climate Controlled", "24/7 Monitoring", "Personalized Feeding", "Daily Exercise"],
  },
];
