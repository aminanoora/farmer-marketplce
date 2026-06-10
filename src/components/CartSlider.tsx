import { X, Minus, Plus, Trash2, ShieldCheck, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { CartItem } from "../types";

interface CartSliderProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
}

export default function CartSlider({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: CartSliderProps) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 150 ? 0 : 35;
  const platformCharge = 10;
  const total = subtotal + deliveryFee + platformCharge;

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
              <ShoppingCart className="h-5 w-5" /> Your Shopping Basket
            </h2>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-outline hover:text-primary hover:bg-cream-container transition-all cursor-pointer"
            >
              <X className="h-5.5 w-5.5" />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto py-6 px-6 custom-scrollbar space-y-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-cream-container flex items-center justify-center mb-4 text-outline">
                  <ShoppingCart className="h-8 w-8" />
                </div>
                <p className="text-sm font-semibold text-primary">Your basket is empty</p>
                <p className="text-xs text-on-surface-variant mt-1 max-w-[240px]">
                  Browse our fresh categories above and add some harvest goodness directly source-to-table.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-3 bg-primary text-cream-lowest font-bold text-xs rounded-xl hover:bg-primary-container active:scale-95 transition-all cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-3 bg-cream-low/50 rounded-xl border border-outline-variant/50 relative group"
                  >
                    <div className="h-18 w-18 rounded-lg overflow-hidden shrink-0 bg-cream-container">
                      <img
                        className="h-full w-full object-cover"
                        src={item.product.imageUrl}
                        alt={item.product.name}
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif text-sm font-bold text-primary max-w-[200px] truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-harvest font-bold mt-0.5">
                          ₹{item.product.price} / {item.product.unit}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Adjust qty */}
                        <div className="flex items-center border border-outline-variant rounded-full p-0.5 bg-cream-lowest">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="p-1 text-outline hover:text-primary rounded-full hover:bg-cream-low transition-all cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-3 font-semibold text-xs text-primary text-center min-w-[20px]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="p-1 text-outline hover:text-primary rounded-full hover:bg-cream-low transition-all cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-primary">
                          ₹{item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>

                    {/* Delete item */}
                    <button
                      onClick={() => onRemove(item.product.id)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg text-outline/60 hover:text-red-500 hover:bg-red-50 cursor-pointer hidden group-hover:block transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Receipt Summary */}
          {cartItems.length > 0 && (
            <div className="border-t border-outline-variant bg-cream-low/95 p-6 space-y-4 shrink-0">
              <div className="space-y-2 text-xs text-on-surface-variant font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-primary font-bold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span className="text-primary font-bold">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-600 font-bold">FREE (Orders &gt; ₹150)</span>
                    ) : (
                      `₹${deliveryFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-outline/80">
                  <span>Platform Fee & Direct Tip</span>
                  <span className="text-primary font-bold">₹{platformCharge}</span>
                </div>
                <div className="border-t border-outline-variant pt-2 flex justify-between text-sm text-primary font-bold">
                  <span>Grand Total</span>
                  <span className="text-harvest text-md font-bold">₹{total}</span>
                </div>
              </div>

              {/* Security info */}
              <div className="flex items-center gap-2 rounded-xl p-3 bg-primary/5 text-primary text-[10px] font-semibold leading-normal border border-primary/10">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                <span>
                  100% of platform fees and payment tips are disbursed directly to your farmer cooperatives.
                </span>
              </div>

              <button
                onClick={onCheckout}
                className="w-full py-4 bg-primary text-cream-lowest font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-primary-container leading-none transform active:scale-[0.98] transition-all cursor-pointer text-center block shadow-lg"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
