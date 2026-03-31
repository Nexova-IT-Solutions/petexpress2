import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { cn } from "@/lib/utils";
import Image from "next/image";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PetExpress | International Pet Relocation Experts",
  description: "End-to-end international pet relocation services in Sri Lanka. IPATA accredited, BOAS certified, and 24/7 support for your pet's safe journey.",
  keywords: "pet relocation, international pet travel, pet transport sri lanka, IPATA, BOAS certified",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(
        inter.variable,
        outfit.variable,
        "min-h-screen bg-white font-sans antialiased text-secondary"
      )}>
        <Navbar />
        <main className="flex-1">{children}</main>
        {/* Footer will be added here once created */}
        <footer className="bg-secondary text-white py-20 px-6">
           <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
              <span className="text-3xl font-bold tracking-tight">
                Pet<span className="text-primary">Express</span>
              </span>
              <p className="text-secondary-foreground/60 text-sm">© 2026 PetExpress Sri Lanka. All Rights Reserved.</p>
           </div>
        </footer>
      </body>
    </html>
  );
}
