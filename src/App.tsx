import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedFarmers from "./components/FeaturedFarmers";
import ProductGrid from "./components/ProductGrid";
import Impact from "./components/Impact";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CartSlider from "./components/CartSlider";
import FarmerProfileModal from "./components/FarmerProfileModal";
import CheckoutModal from "./components/CheckoutModal";
import AuthModal from "./components/AuthModal";
import { Product, Farmer, CartItem } from "./types";
import { products, farmers } from "./data";
import { motion, AnimatePresence } from "motion/react";
import AllProductsPage from "./components/AllProductsPage";
import ProductDetailsPage from "./components/ProductDetailsPage";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import UserProfilePage from "./components/UserProfilePage";
import ChangePasswordPage from "./components/ChangePasswordPage";
import SavedAddressesPage from "./components/SavedAddressesPage";
import AddAddressPage from "./components/AddAddressPage";
import PaymentMethodsPage from "./components/PaymentMethodsPage";
import OrderHistoryPage from "./components/OrderHistoryPage";
import WishlistSlider from "./components/WishlistSlider";
import FarmerProfilePage from "./components/FarmerProfilePage";
import FarmersListPage from "./components/FarmersListPage";
import FarmerSettingsPage from "./components/FarmerSettingsPage";
import MyProductsPage from "./components/MyProductsPage";
import FarmerOrdersPage from "./components/FarmerOrdersPage";
import AddCropPage from "./components/AddCropPage";
import FarmerAnalyticsPage from "./components/FarmerAnalyticsPage";
import AdminLoginPage from "./components/AdminLoginPage";
import AdminForgotPasswordPage from "./components/AdminForgotPasswordPage";
import AdminDashboardPage from "./components/AdminDashboardPage";
import { 
  CheckCircle, Truck, TrendingUp, ShieldCheck, HelpCircle, Users, MessageSquare, 
  Leaf, Info, Sparkles, Heart, Star, Sprout, ShoppingBag, MapPin, AlertTriangle
} from "lucide-react";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [productsList, setProductsList] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_products_list");
      return saved ? JSON.parse(saved) : products;
    } catch {
      return products;
    }
  });

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProductsList((prev) => {
      const next = prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p));
      try {
        localStorage.setItem("krishi_products_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleAddProduct = (newProduct: Product) => {
    setProductsList((prev) => {
      const next = [newProduct, ...prev];
      try {
        localStorage.setItem("krishi_products_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const [farmersList, setFarmersList] = useState<Farmer[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_farmers_list");
      return saved ? JSON.parse(saved) : farmers;
    } catch {
      return farmers;
    }
  });

  const handleToggleVerifyFarmer = (farmerId: string) => {
    setFarmersList((prev) => {
      const next = prev.map((f) => f.id === farmerId ? { ...f, isVerified: !f.isVerified } : f);
      try {
        localStorage.setItem("krishi_farmers_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleAddFarmer = (newFarmer: Farmer) => {
    setFarmersList((prev) => {
      const next = [...prev, newFarmer];
      try {
        localStorage.setItem("krishi_farmers_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleUpdateFarmer = (updated: Farmer) => {
    setFarmersList((prev) => {
      const next = prev.map((f) => f.id === updated.id ? updated : f);
      try {
        localStorage.setItem("krishi_farmers_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleDeleteFarmer = (farmerId: string) => {
    setFarmersList((prev) => {
      const next = prev.filter((f) => f.id !== farmerId);
      try {
        localStorage.setItem("krishi_farmers_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleToggleBlockFarmer = (farmerId: string) => {
    setFarmersList((prev) => {
      const next = prev.map((f) => f.id === farmerId ? { ...f, isBlocked: !f.isBlocked } : f);
      try {
        localStorage.setItem("krishi_farmers_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleToggleProductStock = (productId: string) => {
    setProductsList((prev) => {
      const next = prev.map((p) => p.id === productId ? { ...p, inStock: !p.inStock } : p);
      try {
        localStorage.setItem("krishi_products_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleDeleteProduct = (productId: string) => {
    setProductsList((prev) => {
      const next = prev.filter((p) => p.id !== productId);
      try {
        localStorage.setItem("krishi_products_list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("krishi_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        setNotification(`Removed "${product.name}" from wishlist.`);
        setTimeout(() => setNotification(null), 3000);
        return prev.filter((item) => item.id !== product.id);
      } else {
        setNotification(`Added "${product.name}" to wishlist!`);
        setTimeout(() => setNotification(null), 3000);
        return [...prev, product];
      }
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist((prev) => {
      const target = prev.find((item) => item.id === productId);
      if (target) {
        setNotification(`Removed "${target.name}" from wishlist.`);
        setTimeout(() => setNotification(null), 3000);
      }
      return prev.filter((item) => item.id !== productId);
    });
  };

  const handleBuyNow = (product: Product, quantity: number = 1) => {
    // 1. Add to basket
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity }];
      }
    });
    // 2. Head to the new functional cart page
    navigateTo("/products/cart");
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("marketplace");
  const [notification, setNotification] = useState<string | null>(null);

  // Client-side routing path state
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    if (
      currentPath.startsWith("/products/") &&
      currentPath !== "/products/all" &&
      currentPath !== "/products/cart" &&
      currentPath !== "/products/checkout" &&
      !currentPath.startsWith("/products/details/")
    ) {
      const catId = currentPath.split("/products/")[1];
      setSelectedCategoryId(catId || null);
    } else {
      setSelectedCategoryId(null);
    }
  }, [currentPath]);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Authentication credentials states
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem("krishi_user_email");
    } catch {
      return null;
    }
  });
  const [userName, setUserName] = useState<string | null>(() => {
    try {
      return localStorage.getItem("krishi_user_name");
    } catch {
      return null;
    }
  });
  const [userRole, setUserRole] = useState<"consumer" | "farmer" | "admin" | null>(() => {
    try {
      const saved = localStorage.getItem("krishi_user_role");
      return (saved === "farmer" || saved === "consumer" || saved === "admin") ? saved : null;
    } catch {
      return null;
    }
  });
  const [userAvatar, setUserAvatar] = useState<string>(() => {
    try {
      const saved = localStorage.getItem("krishi_user_avatar");
      return saved || "https://lh3.googleusercontent.com/aida-public/AB6AXuDB4joQOWKXogLJyQFSS7AZ_jvMtT6G8EXxCAZ37X1JrJUZLXxwHis0gdBIaVpxEYhspn0ixUdBQOsXI71D8ZnQG3MQhfl5TaSFsSOboocjPU93P--NiiAuIL-07GCODasucfj_T4_EirEmQFq1uvSczzFFvwkEbkX1LW7JnaK7gMww-xiIHy6QEY-Q7OZy7smYU5glwPeNnnwDJX9plMTcrD4Iv33bC1GLvlB3UZ6HF6CBF5FSXBr7f1Cw61_pQMRhntGcOzVfoQKS";
    } catch {
      return "https://lh3.googleusercontent.com/aida-public/AB6AXuDB4joQOWKXogLJyQFSS7AZ_jvMtT6G8EXxCAZ37X1JrJUZLXxwHis0gdBIaVpxEYhspn0ixUdBQOsXI71D8ZnQG3MQhfl5TaSFsSOboocjPU93P--NiiAuIL-07GCODasucfj_T4_EirEmQFq1uvSczzFFvwkEbkX1LW7JnaK7gMww-xiIHy6QEY-Q7OZy7smYU5glwPeNnnwDJX9plMTcrD4Iv33bC1GLvlB3UZ6HF6CBF5FSXBr7f1Cw61_pQMRhntGcOzVfoQKS";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("krishi_user_avatar", userAvatar);
    } catch (e) {
      console.warn("Storage write error for avatar:", e);
    }
  }, [userAvatar]);

  useEffect(() => {
    try {
      if (userEmail) {
        localStorage.setItem("krishi_user_email", userEmail);
      } else {
        localStorage.removeItem("krishi_user_email");
      }
    } catch {}
  }, [userEmail]);

  useEffect(() => {
    try {
      if (userName) {
        localStorage.setItem("krishi_user_name", userName);
      } else {
        localStorage.removeItem("krishi_user_name");
      }
    } catch {}
  }, [userName]);

  useEffect(() => {
    try {
      if (userRole) {
        localStorage.setItem("krishi_user_role", userRole);
      } else {
        localStorage.removeItem("krishi_user_role");
      }
    } catch {}
  }, [userRole]);

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSignUpModeInAuth, setIsSignUpModeInAuth] = useState(false);

  const handleOpenAuth = (isSignUp: boolean) => {
    setIsSignUpModeInAuth(isSignUp);
    setIsAuthOpen(true);
  };

  const handleSignOut = () => {
    setUserEmail(null);
    setUserName(null);
    setUserRole(null);
    setNotification("Signed out successfully from cooperative platform!");
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAuthSuccess = (email: string, name: string, role?: "consumer" | "farmer" | "admin") => {
    setUserEmail(email);
    setUserName(name);
    if (role) {
      setUserRole(role);
    } else {
      const isFarmer = email.toLowerCase().includes("farmer") || email.toLowerCase().includes("greenacres");
      setUserRole(isFarmer ? "farmer" : "consumer");
    }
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
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity }];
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
  const isAdminRoute = currentPath === "/admin" || currentPath.startsWith("/admin/");

  // Auto scroll to sections of interest
  const handleFooterLinkClick = (link: string) => {
    if (link === "All Produce") {
      navigateTo("/products/all");
    } else if (link === "Monthly Box" || link === "Offers") {
      if (window.location.pathname !== "/") {
        navigateTo("/");
      }
      setActiveSection("marketplace");
      setSelectedCategoryId(null);
      setSearchQuery("");
      window.scrollTo({ top: 500, behavior: "smooth" });
    } else if (link === "The Farmers") {
      navigateTo("/farmers");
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
      {!isAdminRoute && (
        <Navbar
          cartItemsCount={cartCount}
          onCartToggle={() => navigateTo("/products/cart")}
          wishlistItemsCount={wishlist.length}
          onWishlistToggle={() => setIsWishlistOpen(!isWishlistOpen)}
          activeSection={
            (currentPath.startsWith("/products/") && 
              currentPath !== "/products/cart" && 
              currentPath !== "/products/checkout" && 
              !currentPath.startsWith("/products/details/")) || 
            currentPath === "/products/all" 
              ? "marketplace" 
              : activeSection
          }
          setActiveSection={(sec) => {
            setActiveSection(sec);
            if (currentPath !== "/") {
              navigateTo("/");
            }
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          userEmail={userEmail || undefined}
          userAvatar={userAvatar}
          userRole={userRole || undefined}
          onUserClick={() => {
            if (userRole === "farmer") {
              navigateTo("/user/farmer/profile-settings");
            } else if (userRole === "admin") {
              navigateTo("/admin/dashboard");
            } else {
              navigateTo("/user/profile");
            }
          }}
          onOpenAuth={handleOpenAuth}
          onSignOut={handleSignOut}
        />
      )}

      <main className="flex-grow pb-16 md:pb-6">
        {currentPath === "/admin/login" || currentPath === "/admin" ? (
          <AdminLoginPage 
            onNavigateTo={navigateTo}
            onLoginSuccess={handleAuthSuccess}
            setNotification={setNotification}
          />
        ) : currentPath === "/admin/forgot-password" ? (
          <AdminForgotPasswordPage 
            onNavigateTo={navigateTo}
            setNotification={setNotification}
          />
        ) : currentPath === "/admin/dashboard" ? (
          userRole === "admin" && userEmail === "admin@gmail.com" ? (
            <AdminDashboardPage 
              userEmail={userEmail}
              userName={userName || undefined}
              farmersList={farmersList}
              productsList={productsList}
              onNavigateTo={navigateTo}
              onSignOut={handleSignOut}
              onToggleVerifyFarmer={handleToggleVerifyFarmer}
              onUpdateFarmer={handleUpdateFarmer}
              onDeleteFarmer={handleDeleteFarmer}
              onToggleBlockFarmer={handleToggleBlockFarmer}
              onToggleProductStock={handleToggleProductStock}
              onDeleteProduct={handleDeleteProduct}
              onUpdateProduct={handleUpdateProduct}
              setNotification={setNotification}
              onAddFarmer={handleAddFarmer}
            />
          ) : (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-6 text-center max-w-lg mx-auto font-sans bg-[#fbf9f4]">
              <span className="p-4 rounded-full bg-red-50 text-red-700">
                <AlertTriangle className="h-10 w-10 animate-pulse" />
              </span>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">Access Restricted</h2>
                <p className="text-sm text-[#717973] font-medium leading-relaxed">
                  You must be logged in as an authorized System **Administrator** to access this dashboard.
                </p>
              </div>
              <div className="flex gap-3 justify-center w-full">
                <button
                  onClick={() => navigateTo("/")}
                  className="px-5 py-2.5 bg-cream-low hover:bg-cream-high border border-[#c1c8c2] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => navigateTo("/admin/login")}
                  className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Admin Login
                </button>
              </div>
            </div>
          )
        ) : currentPath === "/user/farmer/orders" || currentPath === "/farmer/orders" ? (
          userRole === "farmer" && userEmail ? (
            <FarmerOrdersPage
              userEmail={userEmail}
              userName={userName || undefined}
              userAvatar={userAvatar}
              onNavigateTo={navigateTo}
              onSignOut={handleSignOut}
              setNotification={setNotification}
            />
          ) : (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-6 text-center max-w-lg mx-auto font-sans bg-[#fbf9f4]">
              <span className="p-4 rounded-full bg-amber-50 text-amber-700">
                <AlertTriangle className="h-10 w-10 animate-pulse" />
              </span>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">Access Restricted</h2>
                <p className="text-sm text-[#717973] font-medium leading-relaxed">
                  You must be logged in as a cooperative **Farmer** to manage orders.
                </p>
              </div>
              <div className="flex gap-3 justify-center w-full">
                <button
                  onClick={() => navigateTo("/")}
                  className="px-5 py-2.5 bg-cream-low hover:bg-[#eae8e3] border border-[#c1c8c2] text-[#012d1d] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => handleOpenAuth(false)}
                  className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Sign In / Register
                </button>
              </div>
            </div>
          )
        ) : currentPath === "/user/farmer/analytics" || currentPath === "/farmer/analytics" ? (
          userRole === "farmer" && userEmail ? (
            <FarmerAnalyticsPage
              userEmail={userEmail}
              userName={userName || undefined}
              userAvatar={userAvatar}
              productsList={productsList}
              onNavigateTo={navigateTo}
              onSignOut={handleSignOut}
              setNotification={setNotification}
            />
          ) : (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-6 text-center max-w-lg mx-auto font-sans bg-[#fbf9f4]">
              <span className="p-4 rounded-full bg-amber-50 text-amber-700">
                <AlertTriangle className="h-10 w-10 animate-pulse" />
              </span>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">Access Restricted</h2>
                <p className="text-sm text-[#717973] font-medium leading-relaxed">
                  You must be logged in as a cooperative **Farmer** to views analytics.
                </p>
              </div>
              <div className="flex gap-3 justify-center w-full">
                <button
                  onClick={() => navigateTo("/")}
                  className="px-5 py-2.5 bg-cream-low hover:bg-[#eae8e3] border border-[#c1c8c2] text-[#012d1d] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => handleOpenAuth(false)}
                  className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Sign In / Register
                </button>
              </div>
            </div>
          )
        ) : currentPath === "/user/farmer/my-products" || currentPath === "/farmer/my-products" ? (
          userRole === "farmer" && userEmail ? (
            <MyProductsPage
              userEmail={userEmail}
              userName={userName || undefined}
              userAvatar={userAvatar}
              productsList={productsList}
              onUpdateProduct={handleUpdateProduct}
              onNavigateTo={navigateTo}
              onSignOut={handleSignOut}
              setNotification={setNotification}
            />
          ) : (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-6 text-center max-w-lg mx-auto font-sans bg-[#fbf9f4]">
              <span className="p-4 rounded-full bg-amber-50 text-amber-700">
                <AlertTriangle className="h-10 w-10 animate-pulse" />
              </span>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">Access Restricted</h2>
                <p className="text-sm text-[#717973] font-medium leading-relaxed">
                  You must be logged in as a cooperative **Farmer** to manage crops.
                </p>
              </div>
              <div className="flex gap-3 justify-center w-full">
                <button
                  onClick={() => navigateTo("/")}
                  className="px-5 py-2.5 bg-cream-low hover:bg-[#eae8e3] border border-[#c1c8c2] text-[#012d1d] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => handleOpenAuth(false)}
                  className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Sign In / Register
                </button>
              </div>
            </div>
          )
        ) : currentPath === "/user/farmer/add-crop" || currentPath === "/farmer/add-crop" ? (
          userRole === "farmer" && userEmail ? (
            <AddCropPage
              userEmail={userEmail}
              userName={userName || undefined}
              userAvatar={userAvatar}
              onAddProduct={handleAddProduct}
              onNavigateTo={navigateTo}
              onSignOut={handleSignOut}
              setNotification={setNotification}
            />
          ) : (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-6 text-center max-w-lg mx-auto font-sans bg-[#fbf9f4]">
              <span className="p-4 rounded-full bg-amber-50 text-amber-700">
                <AlertTriangle className="h-10 w-10 animate-pulse" />
              </span>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">Access Restricted</h2>
                <p className="text-sm text-[#717973] font-medium leading-relaxed">
                  You must be logged in as a cooperative **Farmer** to list crops.
                </p>
              </div>
              <div className="flex gap-3 justify-center w-full">
                <button
                  onClick={() => navigateTo("/")}
                  className="px-5 py-2.5 bg-cream-low hover:bg-[#eae8e3] border border-[#c1c8c2] text-[#012d1d] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => handleOpenAuth(false)}
                  className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Sign In / Register
                </button>
              </div>
            </div>
          )
        ) : currentPath === "/farmers" ? (
          <FarmersListPage
            onBackToHome={() => navigateTo("/")}
            onNavigateTo={navigateTo}
            farmersList={farmersList}
          />
        ) : (currentPath === "/user/farmer/profile-settings" || currentPath === "/farmer/profile-settings" || currentPath === "/farmer/prdofile-settings") ? (
          userRole === "farmer" && userEmail ? (
            <FarmerSettingsPage
              userEmail={userEmail}
              userName={userName || undefined}
              userAvatar={userAvatar}
              onUpdateProfile={(name, email) => {
                setUserName(name);
                setUserEmail(email);
              }}
              onUpdateAvatar={(avatar) => {
                setUserAvatar(avatar);
              }}
              onNavigateTo={navigateTo}
              onSignOut={() => {
                handleSignOut();
                navigateTo("/");
              }}
              setNotification={setNotification}
            />
          ) : (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-6 text-center max-w-lg mx-auto">
              <span className="p-4 rounded-full bg-amber-50 text-amber-700">
                <AlertTriangle className="h-10 w-10 animate-pulse" />
              </span>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl md:text-3xl font-black text-primary">Access Restricted</h2>
                <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                  You must be logged in as a cooperative **Farmer** to access and manage these settings.
                </p>
              </div>

              {/* Quick bypass demo option */}
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl w-full text-center space-y-3">
                <p className="text-2xs font-extrabold uppercase tracking-widest text-[#274e3d]">
                  Development & Review Mode
                </p>
                <p className="text-xs text-on-surface-variant font-medium">
                  Click below to instantly authenticate with a pre-configured cooperative Farmer profile:
                </p>
                <button
                  onClick={() => {
                    setUserEmail("rajesh.farmer@krishimarket.in");
                    setUserName("Rajesh Kumar");
                    setUserRole("farmer");
                    setNotification("Logged in as Rajesh Kumar (Farmer)!");
                    setTimeout(() => setNotification(null), 3000);
                  }}
                  className="w-full py-3 bg-[#1b4332] hover:bg-primary-container text-white text-xs font-black uppercase tracking-widest rounded-xl cursor-pointer active:scale-95 transition-all shadow-md select-none"
                >
                  Quick Demo Login: Rajesh Kumar
                </button>
              </div>

              <div className="flex gap-3 justify-center w-full">
                <button
                  onClick={() => navigateTo("/")}
                  className="px-5 py-2.5 bg-cream-low hover:bg-cream-high border border-outline-variant/60 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => handleOpenAuth(false)}
                  className="px-5 py-2.5 bg-primary hover:bg-primary-container text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
                >
                  Sign In / Register
                </button>
              </div>
            </div>
          )
        ) : currentPath.startsWith("/farmer/") ? (
          <FarmerProfilePage
            farmerId={currentPath.split("/farmer/")[1]}
            onBackToHome={() => navigateTo("/")}
            onNavigateTo={navigateTo}
            onAddToCart={handleAddToCart}
            setNotification={setNotification}
            farmersList={farmersList}
            productsList={productsList}
          />
        ) : currentPath.startsWith("/products/details/") ? (
          <ProductDetailsPage
            productId={currentPath.split("/products/details/")[1]}
            onBackToHome={() => navigateTo("/")}
            onBackToAllProducts={(categoryId) => {
              if (categoryId) {
                navigateTo(`/products/${categoryId}`);
              } else {
                navigateTo("/products/all");
              }
            }}
            onAddToCart={handleAddToCart}
            onViewFarmerProfile={(farmer) => navigateTo(`/farmer/${farmer.id}`)}
            onNavigateToProduct={(pId) => navigateTo(`/products/details/${pId}`)}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onBuyNow={handleBuyNow}
            productsList={productsList}
          />
        ) : (currentPath === "/products/all" || (currentPath.startsWith("/products/") && currentPath !== "/products/cart" && currentPath !== "/products/checkout" && !currentPath.startsWith("/products/details/"))) ? (
          <AllProductsPage
            onBackToHome={() => navigateTo("/")}
            onAddToCart={handleAddToCart}
            onViewFarmerProfile={(farmer) => navigateTo(`/farmer/${farmer.id}`)}
            onProductClick={(pId) => navigateTo(`/products/details/${pId}`)}
            onBuyNow={handleBuyNow}
            selectedCategoryFromPath={
              currentPath.startsWith("/products/") && currentPath !== "/products/all"
                ? currentPath.split("/products/")[1]
                : null
            }
            onCategoryChange={(catId) => {
              if (catId) {
                navigateTo(`/products/${catId}`);
              } else {
                navigateTo("/products/all");
              }
            }}
            productsList={productsList}
          />
        ) : currentPath === "/products/cart" ? (
          <CartPage
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={() => {
              navigateTo("/products/checkout");
            }}
            onNavigateToProduct={(pId) => {
              if (pId === "/products/all") {
                navigateTo("/products/all");
              } else {
                navigateTo(`/products/details/${pId}`);
              }
            }}
            onAddToCart={handleAddToCart}
            productsList={productsList}
          />
        ) : currentPath === "/products/checkout" ? (
          <CheckoutPage
            cart={cart}
            userEmail={userEmail || undefined}
            userName={userName || undefined}
            onOrderSuccess={handleOrderSuccess}
            onNavigateTo={navigateTo}
          />
        ) : currentPath === "/user/profile" ? (
          <UserProfilePage
            userEmail={userEmail || undefined}
            userName={userName || undefined}
            userAvatar={userAvatar}
            onUpdateProfile={(name, email) => {
              setUserName(name);
              setUserEmail(email);
            }}
            onUpdateAvatar={(avatar) => {
              setUserAvatar(avatar);
            }}
            onNavigateTo={navigateTo}
            onSignOut={() => {
              handleSignOut();
              navigateTo("/");
            }}
            setNotification={setNotification}
          />
        ) : currentPath === "/user/profile/change-password" ? (
          <ChangePasswordPage
            userEmail={userEmail || undefined}
            userName={userName || undefined}
            userAvatar={userAvatar}
            onNavigateTo={navigateTo}
            onSignOut={() => {
              handleSignOut();
              navigateTo("/");
            }}
            setNotification={setNotification}
          />
        ) : currentPath === "/user/saved-address" ? (
          <SavedAddressesPage
            userEmail={userEmail || undefined}
            userName={userName || undefined}
            userAvatar={userAvatar}
            onNavigateTo={navigateTo}
            onSignOut={() => {
              handleSignOut();
              navigateTo("/");
            }}
            setNotification={setNotification}
          />
        ) : currentPath === "/user/saved-address/add-address" ? (
          <AddAddressPage
            userEmail={userEmail || undefined}
            userName={userName || undefined}
            userAvatar={userAvatar}
            onNavigateTo={navigateTo}
            onSignOut={() => {
              handleSignOut();
              navigateTo("/");
            }}
            setNotification={setNotification}
          />
        ) : currentPath === "/user/payment-methods" ? (
          <PaymentMethodsPage
            userEmail={userEmail || undefined}
            userName={userName || undefined}
            userAvatar={userAvatar}
            onNavigateTo={navigateTo}
            onSignOut={() => {
              handleSignOut();
              navigateTo("/");
            }}
            setNotification={setNotification}
          />
        ) : currentPath === "/user/order-history" ? (
          <OrderHistoryPage
            userEmail={userEmail || undefined}
            userName={userName || undefined}
            userAvatar={userAvatar}
            onNavigateTo={navigateTo}
            onSignOut={() => {
              handleSignOut();
              navigateTo("/");
            }}
            setNotification={setNotification}
            onAddToCart={(prodName, price) => {
              const exactProduct = products.find(p => p.name.toLowerCase() === prodName.toLowerCase()) || {
                id: "reorder-" + Math.floor(100 + Math.random() * 900),
                name: prodName,
                price: price,
                unit: "unit",
                farmerId: "f-roots",
                imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
                category: "vegetables",
                rating: 4.8,
                reviewsCount: 12,
                inStock: true,
                isOrganic: true,
                description: prodName,
                tags: []
              };
              handleAddToCart(exactProduct);
            }}
          />
        ) : (
          <>
            {activeSection === "marketplace" && (
              <>
                {/* Hero search section */}
                <Hero
                  onSearch={(query) => setSearchQuery(query)}
                  onTagClick={(tag) => setSearchQuery(tag)}
                  searchVal={searchQuery}
                  onAddToCart={handleAddToCart}
                />

                {/* Browse Categories */}
                <Categories
                  selectedCategoryId={selectedCategoryId}
                  onSelectCategory={(id) => {
                    if (id) {
                      navigateTo(`/products/${id}`);
                    } else {
                      navigateTo("/products/all");
                    }
                  }}
                />

                {/* Featured Farmers horizontal slider */}
                <FeaturedFarmers 
                  onViewProfile={(farmer) => navigateTo(`/farmer/${farmer.id}`)} 
                  onViewAllFarmers={() => navigateTo("/farmers")}
                />

                {/* Harvest grid with inline filter options */}
                <ProductGrid
                  onAddToCart={handleAddToCart}
                  selectedCategoryId={selectedCategoryId}
                  searchQuery={searchQuery}
                  onLoadMore={() => navigateTo("/products/all")}
                  onProductClick={(pId) => navigateTo(`/products/details/${pId}`)}
                  onBuyNow={handleBuyNow}
                  productsList={productsList}
                />

                {/* Why Krishi Market Matters visual impact block */}
                <Impact />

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
      </>
    )}
  </main>

      {/* Slide-out Wishlist Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <WishlistSlider
            isOpen={isWishlistOpen}
            onClose={() => setIsWishlistOpen(false)}
            wishlistItems={wishlist}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onAddToCart={(product, quantity) => {
              handleAddToCart(product, quantity || 1);
            }}
            onProductClick={(pId) => navigateTo(`/products/details/${pId}`)}
          />
        )}
      </AnimatePresence>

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
            initialModeIsSignUp={isSignUpModeInAuth}
          />
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation Bars */}
      {!isAdminRoute && (
        <nav className="md:hidden fixed bottom-1.5 left-2 right-2 flex justify-around items-center bg-cream-lowest border border-outline-variant/30 px-3.5 py-2.5 rounded-2xl shadow-xl z-30 select-none">
          {[
            { icon: Sprout, label: "Market", id: "marketplace" },
            { icon: Truck, label: "Direct", id: "direct" },
            { icon: Users, label: "Community", id: "community" },
          ].map((btn) => {
            const isSel =
              (((currentPath === "/products/all" ||
                (currentPath.startsWith("/products/") &&
                  currentPath !== "/products/cart" &&
                  currentPath !== "/products/checkout" &&
                  !currentPath.startsWith("/products/details/"))) &&
                btn.id === "marketplace") ||
              (currentPath === "/" && activeSection === btn.id));
            return (
              <button
                key={btn.id}
                onClick={() => {
                  setActiveSection(btn.id);
                  if (window.location.pathname !== "/") {
                    navigateTo("/");
                  }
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
      )}

      {/* Primary Desktop Footer */}
      {!isAdminRoute && <Footer onLinkClick={handleFooterLinkClick} />}
    </div>
  );
}
