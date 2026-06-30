import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import CartSlider from "./components/CartSlider";
import WishlistSlider from "./components/WishlistSlider";
import AuthModal from "./components/AuthModal";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle } from "lucide-react";
import { CartProvider, useCart } from "./contexts/CartContext";
import { WishlistProvider, useWishlist } from "./contexts/WishlistContext";
import { AuthProvider } from "./contexts/AuthContext";
import { ProductProvider } from "./contexts/ProductContext";
import { FarmerProvider } from "./contexts/FarmerContext";
import { NotificationProvider, useNotification } from "./contexts/NotificationContext";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { AdminRoute } from "./routes/AdminRoute";
import Layout from "./components/Layout/Layout";
import HomePage from "./pages/HomePage";
import AllProductsPage from "./pages/AllProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import UserProfilePage from "./pages/UserProfilePage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import SavedAddressesPage from "./pages/SavedAddressesPage";
import AddAddressPage from "./pages/AddAddressPage";
import PaymentMethodsPage from "./pages/PaymentMethodsPage";
import OrderHistoryPage from "./pages/OrderHistoryPage";
import FarmerProfilePage from "./pages/FarmerProfilePage";
import FarmersListPage from "./pages/FarmersListPage";
import FarmerSettingsPage from "./pages/FarmerSettingsPage";
import MyProductsPage from "./pages/MyProductsPage";
import FarmerOrdersPage from "./pages/FarmerOrdersPage";
import AddCropPage from "./pages/AddCropPage";
import FarmerAnalyticsPage from "./pages/FarmerAnalyticsPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminForgotPasswordPage from "./pages/AdminForgotPasswordPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import NotFoundPage from "./pages/NotFoundPage";
import { Routes, Route, Navigate } from "react-router-dom";

function AppInner() {
  const { notification, setNotification } = useNotification();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSignUpModeInAuth, setIsSignUpModeInAuth] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const handleOpenAuth = (isSignUp: boolean) => {
    setIsSignUpModeInAuth(isSignUp);
    setIsAuthOpen(true);
  };

  const handleCloseAuth = () => {
    setIsAuthOpen(false);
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

      <Navbar
        cartItemsCount={cartCount}
        wishlistItemsCount={wishlistCount}
        onCartToggle={() => setIsCartOpen(true)}
        onWishlistToggle={() => setIsWishlistOpen(!isWishlistOpen)}
        onOpenAuth={handleOpenAuth}
      />

      <main className="flex-grow pb-16 md:pb-6">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="products/all" element={<AllProductsPage />} />
            <Route path="products/:categoryId" element={<AllProductsPage />} />
            <Route path="products/details/:productId" element={<ProductDetailsPage />} />
            <Route path="products/cart" element={<CartPage />} />
            <Route path="products/checkout" element={<CheckoutPage />} />
            <Route path="farmers" element={<FarmersListPage />} />
            <Route path="farmer/:farmerId" element={<FarmerProfilePage />} />
            
            {/* User routes */}
            <Route path="user/profile" element={<ProtectedRoute requiredRole="consumer"><UserProfilePage /></ProtectedRoute>} />
            <Route path="user/profile/change-password" element={<ProtectedRoute requiredRole="consumer"><ChangePasswordPage /></ProtectedRoute>} />
            <Route path="user/saved-address" element={<ProtectedRoute requiredRole="consumer"><SavedAddressesPage /></ProtectedRoute>} />
            <Route path="user/saved-address/add-address" element={<ProtectedRoute requiredRole="consumer"><AddAddressPage /></ProtectedRoute>} />
            <Route path="user/payment-methods" element={<ProtectedRoute requiredRole="consumer"><PaymentMethodsPage /></ProtectedRoute>} />
            <Route path="user/order-history" element={<ProtectedRoute requiredRole="consumer"><OrderHistoryPage /></ProtectedRoute>} />
            
            {/* Farmer routes */}
            <Route path="user/farmer/profile-settings" element={<ProtectedRoute requiredRole="farmer"><FarmerSettingsPage /></ProtectedRoute>} />
            <Route path="user/farmer/orders" element={<ProtectedRoute requiredRole="farmer"><FarmerOrdersPage /></ProtectedRoute>} />
            <Route path="user/farmer/analytics" element={<ProtectedRoute requiredRole="farmer"><FarmerAnalyticsPage /></ProtectedRoute>} />
            <Route path="user/farmer/my-products" element={<ProtectedRoute requiredRole="farmer"><MyProductsPage /></ProtectedRoute>} />
            <Route path="user/farmer/add-crop" element={<ProtectedRoute requiredRole="farmer"><AddCropPage /></ProtectedRoute>} />
            
            {/* Admin routes */}
            <Route path="admin/login" element={<AdminLoginPage />} />
            <Route path="admin/forgot-password" element={<AdminForgotPasswordPage />} />
            <Route path="admin/dashboard" element={<AdminRoute><AdminDashboardPage /></AdminRoute>} />
          </Route>
          
          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={handleCloseAuth}
        initialModeIsSignUp={isSignUpModeInAuth}
        onAuthSuccess={(email, name, role) => {
          const { setUser } = require("./contexts/AuthContext").useAuth();
          setUser({ email, name, role: role || "consumer" });
        }}
      />
      <CartSlider
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
      <WishlistSlider
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <AuthProvider>
            <ProductProvider>
              <FarmerProvider>
                <NotificationProvider>
                  <AppInner />
                </NotificationProvider>
              </FarmerProvider>
            </ProductProvider>
          </AuthProvider>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}