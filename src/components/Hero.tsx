import React, { useState } from "react";
import { Search } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
  searchVal: string;
}

export default function Hero({ onSearch, onTagClick, searchVal }: HeroProps) {
  const [inputValue, setInputValue] = useState(searchVal);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(inputValue);
  };

  const handleClear = () => {
    setInputValue("");
    onSearch("");
  };

  const suggestions = ["Seasonal Mangoes", "Fresh Spinach", "Local Honey"];

  return (
    <section className="relative h-[480px] md:h-[550px] flex items-center justify-center overflow-hidden font-sans">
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

        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto relative group"
        >
          <div className="relative flex items-center">
            <input
              className="w-full h-14 md:h-16 pl-6 pr-16 rounded-full bg-cream-lowest text-on-surface border-none shadow-xl focus:ring-4 focus:ring-primary/20 transition-all font-body-md text-body-md outline-none"
              placeholder="Search vegetables, fruits, or farmers..."
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                onSearch(e.target.value);
              }}
            />
            <button
              type="submit"
              className="absolute right-2.5 top-2.5 bottom-2.5 w-10 md:w-12 bg-primary text-cream-lowest hover:bg-primary-container rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {suggestions.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setInputValue(tag);
                onTagClick(tag);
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
