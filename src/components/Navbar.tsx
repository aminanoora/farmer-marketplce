import { ShoppingBasket, User, Menu, X, Heart } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface NavbarProps {
  cartItemsCount: number;
  onCartToggle: () => void;
  wishlistItemsCount: number;
  onWishlistToggle: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  userEmail?: string;
  userAvatar?: string;
  userRole?: "consumer" | "farmer";
  onUserClick?: () => void;
  onOpenAuth?: (isSignUp: boolean) => void;
  onSignOut?: () => void;
}

export default function Navbar({
  cartItemsCount,
  onCartToggle,
  wishlistItemsCount,
  onWishlistToggle,
  activeSection,
  setActiveSection,
  userEmail,
  userAvatar,
  userRole,
  onUserClick,
  onOpenAuth,
  onSignOut,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Marketplace", id: "marketplace" },
    { name: "Direct", id: "direct" },
    { name: "Community", id: "community" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-outline-variant bg-cream-lowest/95 backdrop-blur-md transition-shadow duration-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 md:px-12 font-sans">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setActiveSection("marketplace");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-left"
          >
            <h1 className="font-serif text-2xl font-black tracking-tight text-primary sm:text-3xl">
              Krishi Market
            </h1>
          </button>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 text-md font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveSection(link.id)}
                className={`relative pb-1 text-label-md transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "text-primary font-bold"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action icons */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Wishlist Button */}
          <button
            onClick={onWishlistToggle}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full text-primary hover:bg-cream-high active:scale-95 transition-all duration-150 cursor-pointer"
            aria-label="Wishlist"
          >
            <Heart className={`h-5 w-5 transition-transform group-hover:scale-105 text-rose-500 ${wishlistItemsCount > 0 ? "fill-current" : ""}`} />
            {wishlistItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-cream-lowest">
                {wishlistItemsCount}
              </span>
            )}
          </button>

          <button
            onClick={onCartToggle}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full text-primary hover:bg-cream-high active:scale-95 transition-all duration-150 cursor-pointer"
            aria-label="Shopping Cart"
          >
            <ShoppingBasket className="h-6 w-6 transition-transform group-hover:scale-105" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-harvest text-[10px] font-bold text-cream-lowest animate-bounce">
                {cartItemsCount}
              </span>
            )}
          </button>

          {userEmail ? (
            <div className="relative group/user flex items-center gap-2">
              <button
                onClick={onUserClick}
                className="flex items-center gap-2 rounded-full p-1.5 text-primary hover:bg-cream-high active:scale-95 transition-all duration-150 cursor-pointer border border-transparent hover:border-outline-variant"
                aria-label="User Account"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary overflow-hidden border border-primary/10">
                  {userAvatar ? (
                    <img src={userAvatar} alt="User Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User className="h-4.5 w-4.5" />
                  )}
                </div>
                <span className="hidden lg:inline text-xs font-semibold max-w-[120px] truncate text-on-surface-variant">
                  {userEmail.split("@")[0]}
                </span>
              </button>

              {/* Elegant floating context menu */}
              <div className="absolute right-0 top-full mt-1.5 w-44 origin-top-right rounded-xl bg-cream-lowest border border-outline-variant p-2 shadow-xl hover:block hidden group-hover/user:block transition-all duration-200 z-50">
                <button
                  onClick={onUserClick}
                  className="w-full text-left px-3 py-2 text-xs font-bold text-on-surface-variant hover:bg-cream-low rounded-lg transition-colors cursor-pointer"
                >
                  {userRole === "farmer" ? "Farmer Settings" : "My Co-op Profile"}
                </button>
                <div className="h-px bg-outline-variant/60 my-1" />
                <button
                  onClick={() => {
                    if (onSignOut) onSignOut();
                  }}
                  className="w-full text-left px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onOpenAuth && onOpenAuth(false)}
                className="px-3 py-2 rounded-xl text-xs font-bold text-primary hover:bg-cream-high active:scale-95 transition-all duration-150 cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={() => onOpenAuth && onOpenAuth(true)}
                className="px-3.5 py-2 bg-primary text-cream-lowest rounded-xl text-xs font-bold hover:bg-primary-container active:scale-95 transition-all duration-150 cursor-pointer shadow-sm hidden sm:block"
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden text-primary focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden border-b border-outline-variant bg-cream-lowest px-4 pt-2 pb-4 shadow-lg space-y-2"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                   setActiveSection(link.id);
                   setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "bg-primary text-cream-lowest"
                    : "text-on-surface-variant hover:bg-cream-low hover:text-primary"
                }`}
              >
                {link.name}
              </button>
            );
          })}

          <div className="h-px bg-outline-variant/60 my-2" />
          
          {userEmail ? (
            <div className="space-y-1.5 px-2">
              <p className="text-xs text-outline font-semibold">Logged in as {userEmail}</p>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onUserClick) onUserClick();
                }}
                className="w-full text-left py-2.5 text-xs font-bold text-primary hover:underline block"
              >
                {userRole === "farmer" ? "Farmer Settings" : "My Co-op Profile"}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onSignOut) onSignOut();
                }}
                className="w-full text-left py-2.5 text-xs font-bold text-red-600 hover:underline block"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-1 px-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAuth) onOpenAuth(false);
                }}
                className="w-full py-2.5 text-center text-xs font-bold border border-outline-variant rounded-xl text-primary hover:bg-cream-low"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAuth) onOpenAuth(true);
                }}
                className="w-full py-2.5 text-center text-xs font-bold bg-primary rounded-xl text-cream-lowest hover:bg-primary-container"
              >
                Sign Up
              </button>
            </div>
          )}
        </motion.div>
      )}
    </header>
  );
}
