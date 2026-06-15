import { motion } from "motion/react";
import { Sprout, Apple, Wheat, Droplets, Award } from "lucide-react";

interface CategoriesProps {
  selectedCategoryId: string | null;
  onSelectCategory: (id: string | null) => void;
}

export default function Categories({
  selectedCategoryId,
  onSelectCategory,
}: CategoriesProps) {
  const categoriesList = [
    {
      id: "vegetables",
      name: "Vegetables",
      icon: Sprout,
      bgClass: "bg-[#a5d0b9]",
      textClass: "text-[#012d1d]",
    },
    {
      id: "fruits",
      name: "Fruits",
      icon: Apple,
      bgClass: "bg-[#ffdbd0]",
      textClass: "text-[#77574d]",
    },
    {
      id: "grains",
      name: "Grains",
      icon: Wheat,
      bgClass: "bg-[#ffdcc2]",
      textClass: "text-[#3d1e00]",
    },
    {
      id: "dairy",
      name: "Dairy",
      icon: Droplets,
      bgClass: "bg-[#c1ecd4]",
      textClass: "text-[#012d1d]",
    },
    {
      id: "organic_specials",
      name: "Organic Specials",
      icon: Award,
      bgClass: "bg-[#5d3000]",
      textClass: "text-[#f78a00]",
    },
  ];

  return (
    <section className="py-12 px-4 md:px-12 max-w-7xl mx-auto font-sans">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary">
            Browse by Category
          </h2>
          <p className="text-xs text-on-surface-variant font-medium mt-1">
            Hand-picked selections of daily essentials.
          </p>
        </div>
        {selectedCategoryId !== null && (
          <button
            onClick={() => onSelectCategory(null)}
            className="text-primary font-semibold text-xs flex items-center gap-1 hover:underline cursor-pointer"
          >
            Clear Filter
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 justify-center">
        {categoriesList.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategoryId === category.id;

          return (
            <motion.div
              key={category.id}
              onClick={() => onSelectCategory(isSelected ? null : category.id)}
              className="flex flex-col items-center group cursor-pointer"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <div
                className={`w-full max-w-[140px] aspect-square bg-[#f5f3ee]/80 rounded-full overflow-hidden mb-2 border-2 transition-all p-3 flex items-center justify-center ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/20 bg-white"
                    : "border-transparent group-hover:border-primary"
                }`}
              >
                <div
                  className={`w-full h-full rounded-full flex items-center justify-center p-4 transition-transform duration-300 group-hover:scale-110 shadow-sm ${category.bgClass} ${category.textClass}`}
                >
                  <Icon className="h-9 w-9 stroke-[1.75]" />
                </div>
              </div>
              <span
                className={`text-xs font-bold transition-colors ${
                  isSelected
                    ? "text-primary underline underline-offset-4"
                    : "text-on-surface-variant group-hover:text-primary"
                }`}
              >
                {category.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
