import { X, Trash2, ShoppingCart, Heart, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";

interface WishlistSliderProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onProductClick: (productId: string) => void;
}

export default function WishlistSlider({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveFromWishlist,
  onAddToCart,
  onProductClick,
}: WishlistSliderProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-cream-lowest shadow-2xl flex flex-col h-full"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between">
            <h2 className="text-lg font-serif font-bold text-primary flex items-center gap-2">
              <Heart className="h-5 w-5 text-rose-500 fill-rose-500" /> My Wishlist
            </h2>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-outline hover:text-primary hover:bg-cream-container transition-all cursor-pointer"
            >
              <X className="h-5.5 w-5.5" />
            </button>
          </div>

          {/* List Contents */}
          <div className="flex-1 overflow-y-auto py-6 px-6 custom-scrollbar space-y-6">
            {wishlistItems.length === 0 ? (
              <div className="text-center py-20 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-cream-container flex items-center justify-center mb-4 text-outline">
                  <Heart className="h-8 w-8 text-outline" />
                </div>
                <p className="text-sm font-semibold text-primary">Your wishlist is empty</p>
                <p className="text-xs text-on-surface-variant mt-1 max-w-[240px]">
                  Keep track of seasonal crops, organic fruits, and direct cooperative deals by clicking the heart button!
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-3 bg-primary text-cream-lowest font-bold text-xs rounded-xl hover:bg-primary-container active:scale-95 transition-all cursor-pointer"
                >
                  Explore marketplace
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {wishlistItems.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4 p-3 bg-cream-low/50 rounded-xl border border-outline-variant/50 relative group"
                  >
                    <div 
                      onClick={() => {
                        onProductClick(product.id);
                        onClose();
                      }}
                      className="h-18 w-18 rounded-lg overflow-hidden shrink-0 bg-cream-container cursor-pointer"
                    >
                      <img
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        src={product.imageUrl}
                        alt={product.name}
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div 
                        onClick={() => {
                          onProductClick(product.id);
                          onClose();
                        }}
                        className="cursor-pointer"
                      >
                        <h4 className="font-serif text-sm font-bold text-primary group-hover:text-[#875d40] transition-colors max-w-[200px] truncate">
                          {product.name}
                        </h4>
                        <p className="text-xs text-harvest font-bold mt-0.5">
                          ₹{product.price} / {product.unit}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => {
                            onAddToCart(product, 1);
                          }}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-cream-lowest text-[10px] font-black uppercase tracking-wider rounded-lg hover:bg-primary-container active:scale-95 transition-all cursor-pointer"
                        >
                          <ShoppingCart className="h-3 w-3" /> Add to Basket
                        </button>
                        <button
                          onClick={() => {
                            onProductClick(product.id);
                            onClose();
                          }}
                          className="flex items-center gap-1 px-3 py-1.5 border border-outline-variant text-[10px] text-primary font-black uppercase tracking-wider rounded-lg hover:bg-cream-high transition-all cursor-pointer"
                        >
                          Details <ArrowRight className="h-2.5 w-2.5" />
                        </button>
                      </div>
                    </div>

                    {/* Remove from wishlist */}
                    <button
                      onClick={() => onRemoveFromWishlist(product.id)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg text-outline/65 hover:text-rose-600 hover:bg-rose-50 cursor-pointer hidden group-hover:block transition-all"
                      title="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-outline-variant bg-cream-low/95 p-6 shrink-0 text-center text-xs text-on-surface-variant font-medium">
            Wishlist items are saved in this session for quick checkout.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
