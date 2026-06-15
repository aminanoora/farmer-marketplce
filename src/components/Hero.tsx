import React, { useState, useEffect, useRef } from "react";
import { Search, Leaf, Tractor, Star, Plus, Check, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { products, farmers } from "../data";
import { Product } from "../types";

interface HeroProps {
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
  searchVal: string;
  onAddToCart: (product: Product) => void;
}

export default function Hero({ onSearch, onTagClick, searchVal, onAddToCart }: HeroProps) {
  const [inputValue, setInputValue] = useState(searchVal);
  const [isFocused, setIsFocused] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Keep internal state updated with potential external search changes
  useEffect(() => {
    setInputValue(searchVal);
  }, [searchVal]);

  // Click-away listener to automatically tuck away dropdown results
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(inputValue);
    setIsFocused(false);
  };

  const handleClear = () => {
    setInputValue("");
    onSearch("");
    setIsFocused(false);
  };

  const suggestions = ["Seasonal Mangoes", "Fresh Spinach", "Local Honey"];

  const getFarmerName = (farmerId: string): string => {
    const f = farmers.find((farmer) => farmer.id === farmerId);
    return f ? f.name : "Local Farmer";
  };

  // Get filtered products on the fly for the search dropdown
  const matchingProducts = products.filter((p) => {
    if (!inputValue.trim()) return false;
    const q = inputValue.toLowerCase();
    const nameMatch = p.name.toLowerCase().includes(q);
    const descMatch = p.description.toLowerCase().includes(q);
    const farmerName = getFarmerName(p.farmerId).toLowerCase();
    const farmerMatch = farmerName.includes(q);
    return nameMatch || descMatch || farmerMatch;
  });

  const handleAddToCartClick = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId(null);
    }, 1500);
  };

  return (
    <section className="relative h-[500px] md:h-[550px] flex items-center justify-center overflow-hidden font-sans">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover select-none"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsYnupwXUdPq_LYEt-ORzVLeiLR1X80byd5LW3HGkSLXWa9PFdrsS9W920IWi4YfmGWER_Z3fBRvQVa_1ATydcIA2s5DpRsT59d3sxOct2ZyBv3sSTCSHMouBnPUmdLN711HfvEHWRyTJORc-65IosYY7cxFT4aGvXhpID2w0GUFWgMMjXwMPeH1YwqjTYxXqd-3j01DOgMVWa1A4dG9RQs_WvBlXTrDBtfuZCFbOef1cL4gwVpwnaRnw2aj1g80TQ6m36ZSTKJs2V"
          alt="Organic sun-drenched farm fields"
        />
        <div className="absolute inset-0 bg-primary/30 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 md:px-12 text-center text-cream-lowest">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-[38px] md:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-md text-cream-lowest"
        >
          Find fresh local produce...
        </motion.h2>

        {/* Search Bar Wrapper with Ref for inside checking */}
        <div ref={dropdownRef} className="max-w-2xl mx-auto relative relative-dropdown">
          <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            onSubmit={handleSubmit}
            className="relative"
          >
            <div className="relative flex items-center">
              <input
                className="w-full h-14 md:h-16 pl-6 pr-24 rounded-full bg-cream-lowest text-on-surface border-none shadow-xl focus:ring-4 focus:ring-primary/20 transition-all font-body-md text-body-md outline-none"
                placeholder="Search vegetables, fruits, or farmers..."
                type="text"
                value={inputValue}
                onFocus={() => setIsFocused(true)}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  onSearch(e.target.value);
                  setIsFocused(true);
                }}
              />
              
              <div className="absolute right-3 top-2 bottom-2 flex items-center gap-1.5">
                {/* Clear Input X Button */}
                {inputValue.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="p-1.5 hover:bg-cream-low rounded-full text-neutral-400 hover:text-black transition-colors cursor-pointer"
                    title="Clear Search"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                )}
                
                {/* Submit search button */}
                <button
                  type="submit"
                  className="w-10 h-10 md:w-12 md:h-12 bg-primary text-cream-lowest hover:bg-primary-container rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer shadow-md"
                >
                  <Search className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          </motion.form>

          {/* Real-time search product matching dropdown cards */}
          <AnimatePresence>
            {inputValue.trim().length > 0 && isFocused && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 mt-3 bg-cream-lowest text-on-surface text-left rounded-3xl border border-outline-variant shadow-2xl overflow-hidden z-50 divide-y divide-cream-low"
              >
                <div className="px-5 py-3 bg-cream-low flex justify-between items-center select-none border-b border-outline-variant/30">
                  <span className="text-[10px] font-extrabold uppercase text-primary tracking-widest flex items-center gap-1.5 font-sans">
                    <ShoppingBag className="h-4 w-4" />
                    Matching Harvest Crops ({matchingProducts.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="text-[9px] font-extrabold uppercase tracking-widest text-[#77574d] hover:text-red-700 transition-colors cursor-pointer"
                  >
                    Clear Query
                  </button>
                </div>

                <div className="max-h-[320px] overflow-y-auto custom-scrollbar divide-y divide-cream-low bg-cream-lowest">
                  {matchingProducts.length === 0 ? (
                    <div className="py-10 text-center space-y-1.5 px-4 select-none">
                      <p className="text-xs font-bold text-on-surface">No crops found matching "{inputValue}"</p>
                      <p className="text-[10px] text-neutral-500">Try typing carrots, potatoes, mangoes, or milk!</p>
                    </div>
                  ) : (
                    matchingProducts.map((product) => {
                      const farmerName = getFarmerName(product.farmerId);
                      const isAdded = justAddedId === product.id;
                      return (
                        <div
                          key={product.id}
                          className="p-3.5 flex items-center justify-between gap-4 hover:bg-[#fbf9f4] transition-all"
                        >
                          <div className="flex items-center gap-3.5 flex-1 min-w-0">
                            <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-cream-container border border-outline-variant/30 relative select-none">
                              <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h4 className="text-xs font-bold text-primary truncate">
                                  {product.name}
                                </h4>
                                {product.isOrganic && (
                                  <span className="px-1.5 py-0.5 bg-primary/5 text-primary text-[8px] font-extrabold rounded-md uppercase tracking-wider flex items-center gap-0.5 select-none">
                                    <Leaf className="h-2 w-2 fill-current" /> Org
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-on-surface-variant flex items-center gap-1 mt-0.5 font-medium">
                                <Tractor className="h-3 w-3 shrink-0 text-neutral-400" />
                                <span>{farmerName}</span>
                                <span className="text-neutral-300 select-none">•</span>
                                <span className="flex items-center gap-0.5 text-amber-500 font-bold select-none">
                                  <Star className="h-2.5 w-2.5 fill-current shrink-0" />
                                  {product.rating}
                                </span>
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-xs font-bold text-harvest font-serif">
                              ₹{product.price}/{product.unit}
                            </span>

                            <button
                              type="button"
                              disabled={!product.inStock}
                              onClick={(e) => handleAddToCartClick(product, e)}
                              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-all duration-150 flex items-center gap-1 select-none cursor-pointer active:scale-95 ${
                                !product.inStock
                                  ? "bg-cream-container text-outline border-transparent cursor-not-allowed"
                                  : isAdded
                                  ? "bg-emerald-600 text-[#ffffff] shadow-sm animate-pulse"
                                  : "bg-[#012d1d] hover:bg-[#1b4332] text-white"
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3 w-3" /> Added
                                </>
                              ) : !product.inStock ? (
                                "Sold Out"
                              ) : (
                                <>
                                  <Plus className="h-3 w-3" /> Add
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-3 relative z-10"
        >
          {suggestions.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setInputValue(tag);
                onTagClick(tag);
                setIsFocused(true);
              }}
              className="px-4 py-2 bg-cream-low/90 hover:bg-cream-lowest hover:text-primary backdrop-blur-sm text-primary font-bold text-xs rounded-full shadow-sm cursor-pointer transition-all active:scale-95 duration-150"
            >
              Popular: {tag}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
