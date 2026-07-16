import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
          <Image
            src="https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=2000&auto=format&fit=crop"
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 md:px-8">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Authentic <span className="text-orange-500">Chinese</span> Cuisine in Canada
            </h1>
            <p className="text-gray-300 text-lg max-w-md leading-relaxed">
              Welcome to Phoenix Restaurant, where we bring the rich flavors of authentic Chinese cuisine to Canada. Join us for a taste of China, right in the heart of Canada!
            </p>
            <div className="pt-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-6 text-lg shadow-lg shadow-red-600/20">
                Order Online
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes Section Placeholder */}
      <section className="py-24 bg-[#111111]">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold text-white mb-12">Popular <span className="text-orange-500">Dishes</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Cards will go here in the next phase */}
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5 h-64 flex flex-col justify-end">
                <div className="w-full h-32 bg-white/5 rounded-xl mb-4 animate-pulse" />
                <div className="w-24 h-4 bg-white/10 rounded animate-pulse mb-2" />
                <div className="w-16 h-4 bg-white/10 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
