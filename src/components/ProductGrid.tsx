import { Leaf, Tractor, Star, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Product, Farmer } from "../types";
import { products, farmers } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
  selectedCategoryId: string | null;
  searchQuery: string;
  onLoadMore?: () => void;
  onProductClick?: (productId: string) => void;
  onBuyNow?: (product: Product, quantity?: number) => void;
  productsList?: Product[];
}

export default function ProductGrid({
  onAddToCart,
  selectedCategoryId,
  searchQuery,
  onLoadMore,
  onProductClick,
  onBuyNow,
  productsList,
}: ProductGridProps) {
  const [activeTab, setActiveTab] = useState<"all" | "organic" | "new" | "nearby">("all");
  const [visibleCount, setVisibleCount] = useState(4);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const activeProducts = productsList || products;

  // Filter tabs
  const tabs = [
    { label: "All Produce", id: "all" as const },
    { label: "Organic Only", id: "organic" as const },
    { label: "Newly Added", id: "new" as const },
    { label: "Nearby", id: "nearby" as const },
  ];

  // Map farmer details to product
  const getFarmerName = (farmerId: string): string => {
    const f = farmers.find((farmer) => farmer.id === farmerId);
    return f ? f.name : "Local Farmer";
  };

  // Filter products based on search query, category, and selected tab
  const filteredProducts = activeProducts.filter((p) => {
    // 1. Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const nameMatch = p.name.toLowerCase().includes(q);
      const descMatch = p.description.toLowerCase().includes(q);
      const farmerName = getFarmerName(p.farmerId).toLowerCase();
      const farmerMatch = farmerName.includes(q);
      if (!nameMatch && !descMatch && !farmerMatch) return false;
    }

    // 2. Category
    if (selectedCategoryId) {
      if (selectedCategoryId === "organic_specials") {
        if (!p.isOrganic) return false;
      } else if (p.category !== selectedCategoryId) {
        return false;
      }
    }

    // 3. Tab Filter
    if (activeTab === "organic" && !p.isOrganic) return false;
    if (activeTab === "new" && !p.isNew) return false;
    if (activeTab === "nearby" && !p.isNearby) return false;

    return true;
  });

  const handleAddToCart = (product: Product) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId(null);
    }, 1500);
  };

  const hasMore = filteredProducts.length > visibleCount;

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-12 py-16 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary">
            Fresh Harvest Today
          </h3>
          <p className="text-xs text-on-surface-variant mt-1">
            Direct farmer-to-consumer delivery with transparent prices
          </p>
        </div>

        {/* Filters Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setVisibleCount(4); // Reset pagination on filter change
                }}
                className={`px-5 py-2 rounded-full font-semibold text-xs whitespace-nowrap cursor-pointer transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-cream-lowest shadow-sm"
                    : "bg-cream-container text-on-surface-variant hover:bg-cream-high"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-cream-low rounded-2xl border border-outline-variant">
          <p className="text-on-surface-variant font-medium text-md">
            No matching harvest items found.
          </p>
          <p className="text-xs text-outline mt-1 px-4">
            Try adjusting your search criteria, clearing selection filters, or picking a different category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          <AnimatePresence>
            {filteredProducts.slice(0, visibleCount).map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col group bg-cream-lowest border border-outline-variant rounded-2xl overflow-hidden hover:shadow-xl hover:border-outline transition-all duration-300 relative"
              >
                <div 
                  onClick={() => onProductClick?.(product.id)}
                  className="relative aspect-[4/3] overflow-hidden bg-cream-container cursor-pointer"
                >
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={product.imageUrl}
                    alt={product.name}
                  />

                  {/* Organic Ribbon tag */}
                  {product.isOrganic && (
                    <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-cream-lowest text-[10px] font-bold rounded-full uppercase tracking-widest flex items-center gap-1 select-none shadow-sm">
                      <Leaf className="h-2.5 w-2.5 fill-current" /> Organic
                    </span>
                  )}

                  {/* In Stock Badge */}
                  {product.inStock ? (
                    <span className="absolute top-3 right-3 px-2 py-0.5 bg-cream-lowest/90 backdrop-blur-sm text-primary text-[10px] font-bold rounded-md select-none border border-outline-variant/30 shadow-xs">
                      In Stock
                    </span>
                  ) : (
                    <span className="absolute top-3 right-3 px-2 py-0.5 bg-cream-dim text-on-surface-variant text-[10px] font-bold rounded-md select-none">
                      Sold Out
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h5 
                      onClick={() => onProductClick?.(product.id)}
                      className="font-serif text-md md:text-lg font-bold text-primary group-hover:text-secondary hover:underline transition-colors duration-200 line-clamp-1 cursor-pointer"
                    >
                      {product.name}
                    </h5>
                    <span className="text-harvest font-serif text-md md:text-lg font-semibold shrink-0">
                      ₹{product.price}/{product.unit}
                    </span>
                  </div>

                  {/* Farmer Crediting */}
                  <div className="flex items-center gap-1.5 text-on-surface-variant text-xs font-semibold mb-4">
                    <Tractor className="h-3.5 w-3.5 text-outline shrink-0 animate-pulse" />
                    <span>{getFarmerName(product.farmerId)}</span>
                    <span className="mx-1 text-outline/40">•</span>
                    <div className="flex items-center gap-0.5 text-amber-500 fill-amber-500 font-bold">
                      <Star className="h-3 w-3 fill-current shrink-0" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  {/* Actions Block: Add to Cart and Buy Now */}
                  <div className="mt-auto flex gap-2 w-full select-none">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      className={`flex-1 py-3 font-semibold text-xs rounded-xl active:scale-95 transition-all cursor-pointer duration-150 flex items-center justify-center gap-1.5 ${
                        !product.inStock
                          ? "bg-cream-container text-outline cursor-not-allowed w-full"
                          : justAddedId === product.id
                          ? "bg-emerald-600 text-cream-lowest shadow-sm"
                          : "bg-primary text-cream-lowest hover:bg-primary-container"
                      }`}
                    >
                      {justAddedId === product.id ? (
                        <>
                          <ShoppingCart className="h-3.5 w-3.5 animate-bounce shrink-0" /> Added!
                        </>
                      ) : (
                        <>Add to Cart</>
                      )}
                    </button>
                    {product.inStock && onBuyNow && (
                      <button
                        onClick={() => onBuyNow(product, 1)}
                        className="px-4 py-3 bg-[#875d40] text-cream-lowest hover:bg-primary text-xs font-bold rounded-xl transition-all cursor-pointer active:scale-[0.97] whitespace-nowrap"
                        title="Buy Now"
                      >
                        Buy Now
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {hasMore && (
        <div className="mt-16 text-center">
          <button
            onClick={() => {
              if (onLoadMore) {
                onLoadMore();
              } else {
                setVisibleCount((prev) => prev + 4);
              }
            }}
            className="px-10 py-4 bg-cream-container hover:bg-cream-high text-primary font-bold text-xs rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer border border-outline-variant/50"
          >
            Load More Products
            <span className="text-sm">▼</span>
          </button>
        </div>
      )}
    </section>
  );
}
