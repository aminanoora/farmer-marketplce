import React, { useState } from "react";
import { Product, CartItem, Farmer } from "../types";
import { products, farmers } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trash2, Plus, Minus, ShieldCheck, ShoppingCart, ArrowRight, Tag, 
  CheckCircle, AlertCircle, Sparkles, ShoppingBag, Heart
} from "lucide-react";

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onNavigateToProduct: (productId: string) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  productsList?: Product[];
}

export default function CartPage({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onNavigateToProduct,
  onAddToCart,
  productsList,
}: CartPageProps) {
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState<{ text: string; error: boolean } | null>(null);
  
  // State for Saved for Later items
  const [savedForLater, setSavedForLater] = useState<Product[]>([]);

  const activeProducts = productsList || products;

  // Calculate prices
  const itemsSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingFee = 0; // FREE
  const platformFee = itemsSubtotal > 0 ? 15 : 0; 
  const discountAmount = Math.round(itemsSubtotal * (discountPercent / 100));
  const finalTotal = Math.max(0, itemsSubtotal + platformFee - discountAmount);

  // Handle promo code submit
  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = promoCode.trim().toUpperCase();
    if (!normalized) return;

    if (normalized === "KRISHI20") {
      setDiscountPercent(20);
      setPromoMessage({ text: "Code applied successfully! 20% discount applied to your crops.", error: false });
    } else if (normalized === "FRESH10") {
      setDiscountPercent(10);
      setPromoMessage({ text: "Code applied! 10% direct farmer subsidy discount.", error: false });
    } else {
      setPromoMessage({ text: "Invalid promo code. Note: try 'KRISHI20' or 'FRESH10'!", error: true });
    }
  };

  // Move product to Saved For Later
  const handleSaveForLater = (product: Product) => {
    onRemoveItem(product.id);
    if (!savedForLater.some(p => p.id === product.id)) {
      setSavedForLater(prev => [...prev, product]);
    }
  };

  // Move product back to Cart
  const handleMoveToCart = (product: Product) => {
    setSavedForLater(prev => prev.filter(p => p.id !== product.id));
    onAddToCart(product, 1);
  };

  // Remove from Saved for Later
  const handleRemoveFromSaved = (productId: string) => {
    setSavedForLater(prev => prev.filter(p => p.id !== productId));
  };

  // Suggestions list: get premium farm items not already in the cart or saved list
  const suggestedCrops = activeProducts
    .filter(p => !cart.some(c => c.product.id === p.id) && !savedForLater.some(s => s.id === p.id))
    .slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-10 font-sans"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Cart List Header & Products */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-end justify-between border-b border-outline-variant/40 pb-4">
            <div>
              <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-primary">
                Your Shopping Basket
              </h1>
              <p className="text-xs text-on-surface-variant mt-1">
                Harvested directly upon checkout. Freshness guaranteed.
              </p>
            </div>
            <span className="font-sans text-xs font-black text-[#5d4037] bg-secondary-container px-3 py-1 rounded-full select-none">
              {cart.reduce((count, item) => count + item.quantity, 0)} Items
            </span>
          </div>

          {/* Cart Contents Block */}
          {cart.length === 0 ? (
            <div className="bg-cream-low/30 border border-dashed border-outline-variant rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-4">
              <span className="p-4 rounded-full bg-cream-high text-[#795950]">
                <ShoppingCart className="h-8 w-8" />
              </span>
              <div className="space-y-1">
                <p className="font-serif font-bold text-primary text-base">Your basket is currently empty</p>
                <p className="text-xs text-on-surface-variant max-w-[280px] mx-auto">
                  Add direct-from-farm vegetables, organic seasonal fruits, and pure dairy items to cook healthy meals.
                </p>
              </div>
              <button
                onClick={() => onNavigateToProduct("/products/all")}
                className="px-6 py-2.5 bg-primary text-cream-lowest font-black text-xs uppercase tracking-widest rounded-xl hover:bg-primary-container transition-all active:scale-95 cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const farmer = farmers.find(f => f.id === item.product.farmerId) || farmers[0];
                return (
                  <div
                    key={item.product.id}
                    className="bg-cream-lowest border border-outline-variant/30 rounded-2xl p-5 flex flex-col md:flex-row gap-5 group hover:shadow-xs transition-all duration-300 relative"
                  >
                    {/* Item Image */}
                    <div 
                      onClick={() => onNavigateToProduct(item.product.id)}
                      className="w-full md:w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-cream-container cursor-pointer select-none"
                    >
                      <img
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                        src={item.product.imageUrl}
                        alt={item.product.name}
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 mb-1 select-none">
                            <h3 
                              onClick={() => onNavigateToProduct(item.product.id)}
                              className="font-serif text-md font-extrabold text-primary hover:text-secondary hover:underline cursor-pointer line-clamp-1"
                            >
                              {item.product.name}
                            </h3>
                            {item.product.isOrganic && (
                              <span className="bg-primary/5 border border-primary/20 text-[#274e3d] text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-sm tracking-wider">
                                Organic
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#77574d] font-semibold">
                            Grown by {farmer.name}
                          </p>
                        </div>

                        {/* Price box */}
                        <div className="text-right">
                          <p className="font-serif text-sm font-extrabold text-[#5d3000]">
                            ₹{item.product.price * item.quantity}
                          </p>
                          <p className="text-[10px] text-outline font-medium">
                            ₹{item.product.price} / {item.product.unit}
                          </p>
                        </div>
                      </div>

                      {/* Controls and Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-outline-variant/80 bg-cream-low/20 rounded-xl overflow-hidden h-9 select-none shadow-2xs">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="px-3 hover:bg-cream-low h-full flex items-center justify-center transition-colors text-primary active:scale-90"
                            title="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-black text-xs text-primary">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="px-3 hover:bg-cream-low h-full flex items-center justify-center transition-colors text-primary active:scale-90"
                            title="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Actions group */}
                        <div className="flex gap-4 items-center self-end">
                          <button
                            onClick={() => handleSaveForLater(item.product)}
                            className="text-xs font-semibold text-[#77574d] hover:text-primary transition-colors hover:underline cursor-pointer"
                          >
                            Save for Later
                          </button>

                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Saved For Later Drawer Container */}
          {savedForLater.length > 0 && (
            <div className="pt-6 border-t border-outline-variant/35 mt-8 space-y-4">
              <h3 className="font-serif text-base font-bold text-primary flex items-center gap-1.5">
                <Heart className="h-4.5 w-4.5 text-rose-500 fill-rose-500" /> Saved for Later ({savedForLater.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedForLater.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-3 p-3 bg-cream-low/20 border border-outline-variant/40 rounded-xl hover:shadow-2xs transition-all relative group"
                  >
                    <div 
                      onClick={() => onNavigateToProduct(product.id)}
                      className="h-16 w-16 rounded-lg overflow-hidden shrink-0 bg-cream-container cursor-pointer select-none"
                    >
                      <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-between flex-1 min-w-0">
                      <div>
                        <h4 
                          onClick={() => onNavigateToProduct(product.id)}
                          className="font-serif text-xs font-bold text-primary hover:underline cursor-pointer truncate"
                        >
                          {product.name}
                        </h4>
                        <p className="text-[11px] text-on-surface-variant mt-0.5">₹{product.price}/{product.unit}</p>
                      </div>
                      <div className="flex gap-2.5 mt-2">
                        <button
                          onClick={() => handleMoveToCart(product)}
                          className="text-[9px] uppercase tracking-wider font-extrabold text-primary hover:text-secondary flex items-center gap-0.5 cursor-pointer"
                        >
                          <ShoppingCart className="h-2.5 w-2.5" /> Add back
                        </button>
                        <button
                          onClick={() => handleRemoveFromSaved(product.id)}
                          className="text-[9px] uppercase tracking-wider font-extrabold text-rose-600 hover:text-rose-800 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Order Pricing Summary Panel */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 border border-outline-variant/40 rounded-2xl p-6 shadow-sm bg-cream-lowest space-y-6">
            <h2 className="font-serif text-base md:text-lg font-bold text-primary border-b border-outline-variant/25 pb-3">
              Order Summary
            </h2>

            {/* Calculations specs */}
            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between font-medium text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-bold text-primary">₹{itemsSubtotal}</span>
              </div>
              <div className="flex justify-between font-medium text-on-surface-variant">
                <span>Shipping Fee</span>
                <span className="text-[#274e3d] font-bold uppercase tracking-wider">FREE</span>
              </div>
              <div className="flex justify-between font-medium text-on-surface-variant">
                <span>Coop Platform Fee</span>
                <span className="font-bold text-primary">₹{platformFee}</span>
              </div>
              
              {discountPercent > 0 && (
                <div className="flex justify-between font-medium text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                  <span className="flex items-center gap-1.5"><Sparkles className="h-3 w-3" /> Subsidy Applied ({discountPercent}%)</span>
                  <span>- ₹{discountAmount}</span>
                </div>
              )}

              <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-center">
                <span className="font-serif text-sm font-bold text-primary">Est. Total</span>
                <span className="font-serif text-2xl font-black text-[#5d3000]">
                  ₹{finalTotal}
                </span>
              </div>
            </div>

            {/* Promo Code Submission */}
            <div className="pt-2">
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                  Promotional Code / Subsidy
                </label>
                <div className="flex gap-2 h-9 select-none">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="e.g. KRISHI20, FRESH10"
                    className="flex-grow bg-cream-low/20 border border-outline-variant rounded-xl focus:ring-1 focus:ring-primary focus:border-primary px-3 text-xs font-semibold outline-none text-primary uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-cream-high hover:bg-cream-container text-primary font-bold text-[10px] uppercase tracking-wider px-4 rounded-xl cursor-pointer transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </form>

              {promoMessage && (
                <div className={`mt-2 p-2 rounded-lg text-[10px] font-semibold text-center flex items-center justify-center gap-1 ${
                  promoMessage.error ? "bg-red-50 text-red-700 border border-red-100" : "bg-emerald-50 text-emerald-800 border border-emerald-100"
                }`}>
                  {promoMessage.error ? <AlertCircle className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                  {promoMessage.text}
                </div>
              )}
            </div>

            {/* Dynamic CTA button */}
            <button
              onClick={onCheckout}
              disabled={cart.length === 0}
              className={`w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest text-cream-lowest shadow-md block transition-all text-center select-none cursor-pointer ${
                cart.length === 0
                  ? "bg-neutral-300 pointer-events-none"
                  : "bg-primary hover:bg-[#043627] active:scale-[0.98]"
              }`}
            >
              Proceed to secure checkout
            </button>

            {/* Extra assurance bullet notes */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant/20 text-[10px] text-on-surface-variant font-bold uppercase select-none">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-emerald-50 text-primary-container">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span>Verified Coop Direct Insurance</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-emerald-50 text-primary-container">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <span>Biodegradable Crates Only</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Complete Experience section */}
      {suggestedCrops.length > 0 && (
        <section className="mt-16 pt-12 border-t border-outline-variant/40">
          <div className="space-y-1 mb-8">
            <h2 className="font-serif text-lg md:text-xl font-bold text-primary">
              Complete your Farm-to-Table experience
            </h2>
            <p className="text-xs text-on-surface-variant font-medium">
              Highly mineralized organic crops recommended for dietary pairings
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {suggestedCrops.map((item) => (
              <div 
                key={item.id}
                className="group flex flex-col justify-between bg-cream-lowest border border-outline-variant/30 rounded-2xl overflow-hidden hover:shadow-xs transition-shadow h-full"
              >
                <div 
                  onClick={() => onNavigateToProduct(item.id)}
                  className="aspect-square w-full overflow-hidden bg-cream-container relative cursor-pointer select-none"
                >
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    src={item.imageUrl}
                    alt={item.name}
                  />
                  {item.isOrganic && (
                    <span className="absolute top-2 left-2 bg-[#1b4332] text-cream-lowest text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">
                      Organic
                    </span>
                  )}
                </div>

                <div className="p-4 flex-grow flex flex-col justify-between space-y-3.5">
                  <div className="space-y-1">
                    <h4 
                      onClick={() => onNavigateToProduct(item.id)}
                      className="font-serif text-xs font-bold text-primary group-hover:text-secondary group-hover:underline cursor-pointer truncate"
                    >
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#875d40] font-bold">
                      ₹{item.price} / {item.unit}
                    </p>
                  </div>

                  <button
                    onClick={() => onAddToCart(item, 1)}
                    className="w-full py-2 bg-cream-low border border-transparent hover:border-primary text-primary hover:bg-[#1b4332] hover:text-cream-lowest text-[10px] font-black uppercase tracking-wider rounded-lg transition-colors cursor-pointer text-center"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}
