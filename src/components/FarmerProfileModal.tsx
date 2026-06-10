import { X, Star, MapPin, Calendar, Award, CheckCircle, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { Farmer, Product } from "../types";
import { products } from "../data";

interface FarmerProfileModalProps {
  farmer: Farmer | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function FarmerProfileModal({
  farmer,
  onClose,
  onAddToCart,
}: FarmerProfileModalProps) {
  if (!farmer) return null;

  // Filter products by this specific farmer
  const farmerProducts = products.filter((p) => p.farmerId === farmer.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto font-sans">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs cursor-pointer" />

      {/* Content wrapper */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-2xl bg-cream-lowest rounded-3xl overflow-hidden shadow-2xl z-10"
      >
        {/* Banner with a close button */}
        <div className="h-36 bg-gradient-to-r from-primary to-primary-container relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/30 hover:bg-black/50 text-cream-lowest transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Farmer Information */}
        <div className="px-6 pb-6 relative">
          {/* Avatar floating up */}
          <div className="absolute -top-16 left-6 w-28 h-28 rounded-full border-4 border-cream-lowest overflow-hidden shadow-lg bg-cream-container select-none">
            <img className="w-full h-full object-cover" src={farmer.avatarUrl} alt={farmer.name} />
          </div>

          <div className="pt-14 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-2xl font-bold text-primary">{farmer.name}</h3>
                  <span className="flex items-center gap-1 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full select-none uppercase">
                    <CheckCircle className="h-3 w-3 inline text-emerald-600 font-bold" /> Verified Source
                  </span>
                </div>
                <p className="text-secondary font-bold text-sm">{farmer.farmName}</p>
              </div>

              {/* Metrics */}
              <div className="flex items-center gap-4 bg-cream-low p-2 rounded-xl border border-outline-variant/40">
                <div className="text-center px-1">
                  <div className="flex items-center gap-0.5 text-amber-500 fill-amber-500 font-bold text-sm">
                    <Star className="h-4 w-4 fill-current shrink-0" />
                    <span>{farmer.rating}</span>
                  </div>
                  <span className="text-[9px] text-outline uppercase font-extrabold tracking-wider">Rating</span>
                </div>
                <div className="h-6 w-px bg-outline-variant" />
                <div className="text-center px-1">
                  <span className="block font-bold text-sm text-primary">{farmer.totalSales}+</span>
                  <span className="text-[9px] text-outline uppercase font-extrabold tracking-wider">Disbursals</span>
                </div>
              </div>
            </div>

            {/* Tags/Badges */}
            <div className="flex flex-wrap gap-2 pt-1 border-t border-outline-variant/40">
              <span className="flex items-center gap-1.5 text-xs text-on-surface-variant font-semibold bg-cream-low px-3 py-1.5 rounded-full border border-outline-variant/30">
                <MapPin className="h-3.5 w-3.5 text-outline" /> {farmer.location}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-on-surface-variant font-semibold bg-cream-low px-3 py-1.5 rounded-full border border-outline-variant/30">
                <Calendar className="h-3.5 w-3.5 text-outline" /> {farmer.joined}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-on-surface-variant font-semibold bg-cream-low px-3 py-1.5 rounded-full border border-outline-variant/30">
                <Award className="h-3.5 w-3.5 text-outline" /> Specializes in {farmer.speciality}
              </span>
            </div>

            {/* Bio info */}
            <div>
              <h4 className="text-xs font-extrabold text-primary uppercase tracking-wider mb-1">
                The Farmer's Story
              </h4>
              <p className="text-on-surface-variant text-sm leading-relaxed text-justify">
                {farmer.bio}
              </p>
            </div>

            {/* List of produce by this farmer */}
            <div className="pt-2">
              <h4 className="text-xs font-extrabold text-primary uppercase tracking-wider mb-3 block">
                Fresh Harvest From This Farm
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-56 overflow-y-auto pr-1.5 custom-scrollbar">
                {farmerProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex gap-3 p-2 bg-cream-low/40 hover:bg-cream-low transition-all rounded-xl border border-outline-variant/50 items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg overflow-hidden shrink-0 bg-cream-container">
                        <img className="h-full w-full object-cover" src={p.imageUrl} alt={p.name} />
                      </div>
                      <div>
                        <h5 className="font-serif text-xs font-bold text-primary">{p.name}</h5>
                        <p className="text-[11px] font-semibold text-harvest">
                          ₹{p.price}/{p.unit}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onAddToCart(p)}
                      disabled={!p.inStock}
                      className="px-3 py-1.5 bg-primary text-cream-lowest font-bold text-[10px] rounded-lg active:scale-95 transition-all cursor-pointer hover:bg-primary-container disabled:bg-cream-container disabled:text-outline"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
