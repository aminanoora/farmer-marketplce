import { useState, useEffect } from "react";
import { Product, Farmer, Category } from "../types";
import { products, farmers, categories } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, Search, SlidersHorizontal, Leaf, Tractor, Star, 
  ShoppingCart, Sparkles, X, Check, Eye 
} from "lucide-react";

interface AllProductsPageProps {
  onBackToHome: () => void;
  onAddToCart: (product: Product) => void;
  onViewFarmerProfile: (farmer: Farmer) => void;
  onProductClick?: (productId: string) => void;
  onBuyNow?: (product: Product, quantity?: number) => void;
  selectedCategoryFromPath?: string | null;
  onCategoryChange?: (id: string | null) => void;
  productsList?: Product[];
}

export default function AllProductsPage({
  onBackToHome,
  onAddToCart,
  onViewFarmerProfile,
  onProductClick,
  onBuyNow,
  selectedCategoryFromPath = null,
  onCategoryChange,
  productsList,
}: AllProductsPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(selectedCategoryFromPath);
  const [activeTab, setActiveTab] = useState<"all" | "organic" | "new" | "nearby">("all");
  const [sortBy, setSortBy] = useState<"popularity" | "price-asc" | "price-desc" | "rating">("popularity");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const activeProducts = productsList || products;

  useEffect(() => {
    setSelectedCategoryId(selectedCategoryFromPath);
  }, [selectedCategoryFromPath]);

  const handleSelectCategory = (id: string | null) => {
    setSelectedCategoryId(id);
    if (onCategoryChange) {
      onCategoryChange(id);
    }
  };

  // Helper to map farmer details
  const getFarmer = (farmerId: string): Farmer | undefined => {
    return farmers.find((f) => f.id === farmerId);
  };

  // Reset pagination when any filter changes
  useEffect(() => {
    setVisibleCount(8);
  }, [searchQuery, selectedCategoryId, activeTab, sortBy, onlyInStock]);

  // Filter & Sort Logic
  const filteredProducts = activeProducts.filter((p) => {
    // 1. Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const nameMatch = p.name.toLowerCase().includes(q);
      const descMatch = p.description.toLowerCase().includes(q);
      const farmer = getFarmer(p.farmerId);
      const farmerMatch = farmer ? farmer.name.toLowerCase().includes(q) || farmer.farmName.toLowerCase().includes(q) : false;
      
      if (!nameMatch && !descMatch && !farmerMatch) return false;
    }

    // 2. Category filter
    if (selectedCategoryId && p.category !== selectedCategoryId) {
      return false;
    }

    // 3. Tab tab filter
    if (activeTab === "organic" && !p.isOrganic) return false;
    if (activeTab === "new" && !p.isNew) return false;
    if (activeTab === "nearby" && !p.isNearby) return false;

    // 4. Availability filter
    if (onlyInStock && !p.inStock) return false;

    return true;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "popularity") {
      // Popular is based on high ranking + new
      const scoreA = (a.rating * 10) + (a.isNew ? 5 : 0);
      const scoreB = (b.rating * 10) + (b.isNew ? 5 : 0);
      return scoreB - scoreA;
    }
    if (sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (sortBy === "price-desc") {
      return b.price - a.price;
    }
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    return 0;
  });

  const handleAddToCart = (product: Product) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId(null);
    }, 1500);
  };

  const paginatedProducts = sortedProducts.slice(0, visibleCount);
  const hasMore = sortedProducts.length > visibleCount;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-10 font-sans"
    >
      {/* Breadcrumb Navigation & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 border-b border-outline-variant/35 pb-6">
        <div className="space-y-2">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary transition-colors cursor-pointer group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Marketplace
          </button>
          
          <h2 className="font-serif text-3xl md:text-4.5xl font-black text-primary tracking-tight">
            Comprehensive Harvest Directory
          </h2>
          <p className="text-xs text-on-surface-variant font-medium">
            Explore and subscribe directly to farm fresh produce, grains, and organic specialties.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setSearchQuery("");
              handleSelectCategory(null);
              setActiveTab("all");
              setSortBy("popularity");
              setOnlyInStock(false);
            }}
            className="px-4 py-2.5 bg-cream-container hover:bg-cream-high text-primary font-bold text-xs rounded-xl transition-all cursor-pointer border border-outline-variant/40"
          >
            Reset Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-1 space-y-7 bg-cream-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-xs h-fit sticky top-28">
          <div>
            <h4 className="text-xs uppercase font-extrabold text-primary tracking-widest mb-4">
              Search Catalog
            </h4>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-outline" />
              <input
                type="text"
                placeholder="Heirloom, Ramesh, honey..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-cream-low text-xs font-semibold border-2 border-transparent focus:border-primary focus:bg-white rounded-xl focus:outline-none transition-all placeholder:text-outline/70"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <hr className="border-outline-variant/40" />

          <div>
            <h4 className="text-xs uppercase font-extrabold text-primary tracking-widest mb-4">
              Categories
            </h4>
            <div className="space-y-2">
              <button
                onClick={() => handleSelectCategory(null)}
                className={`w-full text-left px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex justify-between items-center cursor-pointer ${
                  selectedCategoryId === null
                    ? "bg-primary text-cream-lowest shadow-sm"
                    : "text-on-surface-variant hover:bg-cream-low"
                }`}
              >
                <span>All Categories</span>
                <span className="text-[10px] font-mono bg-primary/10 text-primary px-1.5 py-0.5 rounded-full select-none group-hover:bg-primary/20">
                  {products.length}
                </span>
              </button>
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat.id).length;
                const isSelected = selectedCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`w-full text-left px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex justify-between items-center cursor-pointer ${
                      isSelected
                        ? "bg-primary text-cream-lowest shadow-sm"
                        : "text-on-surface-variant hover:bg-cream-low"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${isSelected ? "bg-white/20 text-white" : "bg-cream-high text-on-surface-variant"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-outline-variant/40" />

          <div>
            <h4 className="text-xs uppercase font-extrabold text-primary tracking-widest mb-4">
              Product Settings
            </h4>
            <div className="space-y-4">
              <div className="flex gap-2">
                {[
                  { id: "all" as const, label: "All" },
                  { id: "organic" as const, label: "Organic" },
                  { id: "new" as const, label: "New" },
                  { id: "nearby" as const, label: "Nearby" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex-1 py-1.5 text-center text-[10px] font-extrabold rounded-lg capitalize border cursor-pointer transition-all ${
                      activeTab === item.id
                        ? "bg-primary text-cream-lowest border-primary font-black scale-105"
                        : "bg-transparent text-on-surface-variant border-outline-variant hover:bg-cream-low"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-3 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded border-outline-variant text-primary focus:ring-primary h-4.5 w-4.5 cursor-pointer text-xs"
                />
                <span className="text-xs font-semibold text-on-surface hover:text-primary transition-colors">
                  In Stock Only
                </span>
                <span className="ml-auto text-[10px] bg-cream-high px-1.5 py-0.5 rounded-full font-bold text-outline">
                  {products.filter((p) => p.inStock).length}
                </span>
              </label>
            </div>
          </div>
        </aside>

        {/* Catalog Main Content */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Controls Bar */}
          <div className="bg-cream-lowest border border-outline-variant/30 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs select-none">
            <span className="text-xs text-on-surface-variant font-bold">
              Found <strong className="text-primary font-black">{sortedProducts.length}</strong> available harvest products
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end">
              <div className="flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-outline shrink-0" />
                <span className="text-xs font-semibold text-on-surface-variant">Sort By:</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-cream-low border-2 border-transparent focus:border-outline-variant focus:bg-white rounded-xl text-xs font-semibold text-primary px-3 py-2 cursor-pointer outline-none transition-all placeholder:text-outline/70"
              >
                <option value="popularity">Popular Choice</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated (4.8+)</option>
              </select>

              {/* Mobile Filter Trigger Button */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden p-2.5 bg-cream-container hover:bg-cream-high text-primary rounded-xl flex items-center justify-center border border-outline-variant/45"
                title="Open Filters drawer"
              >
                <SlidersHorizontal className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Product Grid Area */}
          {sortedProducts.length === 0 ? (
            <div className="text-center py-24 bg-cream-lowest rounded-3xl border border-outline-variant/30 p-6 shadow-2xs">
              <Sparkles className="h-10 w-10 text-outline mx-auto stroke-[1.5] animate-bounce mb-3.5" />
              <h3 className="font-serif text-lg font-bold text-primary mb-1">
                No Harvests Match Your Selection
              </h3>
              <p className="text-xs text-on-surface-variant max-w-[340px] mx-auto mb-6">
                Try widening your search terms, selecting "All Categories", or removing "In Stock Only" filters.
              </p>
              <button
                onClick={() => {
                   setSearchQuery("");
                   handleSelectCategory(null);
                   setActiveTab("all");
                   setOnlyInStock(false);
                }}
                className="px-6 py-3 bg-primary text-cream-lowest rounded-xl text-xs font-black hover:bg-primary-container transition-all shadow-sm"
              >
                Clear All Filter Tags
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {paginatedProducts.map((p) => {
                  const farmer = getFarmer(p.farmerId);
                  const isJustAdded = justAddedId === p.id;
                  
                  return (
                    <motion.div
                      layout
                      key={p.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col group bg-cream-lowest border border-outline-variant/30 rounded-2xl overflow-hidden hover:shadow-lg hover:border-outline transition-all duration-300 relative h-full"
                    >
                      {/* Image Frame */}
                      <div 
                        onClick={() => onProductClick?.(p.id)}
                        className="relative aspect-[4/3] overflow-hidden bg-cream-container cursor-pointer"
                      >
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Ribbon Badge */}
                        {p.isOrganic && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-cream-lowest text-[9px] font-bold rounded-full uppercase tracking-widest flex items-center gap-1 select-none shadow-sm">
                            <Leaf className="h-2.5 w-2.5 fill-current" /> Organic
                          </span>
                        )}

                        {/* In Stock Badge */}
                        {p.inStock ? (
                          <span className="absolute top-3 right-3 px-2 py-0.5 bg-cream-lowest/90 backdrop-blur-sm text-primary text-[9px] font-extrabold rounded-md select-none border border-outline-variant/30 shadow-2xs">
                            In Stock
                          </span>
                        ) : (
                          <span className="absolute top-3 right-3 px-2 py-0.5 bg-cream-dim text-on-surface-variant text-[9px] font-extrabold rounded-md select-none">
                            Sold Out
                          </span>
                        )}
                      </div>

                      {/* Info Frame */}
                      <div className="p-5 flex flex-col flex-grow space-y-3.5">
                        <div className="space-y-1">
                          <span className="text-[9px] font-black uppercase text-secondary tracking-widest">
                            {p.category}
                          </span>
                          <div className="flex justify-between items-start gap-2">
                            <h3 
                              onClick={() => onProductClick?.(p.id)}
                              className="font-serif text-sm md:text-md font-bold text-primary group-hover:text-secondary hover:underline transition-colors duration-150 line-clamp-1 cursor-pointer"
                            >
                              {p.name}
                            </h3>
                            <span className="text-secondary font-serif text-sm md:text-md font-bold shrink-0">
                              ₹{p.price}/{p.unit}
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                          {p.description}
                        </p>

                        {/* Farmer Link with micro profile preview button */}
                        {farmer && (
                          <div className="flex items-center justify-between pt-2 border-t border-outline-variant/30 select-none">
                            <button
                              onClick={() => onViewFarmerProfile(farmer)}
                              className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors text-left cursor-pointer duration-150"
                              title="View Farmer Co-op Profile"
                            >
                              <Tractor className="h-3.5 w-3.5 text-outline shrink-0" />
                              <span className="hover:underline">{farmer.name}</span>
                            </button>

                            <div className="flex items-center gap-1 shrink-0">
                              <div className="flex items-center gap-0.5 text-amber-500 fill-amber-500 font-bold text-[11px]">
                                <Star className="h-3 w-3 fill-current" />
                                <span>{p.rating}</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Actions Block: Add to Basket and Buy Now */}
                        <div className="pt-2 flex gap-2 w-full select-none">
                          <button
                            onClick={() => handleAddToCart(p)}
                            disabled={!p.inStock}
                            className={`flex-1 py-3 rounded-xl font-bold text-[11px] uppercase tracking-wider transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer ${
                              !p.inStock
                                ? "bg-cream-container text-outline cursor-not-allowed w-full"
                                : isJustAdded
                                ? "bg-emerald-600 text-cream-lowest shadow-sm"
                                : "bg-primary text-cream-lowest hover:bg-primary-container active:scale-[0.98]"
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5 shrink-0 animate-pulse" /> Added!
                              </>
                            ) : (
                              <>
                                <ShoppingCart className="h-3.5 w-3.5 shrink-0" /> Add
                              </>
                            )}
                          </button>
                          {p.inStock && onBuyNow && (
                            <button
                              onClick={() => onBuyNow(p, 1)}
                              className="px-4 py-3 bg-[#875d40] text-cream-lowest hover:bg-primary text-xs font-bold rounded-xl transition-all cursor-pointer active:scale-[0.97]"
                              title="Buy Now"
                            >
                              Buy Now
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {/* Pagination Load More */}
          {hasMore && (
            <div className="py-8 text-center">
              <button
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-10 py-4 bg-cream-lowest hover:bg-cream-container text-primary font-bold text-xs rounded-xl active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer border-2 border-outline-variant/65 shadow-xs"
              >
                Load Additional Harvests
                <span className="text-sm">▼</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Side drawer-style Mobile Filters Modal */}
      <AnimatePresence>
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden font-sans">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="absolute inset-0 bg-black"
            />
            
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-cream-lowest border-l border-outline-variant p-6 flex flex-col overflow-y-auto"
            >
              <div className="flex justify-between items-center pb-4 border-b border-outline-variant/45 mb-6">
                <h3 className="font-serif text-lg font-bold text-primary">Filter Catalog</h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 px-2.5 bg-cream-low hover:bg-cream-high hover:text-black rounded-lg text-outline"
                >
                  ✕
                </button>
              </div>

              {/* Mobile Inputs content */}
              <div className="space-y-6 flex-1">
                <div>
                  <h4 className="text-[10px] uppercase font-black text-primary tracking-widest mb-2.5">
                    Search Keyword
                  </h4>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-outline" />
                    <input
                      type="text"
                      placeholder="Tomato, sunita..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-cream-low text-xs font-semibold focus:bg-white rounded-xl focus:ring-1 focus:ring-primary outline-none focus:border-transparent transition-all border-outline-variant/30"
                    />
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase font-black text-primary tracking-widest mb-2.5">
                    Filter by Category
                  </h4>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => handleSelectCategory(null)}
                      className={`w-full text-left px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex justify-between items-center cursor-pointer ${
                        selectedCategoryId === null ? "bg-primary text-cream-lowest font-black" : "text-on-surface-variant hover:bg-cream-low"
                      }`}
                    >
                      <span>Show All</span>
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`w-full text-left px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex justify-between items-center cursor-pointer ${
                          selectedCategoryId === cat.id ? "bg-primary text-cream-lowest font-black" : "text-on-surface-variant hover:bg-cream-low"
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase font-black text-primary tracking-widest mb-2.5">
                    Specific Filters
                  </h4>
                  <div className="space-y-3">
                    <div className="flex gap-1">
                      {[
                        { id: "all" as const, label: "All" },
                        { id: "organic" as const, label: "Organic" },
                        { id: "new" as const, label: "New" },
                        { id: "nearby" as const, label: "Nearby" },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setActiveTab(item.id)}
                          className={`flex-1 py-1.5 text-center text-[9px] font-extrabold rounded-lg capitalize border cursor-pointer ${
                            activeTab === item.id ? "bg-primary text-cream-lowest border-primary" : "bg-transparent text-on-surface-variant border-outline-variant hover:bg-cream-low"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={onlyInStock}
                        onChange={(e) => setOnlyInStock(e.target.checked)}
                        className="rounded border-outline-variant text-primary focus:ring-primary h-4.5 w-4.5 text-xs"
                      />
                      <span className="text-xs font-semibold text-on-surface">
                        Only In Stock items
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Bottom Apply trigger */}
              <div className="pt-4 border-t border-outline-variant/45 mt-auto">
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full py-3 bg-primary text-cream-lowest font-black text-xs uppercase tracking-wider rounded-xl text-center active:scale-95 transition-all shadow-md"
                >
                  Apply Filters ({sortedProducts.length})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
