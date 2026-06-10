import React, { useState } from "react";
import { X, CheckCircle2, ShoppingBag, ShieldCheck, CreditCard, Building } from "lucide-react";
import { motion } from "motion/react";
import { CartItem } from "../types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  userEmail: string;
  onOrderSuccess: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  userEmail,
  onOrderSuccess,
}: CheckoutModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [tip, setTip] = useState(20);
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState("");

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 150 ? 0 : 35;
  const platformCharge = 10;
  const grandTotal = subtotal + deliveryFee + platformCharge + tip;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address) return;

    // Simulate order generation
    const randomId = "KM-" + Math.floor(Math.random() * 900000 + 100000);
    setOrderId(randomId);
    setIsOrdered(true);
  };

  const handleFinish = () => {
    onOrderSuccess(); // This clears the cart
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto font-sans">
      {/* Backdrop */}
      <div
        onClick={isOrdered ? undefined : onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-lg bg-cream-lowest rounded-3xl overflow-hidden shadow-2xl z-10"
      >
        {!isOrdered ? (
          /* Checkout Checkout Form */
          <>
            <div className="bg-primary text-cream-lowest p-6 flex justify-between items-center">
              <div>
                <h3 className="font-serif text-lg font-bold">Secure Delivery Checkout</h3>
                <p className="text-[11px] text-emerald-200">Fresh harvest scheduled for morning transport</p>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-white/10 text-cream-lowest cursor-pointer transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handlePlaceOrder} className="p-6 space-y-5">
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-cream-low border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                    placeholder="e.g. Ramesh Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 bg-cream-low border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                      placeholder="e.g. +91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      disabled
                      className="w-full px-4 py-3 bg-cream-container border border-outline-variant rounded-xl text-sm text-outline cursor-not-allowed font-medium"
                      value={userEmail}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                    Delivery Address
                  </label>
                  <textarea
                    required
                    rows={2}
                    className="w-full px-4 py-3 bg-cream-low border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary focus:outline-none resize-none"
                    placeholder="Provide full flat/house number, street address, and landmark details..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                {/* Farmer co-op Tip */}
                <div>
                  <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                    Direct Support to Farmer Cooperative
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[10, 20, 50, 100].map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setTip(amount)}
                        className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                          tip === amount
                            ? "bg-primary text-cream-lowest border-primary"
                            : "bg-cream-low text-on-surface border-outline-variant/60 hover:bg-cream-container"
                        }`}
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-outline mt-1.5">
                    100% of this tip goes straight to the farmers harvesting your basket items.
                  </p>
                </div>
              </div>

              {/* Order breakdown */}
              <div className="bg-cream-low p-4 rounded-2xl space-y-1.5 border border-outline-variant/50">
                <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
                  <span>Cart Items</span>
                  <span>₹{subtotal}</span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
                    <span>Delivery fee</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
                  <span>Direct tip support</span>
                  <span>₹{tip}</span>
                </div>
                <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
                  <span>Platform & Handling Fee</span>
                  <span>₹{platformCharge}</span>
                </div>
                <div className="h-px bg-outline-variant/60 my-2" />
                <div className="flex justify-between text-sm font-bold text-primary">
                  <span>Grand Total</span>
                  <span className="text-harvest text-md font-bold">₹{grandTotal}</span>
                </div>
              </div>

              {/* Place Order CTA */}
              <button
                type="submit"
                className="w-full py-4 bg-primary text-cream-lowest font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-primary-container active:scale-[0.98] transition-all cursor-pointer text-center"
              >
                Place Fresh Order (₹{grandTotal})
              </button>
            </form>
          </>
        ) : (
          /* Order success animation / invoice */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-600 animate-pulse">
              <CheckCircle2 className="h-10 w-10 fill-current text-white font-bold" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-emerald-700 bg-emerald-100/80 px-3.5 py-1 rounded-full">
                Booking Completed
              </span>
              <h3 className="font-serif text-2xl font-bold text-primary">Order Successfully Placed!</h3>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                Thank you for supporting local farmers directly. Your produce is scheduled for picking and cold shipment.
              </p>
            </div>

            {/* Receipt invoice card */}
            <div className="bg-cream-low border border-outline-variant p-5 rounded-2xl text-left space-y-3.5 max-w-sm mx-auto">
              <div className="flex justify-between border-b border-outline-variant/60 pb-2">
                <span className="text-xs text-outline font-semibold">Receipt Number</span>
                <span className="text-xs text-primary font-bold">{orderId}</span>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-on-surface-variant font-bold flex items-center gap-1.5">
                  <Building className="h-3.5 w-3.5 text-outline" /> Delivery Address
                </div>
                <p className="text-xs text-outline font-semibold pl-5 line-clamp-2">
                  {address}
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-on-surface-variant font-bold flex items-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5 text-outline" /> Harvest Items Box
                </div>
                <div className="max-h-24 overflow-y-auto pl-5 space-y-1 text-xs text-outline font-semibold">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between">
                      <span className="truncate max-w-[150px]">{item.product.name} ({item.quantity}x)</span>
                      <span>₹{item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-outline-variant/60 pt-2 flex justify-between text-xs font-bold text-primary bg-cream-lowest/60 p-2.5 rounded-lg">
                <span>Direct Farmer Settlement</span>
                <span className="text-harvest font-bold">₹{grandTotal}</span>
              </div>
            </div>

            {/* Transport details */}
            <div className="flex gap-2 p-3.5 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl max-w-sm mx-auto text-left text-[11px] font-semibold leading-normal">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
              <span>
                Delivery arriving tomorrow morning fresh via farm co-op truck before 9:00 AM. A live tracker link has been sent to your phone.
              </span>
            </div>

            <button
              onClick={handleFinish}
              className="w-full max-w-sm mx-auto py-3.5 bg-primary text-cream-lowest font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-primary-container cursor-pointer transition-all block text-center shadow-lg"
            >
              Continue back to Market
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
