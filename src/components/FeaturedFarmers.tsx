import { ShieldAlert, Verified } from "lucide-react";
import { Farmer } from "../types";
import { farmers } from "../data";
import { motion } from "motion/react";

interface FeaturedFarmersProps {
  onViewProfile: (farmer: Farmer) => void;
  onViewAllFarmers: () => void;
}

export default function FeaturedFarmers({ onViewProfile, onViewAllFarmers }: FeaturedFarmersProps) {
  return (
    <section className="bg-cream-low py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-2">
              Featured Farmers
            </h3>
            <p className="text-on-surface-variant max-w-xl text-sm md:text-base">
              Meet the people bringing fresh, honest food from their soil to your table.
            </p>
          </div>
          <button
            onClick={onViewAllFarmers}
            className="text-xs font-black text-cream-lowest bg-primary hover:bg-primary-container px-5 py-3 rounded-full mt-2 md:mt-0 transition-all duration-200 cursor-pointer active:scale-95 shadow-sm select-none hover:-translate-y-0.5 tracking-wider uppercase inline-flex items-center gap-1.5 shrink-0"
            style={{ fontFamily: 'var(--font-sans)', outline: 'none' }}
          >
            See All Farmers ➔
          </button>
        </div>

        {/* Horizontal scroll list */}
        <div className="flex overflow-x-auto gap-6 pb-6 custom-scrollbar scroll-smooth">
          {farmers.map((farmer) => (
            <motion.div
              key={farmer.id}
              className="flex-none w-72 bg-cream-lowest rounded-2xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-primary/20 p-1">
                  <img
                    className="w-full h-full object-cover rounded-full select-none"
                    src={farmer.avatarUrl}
                    alt={farmer.name}
                  />
                </div>

                <div className="flex items-center gap-1.5 mb-1 justify-center">
                  <h4 className="font-serif text-lg font-bold text-primary">
                    {farmer.name}
                  </h4>
                  {farmer.isVerified && (
                    <Verified className="h-4.5 w-4.5 text-primary fill-primary-fixed" />
                  )}
                </div>

                <p className="text-xs font-semibold text-secondary mb-4">
                  {farmer.farmName}
                </p>

                {/* Badges */}
                <div className="flex gap-2 mb-6">
                  {farmer.badges.map((badge, idx) => {
                    const isOrganic = badge === "ORGANIC";
                    return (
                      <span
                        key={idx}
                        className={`px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider rounded-full ${
                          isOrganic
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary-container text-on-secondary-container"
                        }`}
                      >
                        {badge}
                      </span>
                    );
                  })}
                </div>

                <button
                  onClick={() => onViewProfile(farmer)}
                  className="w-full py-2.5 border border-secondary text-secondary font-semibold text-xs rounded-xl hover:bg-secondary-container hover:text-on-secondary-container transition-all cursor-pointer active:scale-95 duration-150"
                >
                  View Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
