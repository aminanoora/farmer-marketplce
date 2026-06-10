import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedFarmers from "./components/FeaturedFarmers";
import ProductGrid from "./components/ProductGrid";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CartSlider from "./components/CartSlider";
import FarmerProfileModal from "./components/FarmerProfileModal";
import CheckoutModal from "./components/CheckoutModal";
import AuthModal from "./components/AuthModal";
import { Product, Farmer, CartItem } from "./types";
import { products, farmers } from "./data";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle, Truck, TrendingUp, ShieldCheck, HelpCircle, Users, MessageSquare, 
  Leaf, Info, Sparkles, Heart, Star, Sprout, ShoppingBag, MapPin 
} from "lucide-react";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("marketplace");
  const [notification, setNotification] = useState<string | null>(null);

  // Authentication credentials states
  const [userEmail, setUserEmail] = useState<string | null>("aminanoora002@gmail.com");
  const [userName, setUserName] = useState<string | null>("Amina Noora");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSignUpModeInAuth, setIsSignUpModeInAuth] = useState(false);

  const handleOpenAuth = (isSignUp: boolean) => {
    setIsSignUpModeInAuth(isSignUp);
    setIsAuthOpen(true);
  };

  const handleSignOut = () => {
    setUserEmail(null);
    setUserName(null);
    setNotification("Signed out successfully from cooperative platform!");
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAuthSuccess = (email: string, name: string) => {
    setUserEmail(email);
    setUserName(name);
    setNotification(`Successfully connected as ${name || email.split("@")[0]}!`);
    setTimeout(() => setNotification(null), 3000);
    // If the cart has items and they wanted to check out, open the checkout modal
    if (cart.length > 0) {
      setIsCheckoutOpen(true);
    }
  };

  // Community posts data
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "How to store seasonal mangoes for maximum shelf life naturally?",
      author: "Priya Sharma",
      date: "2 hours ago",
      upvotes: 42,
      comments: 11,
      category: "Fruit Care",
    },
    {
      id: 2,
      title: "Sustainable pest deterrents: Our recipe using neem derivatives",
      author: "Ramesh Kumar (Farmer)",
      date: "1 day ago",
      upvotes: 118,
      comments: 29,
      category: "Organic Recipes",
    },
    {
      id: 3,
      title: "Cooperative logistics has halved transport carbon index!",
      author: "Harpreet Singh (Farmer)",
      date: "3 days ago",
      upvotes: 85,
      comments: 14,
      category: "Sustainability",
    },
  ]);

  // Handle addition to cart
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      } else {
        return [...prevCart, { product, quantity: 1 }];
      }
    });

    setNotification(`"${product.name}" added to basket!`);
    setTimeout(() => setNotification(null), 3000);
  };

  // Adjust basket quantity
  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === productId);
      if (existingIndex > -1) {
        const item = prevCart[existingIndex];
        const newQuantity = item.quantity + delta;
        if (newQuantity <= 0) {
          return prevCart.filter((i) => i.product.id !== productId);
        } else {
          const newCart = [...prevCart];
          newCart[existingIndex] = { ...item, quantity: newQuantity };
          return newCart;
        }
      }
      return prevCart;
    });
  };

  // Remove basket item
  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((i) => i.product.id !== productId));
  };

  // Clear cart upon ordering
  const handleOrderSuccess = () => {
    setCart([]);
  };

  // Upvote community post
  const handleUpvote = (postId: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, upvotes: post.upvotes + 1 } : post
      )
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Auto scroll to sections of interest
  const handleFooterLinkClick = (link: string) => {
    if (link === "All Produce" || link === "Monthly Box" || link === "Offers") {
      setActiveSection("marketplace");
      setSelectedCategoryId(null);
      setSearchQuery("");
      window.scrollTo({ top: 500, behavior: "smooth" });
    } else if (link === "The Farmers") {
      setActiveSection("marketplace");
      window.scrollTo({ top: 1200, behavior: "smooth" });
    } else {
      setNotification(`Navigated to: ${link} info session.`);
      setTimeout(() => setNotification(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-cream-base text-on-surface flex flex-col justify-between selection:bg-primary selection:text-cream-lowest">
      {/* Dynamic Floating Toast Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-primary/95 text-cream-lowest text-xs font-bold px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2 border border-emerald-500/25"
          >
            <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Bar Navigation */}
      <Navbar
        cartItemsCount={cartCount}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        activeSection={activeSection}
        setActiveSection={(sec) => {
          setActiveSection(sec);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        userEmail={userEmail || undefined}
        onUserClick={() => {
          setNotification(`Sync status: Signed in as ${userName || userEmail}`);
          setTimeout(() => setNotification(null), 3000);
        }}
        onOpenAuth={handleOpenAuth}
        onSignOut={handleSignOut}
      />

      <main className="flex-grow pb-16 md:pb-6">
        {activeSection === "marketplace" && (
          <>
            {/* Hero search section */}
            <Hero
              onSearch={(query) => setSearchQuery(query)}
              onTagClick={(tag) => setSearchQuery(tag)}
              searchVal={searchQuery}
            />

            {/* Browse Categories */}
            <Categories
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={(id) => setSelectedCategoryId(id)}
            />

            {/* Featured Farmers horizontal slider */}
            <FeaturedFarmers onViewProfile={(farmer) => setSelectedFarmer(farmer)} />

            {/* Harvest grid with inline filter options */}
            <ProductGrid
              onAddToCart={handleAddToCart}
              selectedCategoryId={selectedCategoryId}
              searchQuery={searchQuery}
            />

            {/* Newsletter subscriber and dynamic flat-lay illustration */}
            <Newsletter />
          </>
        )}

        {/* Direct DTC logistics visualization section */}
        {activeSection === "direct" && (
          <div className="max-w-5xl mx-auto px-4 py-12 md:py-16 space-y-12 shrink-0 font-sans">
            <div className="text-center space-y-3.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase bg-emerald-100/80 text-emerald-800 px-4 py-1.5 rounded-full select-none">
                <Truck className="h-4 w-4" /> Direct-to-Consumer
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-primary leading-tight">
                Direct Cold-Chain Logistics
              </h2>
              <p className="text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto">
                By optimizing transport hubs and pooling direct harvest trips, we route fresh crops from the ground to your doorstep in under 18 hours.
              </p>
            </div>

            {/* Logistics pipeline blocks */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
              {[
                {
                  step: "01",
                  title: "Harvest",
                  desc: "Produce selected and cut at sunrise.",
                  icon: Sprout,
                },
                {
                  step: "02",
                  title: "Staging",
                  desc: "Cleaned and sorted directly at local barns.",
                  icon: Info,
                },
                {
                  step: "03",
                  title: "Cold-Route",
                  desc: "Loaded into climate co-op transport trucks.",
                  icon: Truck,
                },
                {
                  step: "04",
                  title: "Hub Sort",
                  desc: "Distributed near centers without storing.",
                  icon: Sparkles,
                },
                {
                  step: "05",
                  title: "Delivery",
                  desc: "Last-mile dispatch right to your kitchen.",
                  icon: ShoppingBag,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-cream-lowest p-6 rounded-2xl border border-outline-variant shadow-sm relative space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-extrabold text-amber-600 font-mono">
                      {item.step}
                    </span>
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-serif font-bold text-primary text-sm">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Logistics key statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              {[
                { label: "Transit Time", val: "18 Hours Max", desc: "Harvest to home" },
                { label: "Carbon Saved", val: "38% Lower", desc: "Shared green freight" },
                { label: "Farmer Share", val: "92% Disbursed", desc: "No middle agents" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-primary text-cream-lowest p-6 rounded-2xl text-center border border-emerald-900/50 shadow-md space-y-1"
                >
                  <span className="text-xs font-bold text-on-primary-container block uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <div className="font-serif text-2xl md:text-3xl font-black text-emerald-100">
                    {stat.val}
                  </div>
                  <span className="text-xs text-emerald-200/80 block">{stat.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cooperative Community dashboard section */}
        {activeSection === "community" && (
          <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 space-y-12 shrink-0 font-sans">
            <div className="text-center space-y-3.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase bg-emerald-100/80 text-emerald-800 px-4 py-1.5 rounded-full select-none">
                <Users className="h-4 w-4" /> Grow Together
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-primary leading-tight">
                Market Cooperative Forum
              </h2>
              <p className="text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto">
                Read, write, and grow with direct agricultural recipes, farming techniques, and sustainable crop optimization strategies.
              </p>
            </div>

            {/* Active post elements */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-cream-lowest p-5 rounded-2xl border border-outline-variant shadow-sm flex items-start justify-between gap-6 hover:border-outline transition-all duration-200"
                >
                  <div className="space-y-2 flex-grow">
                    <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <h4 className="font-serif text-sm md:text-md italic font-semibold text-primary">
                      "{post.title}"
                    </h4>
                    <div className="flex gap-3 text-xs text-outline font-medium">
                      <span>By {post.author}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                  </div>

                  {/* Vote widgets */}
                  <div className="flex flex-col items-center gap-1 shrink-0 bg-cream-low px-3 py-2 rounded-xl border border-outline-variant/40 min-w-[64px]">
                    <button
                      onClick={() => handleUpvote(post.id)}
                      className="text-primary hover:text-emerald-600 transition-colors cursor-pointer"
                      title="Upvote Post"
                    >
                      ▲
                    </button>
                    <span className="text-xs font-bold text-primary">{post.upvotes}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic visual guidelines card */}
            <div className="bg-primary px-6 py-8 rounded-3xl text-cream-lowest flex flex-col md:flex-row items-center gap-8 shadow-xl">
              <div className="space-y-3 flex-1">
                <h4 className="font-serif text-lg md:text-xl font-bold">Want to publish a notice?</h4>
                <p className="text-xs text-emerald-200 leading-relaxed">
                  We allow verified farmers and customers to post questions, crop warnings, or recipes. Please contact your nearest regional cooperative office to obtain verified publishing access.
                </p>
              </div>
              <button
                onClick={() => {
                  setNotification("Publish application form sent to regional cooperative office!");
                  setTimeout(() => setNotification(null), 3000);
                }}
                className="px-6 py-3.5 bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed text-xs font-bold rounded-xl uppercase tracking-wider cursor-pointer active:scale-95 transition-all text-center whitespace-nowrap shrink-0"
              >
                Apply for writer key
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Slide-out Cart Basket Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <CartSlider
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveItem}
            onCheckout={() => {
              setIsCartOpen(false);
              if (!userEmail) {
                setNotification("Please sign in or sign up to check out secure regional direct orders.");
                setTimeout(() => setNotification(null), 3000);
                handleOpenAuth(false);
              } else {
                setIsCheckoutOpen(true);
              }
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating checkout sheet modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            cartItems={cart}
            userEmail={userEmail || ""}
            onOrderSuccess={handleOrderSuccess}
          />
        )}
      </AnimatePresence>

      {/* Farmer detailed card panel modal */}
      <AnimatePresence>
        {selectedFarmer && (
          <FarmerProfileModal
            farmer={selectedFarmer}
            onClose={() => setSelectedFarmer(null)}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      {/* Authentic Sign In / Sign Up Modal */}
      <AnimatePresence>
        {isAuthOpen && (
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            onAuthSuccess={handleAuthSuccess}
          />
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation Bars */}
      <nav className="md:hidden fixed bottom-1.5 left-2 right-2 flex justify-around items-center bg-cream-lowest border border-outline-variant/30 px-3.5 py-2.5 rounded-2xl shadow-xl z-30 select-none">
        {[
          { icon: Sprout, label: "Market", id: "marketplace" },
          { icon: Truck, label: "Direct", id: "direct" },
          { icon: Users, label: "Community", id: "community" },
        ].map((btn) => {
          const isSel = activeSection === btn.id;
          return (
            <button
              key={btn.id}
              onClick={() => {
                setActiveSection(btn.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl cursor-pointer transition-all duration-150 relative ${
                isSel ? "text-primary font-bold bg-primary/5" : "text-on-surface-variant hover:text-primary"
              }`}
            >
              <btn.icon className={`h-4.5 w-4.5 ${isSel ? "stroke-primary" : "stroke-current"}`} />
              <span className="text-[9px] font-bold tracking-tight">{btn.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Primary Desktop Footer */}
      <Footer onLinkClick={handleFooterLinkClick} />
    </div>
  );
}
