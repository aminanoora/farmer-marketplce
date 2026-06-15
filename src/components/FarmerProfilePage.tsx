import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Award, 
  CheckCircle, 
  Leaf, 
  Star, 
  ShoppingCart, 
  MessageSquare, 
  Share2, 
  Heart, 
  Plus,
  Send,
  User,
  ShoppingBag
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Farmer, Product } from "../types";
import { products } from "../data";

interface FarmerProfilePageProps {
  farmerId: string;
  onBackToHome: () => void;
  onNavigateTo: (path: string) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  setNotification: (msg: string | null) => void;
  farmersList: Farmer[];
  productsList?: Product[];
}

export default function FarmerProfilePage({
  farmerId,
  onBackToHome,
  onNavigateTo,
  onAddToCart,
  setNotification,
  farmersList,
  productsList,
}: FarmerProfilePageProps) {
  const farmer = farmersList.find((f) => f.id === farmerId) || farmersList[0];

  const activeProducts = productsList || products;

  // Active filter state for Available Produce
  const [activeFilter, setActiveFilter] = useState<"all" | "instock" | "organic">("all");
  
  // Follower Interaction State
  const [isFollowing, setIsFollowing] = useState(() => {
    try {
      const saved = localStorage.getItem(`farmer_followed_${farmer.id}`);
      return saved === "true";
    } catch {
      return false;
    }
  });

  // Favorite / Wishlist interactions
  const [addedFavorites, setAddedFavorites] = useState<Record<string, boolean>>({});

  // Reviews Persistence State
  const [reviews, setReviews] = useState<{ author: string; text: string; rating: number; date: string }[]>(() => {
    try {
      const saved = localStorage.getItem(`farmer_reviews_${farmer.id}`);
      if (saved) return JSON.parse(saved);
    } catch {}
    
    // Default mock reviews matching user request
    return [
      { author: "Anita S.", text: "The freshest apples I've ever tasted. You can really tell the difference in quality.", rating: 5, date: "2 days ago" },
      { author: "Rohan M.", text: "Fast delivery and perfectly packed. The baby spinach lasted surprisingly long.", rating: 5, date: "1 week ago" }
    ];
  });

  // Write a Review Inputs
  const [newAuthor, setNewAuthor] = useState("");
  const [newText, setNewText] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [showForm, setShowForm] = useState(false);

  // Messaging interactive state
  const [isMessaging, setIsMessaging] = useState(false);
  const [messageText, setMessageText] = useState("");

  // Sync Follower State to Local Storage
  const handleFollowToggle = () => {
    const nextState = !isFollowing;
    setIsFollowing(nextState);
    try {
      localStorage.setItem(`farmer_followed_${farmer.id}`, String(nextState));
    } catch {}
    if (nextState) {
      setNotification(`You are now following ${farmer.name} of ${farmer.farmName}!`);
    } else {
      setNotification(`You unfollowed ${farmer.name}.`);
    }
    setTimeout(() => setNotification(null), 3000);
  };

  // Sync Reviews State
  useEffect(() => {
    try {
      localStorage.setItem(`farmer_reviews_${farmer.id}`, JSON.stringify(reviews));
    } catch {}
  }, [reviews, farmer.id]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newText.trim()) {
      setNotification("Please fill in both name and review content.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    const reviewObj = {
      author: newAuthor.trim(),
      text: newText.trim(),
      rating: newRating,
      date: "Just now"
    };

    setReviews([reviewObj, ...reviews]);
    setNewAuthor("");
    setNewText("");
    setNewRating(5);
    setShowForm(false);
    setNotification("Review submitted successfully! Thank you for the support.");
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    setNotification(`Message sent successfully to ${farmer.name}! They will get back to you soon.`);
    setTimeout(() => setNotification(null), 3500);
    setMessageText("");
    setIsMessaging(false);
  };

  // Filter products by this specific farmer
  const farmerProducts = activeProducts.filter((p) => p.farmerId === farmer.id);

  const filteredProducts = farmerProducts.filter((p) => {
    if (activeFilter === "instock") return p.inStock;
    if (activeFilter === "organic") return p.isOrganic;
    return true;
  });

  // Calculate dynamic overall rating
  const averageRating = (
    (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) || 
    farmer.rating
  ).toFixed(1);

  // Micro-interaction helper for Add to Cart animation
  const [cartAddingStatus, setCartAddingStatus] = useState<Record<string, boolean>>({});
  const handleLocalAddToCart = (product: Product) => {
    onAddToCart(product);
    setCartAddingStatus(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setCartAddingStatus(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-cream-base font-sans pb-16 md:pb-8">
      {/* Back button Row */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 pb-2">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-2 text-primary hover:text-secondary text-xs font-bold uppercase tracking-wider cursor-pointer transition-all hover:translate-x-[-4px]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </button>
      </div>

      {/* Hero Header Section */}
      <section className="relative max-w-7xl mx-auto mt-2">
        {/* Banner */}
        <div className="h-48 md:h-80 w-full overflow-hidden bg-surface-container rounded-3xl relative shadow-md">
          <img 
            className="w-full h-full object-cover select-none" 
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80"
            alt="Gorgeous organic hills of Solan"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Profile Info overlap */}
        <div className="px-4 md:px-12 -mt-12 md:-mt-16 relative z-10">
          <div className="border border-outline-variant/60 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-end justify-between shadow-lg bg-cream-lowest">
            
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-end">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-cream-lowest overflow-hidden shadow-md -mt-16 md:-mt-20 bg-white shrink-0 select-none">
                <img 
                  className="w-full h-full object-cover" 
                  src={farmer.avatarUrl} 
                  alt={farmer.name} 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center md:text-left space-y-2">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                  <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-primary leading-tight">
                    {farmer.farmName}
                  </h1>
                  {farmer.isVerified && (
                    <span className="bg-primary text-cream-lowest px-3 py-1 rounded-full flex items-center gap-1 text-[10px] font-black uppercase tracking-wider shadow-xs select-none">
                      <CheckCircle className="h-3 w-3 stroke-[3]" /> Verified Producer
                    </span>
                  )}
                </div>
                <p className="text-xs md:text-sm text-on-surface-variant font-bold flex items-center justify-center md:justify-start gap-1">
                  <MapPin className="h-4 w-4 text-emerald-700 font-bold shrink-0" />
                  {farmer.location}
                </p>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3 justify-center shrink-0">
              <button 
                onClick={handleFollowToggle}
                className={`px-5 py-2.5 border-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 cursor-pointer ${
                  isFollowing
                    ? "bg-emerald-100 text-emerald-800 border-emerald-300" 
                    : "border-secondary text-secondary hover:bg-secondary-container"
                }`}
              >
                {isFollowing ? "Following" : "Follow Farmer"}
              </button>
              <button 
                onClick={() => setIsMessaging(true)}
                className="px-5 py-2.5 bg-primary text-cream-lowest font-black text-xs uppercase tracking-widest rounded-xl hover:bg-primary-container transition-all active:scale-95 cursor-pointer shadow-xs"
              >
                Message
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Layout Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Bio / Info panel */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* About Card */}
          <div className="bg-cream-lowest border border-outline-variant/50 rounded-2xl p-6 shadow-2xs text-left">
            <h2 className="font-serif text-lg font-bold text-primary mb-3">About the Farm</h2>
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
              {farmer.bio || "Pioneering eco-friendly farming practices with minimal soil intrusion. We leverage traditional drip architectures to feed nutrients directly to the plant stems for premium mineral retention."}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 bg-cream-low/55 rounded-lg text-[10px] font-bold text-secondary-container-on uppercase tracking-wider">#Organic</span>
              <span className="px-2.5 py-1 bg-cream-low/55 rounded-lg text-[10px] font-bold text-secondary-container-on uppercase tracking-wider">#Regenerative</span>
              <span className="px-2.5 py-1 bg-cream-low/55 rounded-lg text-[10px] font-bold text-secondary-container-on uppercase tracking-wider">#VerifiedSource</span>
            </div>
          </div>

          {/* Quick Specifications */}
          <div className="bg-cream-lowest border border-outline-variant/50 rounded-2xl p-6 shadow-2xs space-y-4 text-left">
            <h2 className="font-serif text-lg font-bold text-primary">Farm Integrity</h2>
            <div className="space-y-3 font-sans text-xs font-semibold text-on-surface-variant">
              <div className="flex items-center gap-3">
                <Calendar className="h-4.5 w-4.5 text-primary shrink-0" />
                <span>{farmer.joined || "Joined recently"}</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-4.5 w-4.5 text-primary shrink-0" />
                <span>Speciality: {farmer.speciality || "Mountain Fruits & Greens"}</span>
              </div>
              <div className="flex items-center gap-3">
                <ShoppingCart className="h-4.5 w-4.5 text-primary shrink-0" />
                <span>{farmer.totalSales ? `${farmer.totalSales}+ Orders Fulfilled` : "Verified Agricultural Partner"}</span>
              </div>
            </div>
          </div>

          {/* Local Static map illustration */}
          <div className="bg-cream-lowest border border-outline-variant/50 rounded-2xl p-6 shadow-2xs text-left">
            <h2 className="font-serif text-lg font-bold text-primary mb-3">Location Coordinates</h2>
            <div className="h-44 w-full rounded-xl overflow-hidden bg-surface-container relative">
              <img 
                alt="Static styled map illustration" 
                className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-300" 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=400&q=80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-emerald-900/10 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-2 bg-primary text-cream-lowest rounded-full shadow-lg font-bold">
                <MapPin className="h-5 w-5 animate-bounce" />
              </div>
            </div>
            <p className="text-xs font-bold text-primary mt-3">{farmer.location}</p>
            <p className="text-[10px] text-outline mt-0.5">Continuous direct supply line linked with local cooperatives</p>
          </div>

          {/* Reviews List & Write a Review block */}
          <div className="bg-cream-lowest border border-outline-variant/50 rounded-2xl p-6 shadow-2xs text-left space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-primary">Customer Reviews</h2>
              <div className="flex items-center text-amber-500 font-bold text-sm gap-1">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span>{averageRating}</span>
                <span className="text-outline text-2xs font-medium">({reviews.length})</span>
              </div>
            </div>

            {/* List of reviews */}
            <div className="space-y-3.5 divide-y divide-outline-variant/25">
              {reviews.map((rev, idx) => (
                <div key={idx} className={`pt-3 first:pt-0`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-primary">{rev.author}</span>
                    <span className="text-[10px] text-outline font-medium">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-0.5 mb-1.5">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star 
                        key={sIdx} 
                        className={`h-3 w-3 ${sIdx < rev.rating ? "fill-amber-500 text-amber-500" : "text-outline-variant"}`} 
                      />
                    ))}
                  </div>
                  <p className="text-xs text-on-surface-variant font-medium leading-relaxed italic">
                    "{rev.text}"
                  </p>
                </div>
              ))}
            </div>

            {/* Render form to add review */}
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="w-full py-2 border border-primary text-primary hover:bg-cream-low/25 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all cursor-pointer"
              >
                Write a Review
              </button>
            ) : (
              <form onSubmit={handleAddReview} className="pt-3 border-t border-outline-variant/30 space-y-3">
                <h4 className="font-serif text-xs font-bold text-primary">Reviewing Ramesh Kumar</h4>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full text-xs font-medium h-9 px-3 rounded-lg border border-outline-variant bg-cream-lowest focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Rating Star</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="cursor-pointer transition-transform active:scale-110"
                      >
                        <Star className={`h-5 w-5 ${star <= newRating ? "fill-amber-500 text-amber-500" : "text-outline-variant"}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Your Comment</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe your organic crop experience..."
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    className="w-full text-xs font-medium p-3 rounded-lg border border-outline-variant bg-cream-lowest focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 py-2 text-[10px] font-black uppercase tracking-widest text-[#795950] border border-outline-variant hover:bg-cream-low/20 rounded-lg transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 text-[10px] font-black uppercase tracking-widest text-cream-lowest bg-primary hover:bg-primary-container rounded-lg transition-colors cursor-pointer"
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}

          </div>

        </aside>

        {/* Right Column: Available Produce items */}
        <section className="lg:col-span-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant/30 pb-4">
            <div>
              <h2 className="font-serif text-xl md:text-2xl font-black text-primary">Available Produce</h2>
              <p className="text-xs text-on-surface-variant font-medium mt-1">Directly pulled and packed directly at their greenhouses</p>
            </div>

            {/* Filter buttons */}
            <div className="flex gap-2 items-center">
              {(["all", "instock", "organic"] as const).map((filterId) => {
                const isSelected = activeFilter === filterId;
                const label = filterId === "all" ? "All" : filterId === "instock" ? "In Stock" : "Organic Only";
                return (
                  <button
                    key={filterId}
                    onClick={() => setActiveFilter(filterId)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                      isSelected
                        ? "bg-primary text-cream-lowest shadow-xs"
                        : "bg-white text-on-surface-variant border border-outline-variant/35 hover:bg-cream-high/35"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Products Bento grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredProducts.map((p) => {
                const isAdded = addedFavorites[p.id] || false;
                const isAdding = cartAddingStatus[p.id] || false;

                return (
                  <div
                    key={p.id}
                    className="bg-cream-lowest border border-outline-variant/50 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col group text-left relative"
                  >
                    {/* Image block */}
                    <div className="h-56 relative overflow-hidden bg-cream-low/40">
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        src={p.imageUrl}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                      />
                      {p.isOrganic && (
                        <span className="absolute top-3.5 left-3.5 bg-white/95 text-primary text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-2xs flex items-center gap-1">
                          <Leaf className="h-3 w-3 inline text-emerald-700" /> Organic
                        </span>
                      )}

                      {/* Favorite Button overlay */}
                      <button
                        onClick={() => {
                          const nextState = !isAdded;
                          setAddedFavorites(prev => ({ ...prev, [p.id]: nextState }));
                          setNotification(nextState ? `Added ${p.name} to wishlist.` : `Removed ${p.name} from wishlist.`);
                          setTimeout(() => setNotification(null), 3000);
                        }}
                        className={`absolute top-3.5 right-3.5 p-2 rounded-full backdrop-blur-xs transition-all shadow-2xs cursor-pointer active:scale-90 ${
                          isAdded ? "bg-red-50 text-red-600" : "bg-white/90 text-outline hover:text-primary"
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${isAdded ? "fill-red-600" : ""}`} />
                      </button>
                    </div>

                    {/* Meta/details footer */}
                    <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-serif text-base font-extrabold text-primary leading-tight hover:text-secondary cursor-pointer" onClick={() => onNavigateTo(`/products/details/${p.id}`)}>
                            {p.name}
                          </h3>
                          <span className="font-serif font-black text-primary text-base shrink-0">
                            ₹{p.price}/{p.unit}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant font-medium line-clamp-2">
                          {p.description || "Freshly cultivated with pure organic standards."}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {p.inStock ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#274e3d] bg-[#c1ecd4]/55 px-2.5 py-1 rounded-full uppercase tracking-wider">
                            ● In Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-red-700 bg-red-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                            ● Out of Stock
                          </span>
                        )}

                        <button
                          onClick={() => p.inStock && handleLocalAddToCart(p)}
                          disabled={!p.inStock}
                          className={`p-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center cursor-pointer active:scale-95 ${
                            !p.inStock 
                              ? "bg-cream-low text-outline opacity-40 cursor-not-allowed" 
                              : isAdding
                                ? "bg-emerald-700 text-cream-lowest"
                                : "bg-primary text-cream-lowest hover:bg-primary-container"
                          }`}
                          title={p.inStock ? "Add to Shopping Basket" : "Notify when back in stock"}
                        >
                          {isAdding ? (
                            <CheckCircle className="h-4.5 w-4.5 text-cream-lowest" />
                          ) : (
                            <ShoppingCart className="h-4.5 w-4.5" />
                          )}
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center bg-cream-lowest rounded-2xl border border-outline-variant/35 space-y-3">
              <ShoppingBag className="h-8 w-8 text-outline mx-auto" />
              <h3 className="font-serif text-sm font-bold text-primary">No produce match</h3>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                No crops suit the active status filter. Check other filters to discover local harvests!
              </p>
            </div>
          )}

        </section>

      </div>

      {/* Write message interactive pop-up drawer */}
      <AnimatePresence>
        {isMessaging && (
          <div className="fixed inset-0 z-50 bg-[#012d1d]/45 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-cream-lowest max-w-md w-full border border-outline-variant/65 rounded-2xl p-6 relative shadow-2xl text-left space-y-4"
            >
              <button
                type="button"
                onClick={() => setIsMessaging(false)}
                className="absolute top-4 right-4 p-1 rounded-lg text-outline hover:text-primary transition-colors cursor-pointer"
              >
                ✕
              </button>
              
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">Direct Inquiry</span>
                <h3 className="font-serif text-lg font-bold text-primary pt-1.5">Message {farmer.name}</h3>
                <p className="text-2xs text-on-surface-variant font-medium">Your inquiry passes securely through the Krishi Market regional transport co-op.</p>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-3">
                <textarea
                  rows={4}
                  required
                  placeholder={`Write your questions about pricing, bulk crop orders or transit timelines...`}
                  className="w-full text-xs font-semibold p-3.5 rounded-xl border border-outline-variant bg-cream-lowest focus:ring-1 focus:ring-primary focus:border-[#012d1d] outline-none"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-cream-lowest font-black text-xs uppercase tracking-widest rounded-xl hover:bg-primary-container transition-all flex items-center justify-center gap-2 "
                >
                  <Send className="h-4 w-4" /> Send Message
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
