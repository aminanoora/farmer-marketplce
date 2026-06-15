import React, { useState } from "react";
import { Search, MapPin, CheckCircle, ArrowLeft, Leaf, Award, Compass, Tractor } from "lucide-react";
import { motion } from "motion/react";
import { Farmer } from "../types";
import { farmers } from "../data";

interface FarmersListPageProps {
  onBackToHome: () => void;
  onNavigateTo: (path: string) => void;
  farmersList?: Farmer[];
}

export default function FarmersListPage({ onBackToHome, onNavigateTo, farmersList = farmers }: FarmersListPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const filteredFarmers = farmersList.filter((farmer) => {
    // Search query filter
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      farmer.name.toLowerCase().includes(q) ||
      farmer.farmName.toLowerCase().includes(q) ||
      farmer.location.toLowerCase().includes(q) ||
      (farmer.speciality && farmer.speciality.toLowerCase().includes(q));

    // Tag / Badge filter
    if (selectedTag === "organic") {
      return matchesSearch && farmer.badges.includes("ORGANIC");
    }
    if (selectedTag === "top-rated") {
      return matchesSearch && farmer.badges.includes("TOP RATED");
    }
    if (selectedTag === "awarded") {
      return matchesSearch && farmer.badges.includes("AWARDED");
    }

    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-cream-base font-sans pb-16">
      {/* Back button container */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 pb-2">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-2 text-primary hover:text-secondary text-xs font-bold uppercase tracking-wider cursor-pointer transition-all hover:translate-x-[-4px]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </button>
      </div>

      {/* Hero Header Section */}
      <section className="relative max-w-7xl mx-auto mt-2 mb-10 px-4 md:px-12">
        <div className="relative h-72 md:h-96 w-full overflow-hidden bg-surface-container rounded-3xl shadow-md">
          <img
            className="w-full h-full object-cover select-none"
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80"
            alt="Scenic agricultural landscape"
          />
          <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px]" />
          <div className="absolute inset-0 flex items-center p-6 md:p-12">
            <div className="max-w-2xl bg-cream-lowest/90 p-6 md:p-8 rounded-2xl border border-outline-variant/60 backdrop-blur-md text-left shadow-lg">
              <h1 className="font-serif text-2xl md:text-4xl font-extrabold text-primary mb-3">Meet Our Farmers</h1>
              <p className="text-xs md:text-sm text-on-surface-variant font-medium leading-relaxed mb-4">
                The heartbeat of Krishi Market. We partner directly with local producers who prioritize sustainability, biodiversity, and premium mineral-rich nutrition over mass logistics.
              </p>
              <div className="flex gap-2">
                <span className="bg-primary text-cream-lowest px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                  No Middlemen
                </span>
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                  100% Direct
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter section */}
      <section className="max-w-7xl mx-auto px-4 md:px-12 mb-8">
        <div className="bg-cream-lowest p-5 rounded-2xl border border-outline-variant/50 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Real-time search field */}
          <div className="w-full md:w-96 relative">
            <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 text-outline h-4.5 w-4.5" />
            <input
              type="text"
              placeholder="Search by name, farm, region or crop..."
              className="w-full h-[46px] pl-12 pr-4 bg-cream-low/40 rounded-xl border border-outline-variant/60 focus:ring-1 focus:ring-primary focus:border-primary outline-none text-xs font-semibold"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { id: "all", label: "All Farms" },
              { id: "organic", label: "Organic" },
              { id: "top-rated", label: "Top Rated" },
              { id: "awarded", label: "Awarded" },
            ].map((pill) => (
              <button
                key={pill.id}
                onClick={() => setSelectedTag(pill.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedTag === pill.id
                    ? "bg-primary text-cream-lowest shadow-sm scale-95"
                    : "bg-cream-low/50 text-on-surface-variant border border-outline-variant/30 hover:bg-cream-low"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Farmers Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFarmers.map((farmer) => (
            <motion.div
              key={farmer.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-cream-lowest border border-outline-variant/50 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col justify-between group text-left"
            >
              {/* Header profile thumbnail */}
              <div className="p-6 pb-0 flex items-start gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/25 shrink-0 bg-[#f5f3ee] select-none">
                  <img
                    className="w-full h-full object-cover"
                    src={farmer.avatarUrl}
                    alt={farmer.name}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="font-serif text-base font-extrabold text-primary truncate">
                      {farmer.name}
                    </h3>
                    {farmer.isVerified && (
                      <CheckCircle className="h-4.5 w-4.5 text-primary fill-primary-fixed shrink-0" />
                    )}
                  </div>
                  <p className="text-xs font-bold text-secondary-container-on mt-0.5">
                    {farmer.farmName}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] text-on-surface-variant/75 font-semibold mt-1">
                    <MapPin className="h-3 w-3 text-emerald-700 shrink-0" /> {farmer.location}
                  </span>
                </div>
              </div>

              {/* Bio & Badges */}
              <div className="p-6 pt-4 flex-grow flex flex-col justify-between space-y-4">
                <p className="text-xs text-on-surface-variant font-medium leading-relaxed line-clamp-3">
                  {farmer.bio || "Regenerative biological farming specialized in soil integrity."}
                </p>

                {/* Badges list */}
                <div className="flex flex-wrap gap-1">
                  {farmer.badges.map((badge, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-cream-low text-[9px] font-black uppercase tracking-wider rounded text-secondary"
                    >
                      {badge}
                    </span>
                  ))}
                  {farmer.speciality && (
                    <span className="px-2 py-0.5 bg-primary/5 text-[9px] font-black uppercase tracking-wider rounded text-primary">
                      {farmer.speciality}
                    </span>
                  )}
                </div>

                {/* Primary navigation button to individual profile */}
                <button
                  onClick={() => onNavigateTo(`/farmer/${farmer.id}`)}
                  className="w-full py-2.5 bg-primary hover:bg-primary-container text-cream-lowest font-black text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer text-center"
                >
                  View Full Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredFarmers.length === 0 && (
          <div className="p-16 text-center bg-cream-lowest rounded-3xl border border-outline-variant/45 space-y-4 max-w-lg mx-auto">
            <Tractor className="h-10 w-10 text-outline mx-auto animate-pulse" />
            <h3 className="font-serif text-md font-bold text-primary">No producers discovered</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              We couldn't locate any farmers matching your query "{searchQuery}". Try exploring general regions or agricultural badges.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedTag("all");
              }}
              className="px-5 py-2.5 bg-primary text-cream-lowest font-black text-2xs uppercase tracking-widest rounded-xl hover:bg-primary-container transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
