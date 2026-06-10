import { motion } from "motion/react";
import { Category } from "../types";
import { categories } from "../data";

interface CategoriesProps {
  selectedCategoryId: string | null;
  onSelectCategory: (id: string | null) => void;
}

export default function Categories({
  selectedCategoryId,
  onSelectCategory,
}: CategoriesProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-12 py-12 font-sans">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary">
            Browse Categories
          </h3>
          <p className="text-xs text-on-surface-variant mt-1">
            Filter fresh produce direct from surrounding fields
          </p>
        </div>
        <button
          onClick={() => onSelectCategory(null)}
          className="text-primary font-bold text-sm hover:underline cursor-pointer transition-colors duration-150"
        >
          {selectedCategoryId ? "Clear Filter" : "See all categories"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => {
          const isSelected = selectedCategoryId === category.id;
          return (
            <motion.div
              key={category.id}
              onClick={() => onSelectCategory(isSelected ? null : category.id)}
              className={`group cursor-pointer rounded-2xl overflow-hidden relative aspect-square bg-cream-container border-2 ${
                isSelected ? "border-primary ring-2 ring-primary/20 scale-[0.98]" : "border-transparent"
              } transition-all duration-300`}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={category.imageUrl}
                alt={category.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                <span className="text-cream-lowest font-serif text-lg md:text-xl font-semibold">
                  {category.name}
                </span>
                {isSelected && (
                  <span className="text-[10px] font-bold text-primary bg-primary-fixed/90 backdrop-blur-sm px-2 py-0.5 rounded-full mt-1 w-max">
                    Active Filter
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
