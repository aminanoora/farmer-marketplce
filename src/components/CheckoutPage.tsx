import React, { useState } from "react";
import { Product, CartItem } from "../types";
import { farmers } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, Mail, Phone, MapPin, Check, CreditCard, ShieldCheck, 
  ShoppingBag, CheckCircle2, ChevronRight, Truck, Wallet, Landmark
} from "lucide-react";

interface CheckoutPageProps {
  cart: CartItem[];
  userEmail?: string;
  userName?: string;
  onOrderSuccess: () => void;
  onNavigateTo: (path: string) => void;
}

export default function CheckoutPage({
  cart,
  userEmail,
  userName,
  onOrderSuccess,
  onNavigateTo,
}: CheckoutPageProps) {
  // Stepper state
  const currentStep = 2; // Payment & Shipping selection is Step 2

  // Customer contact detail states
  const [email, setEmail] = useState(userEmail || "arjun.sharma@example.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [isEditingContact, setIsEditingContact] = useState(false);

  // Address states
  const [shippingName, setShippingName] = useState(userName || "Arjun Sharma");
  const [addressLine, setAddressLine] = useState("Flat 402, Green Meadows Residency, Indiranagar");
  const [city, setCity] = useState("Bengaluru");
  const [stateName, setStateName] = useState("Karnataka");
  const [zipCode, setZipCode] = useState("560038");
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  // Delivery Method state ("standard" | "express")
  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "express">("standard");

  // Payment Selection state ("upi" | "card" | "netbanking")
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");

  // Success screen state
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  // Calculate pricing based on items in cart (fallback to demo items if empty)
  const isCartEmpty = cart.length === 0;

  // Use real cart or a fallback demo item (just so Checkout works beautifully even if visited with an empty cart)
  const activeItems = !isCartEmpty 
    ? cart 
    : [
        {
          product: {
            id: "crop-tomatoes",
            name: "Heirloom Tomatoes",
            price: 140,
            unit: "kg",
            farmerId: "f-desai",
            imageUrl: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=600",
            category: "vegetables",
            description: "Fresh red heirloom tomatoes",
            rating: 4.8,
            reviewsCount: 32,
            inStock: true,
            isOrganic: true,
            tags: [],
          } as any as Product,
          quantity: 1,
        },
        {
          product: {
            id: "crop-broccoli",
            name: "Organic Broccoli",
            price: 85,
            unit: "500g",
            farmerId: "f-roots",
            imageUrl: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=600",
            category: "vegetables",
            description: "Crisp organice broccoli heads",
            rating: 4.6,
            reviewsCount: 18,
            inStock: true,
            isOrganic: true,
            tags: [],
          } as any as Product,
          quantity: 1,
        },
      ];

  const subtotal = activeItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingCost = deliveryMethod === "standard" ? 49 : 120;
  const gstTax = Math.round(subtotal * 0.05); // 5% GST
  const platformFee = 15;
  const totalCost = subtotal + shippingCost + gstTax + platformFee;

  // Form Submission
  const handlePlaceOrder = () => {
    // Generate a random order number
    const generatedNum = "KM-" + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(generatedNum);
    setOrderPlaced(true);

    // Save newly created order record to localStorage
    try {
      const savedOrdersStr = localStorage.getItem("krishi_saved_orders");
      const savedOrders = savedOrdersStr ? JSON.parse(savedOrdersStr) : [];
      
      const newOrderRecord = {
        id: generatedNum,
        orderId: "#" + generatedNum,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        timestamp: Date.now(),
        farmName: activeItems[0]?.product?.category 
          ? activeItems[0].product.category.toUpperCase() === "VEGETABLES" 
            ? "Green Valley Farm" 
            : activeItems[0].product.category.toUpperCase() === "FRUITS"
              ? "Himachal Orchards"
              : "Sattvic Dairy"
          : "Cooperative Farms",
        farmLabel: activeItems.map(item => `${item.product.name} (${item.quantity}${item.product.unit || "unit"})`).join(", "),
        itemsString: activeItems.map(item => `${item.product.name}`).join(", "),
        total: totalCost,
        status: "Processing",
        items: activeItems.map(item => ({
          name: item.product.name,
          quantity: `${item.quantity} × ${item.product.unit || "unit"}`,
          price: item.product.price * item.quantity
        }))
      };

      localStorage.setItem("krishi_saved_orders", JSON.stringify([newOrderRecord, ...savedOrders]));
    } catch (e) {
      console.warn("Could not save to krishi_saved_orders local storage:", e);
    }

    onOrderSuccess(); // Clears original cart
  };

  if (orderPlaced) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto px-6 py-16 text-center space-y-6 font-sans bg-cream-lowest rounded-2xl border border-outline-variant/40 mt-10 shadow-lg"
      >
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600">
          <CheckCircle2 className="h-12 w-12" />
        </div>
        
        <div className="space-y-2">
          <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-primary">
            Krishi Market Order Confirmed!
          </h1>
          <p className="text-sm text-[#77574d] font-bold">
            Order Reference: {orderNumber}
          </p>
          <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
            Your transaction was secure. The local co-op farmers have been notified to harvest your selected crops at sunrise for maximum freshness!
          </p>
        </div>

        <div className="p-4 bg-cream-low/40 rounded-xl max-w-sm mx-auto text-left space-y-2 border border-outline-variant/30 text-xs text-on-surface-variant">
          <p className="font-semibold text-primary">Delivery details:</p>
          <p>Recipient: <strong className="text-primary">{shippingName}</strong></p>
          <p>Address: {addressLine}, {city}, {stateName} {zipCode}</p>
          <p>Method: <strong>{deliveryMethod === "standard" ? "Eco-Friendly Delivery" : "Morning Harvest Pick"}</strong></p>
          <p>Estimated arrival: <strong>{deliveryMethod === "standard" ? "2-3 business days" : "Tomorrow morning by 9:00 AM"}</strong></p>
        </div>

        <div className="pt-4 flex justify-center gap-3">
          <button
            onClick={() => onNavigateTo("/")}
            className="px-6 py-3 bg-primary text-cream-lowest font-black text-xs uppercase tracking-widest rounded-xl hover:bg-primary-container transition-all cursor-pointer"
          >
            Return to Home
          </button>
          <button
            onClick={() => onNavigateTo("/products/all")}
            className="px-6 py-3 border border-outline-variant text-primary font-black text-xs uppercase tracking-widest rounded-xl hover:bg-cream-high transition-all cursor-pointer"
          >
            Shop More Crops
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-8 font-sans">
      {/* Back to Cart button */}
      <button
        onClick={() => onNavigateTo("/products/cart")}
        className="flex items-center gap-1 text-xs font-bold text-[#77574d] hover:text-primary mb-6 transition-all cursor-pointer hover:-translate-x-1 duration-150 select-none"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Basket
      </button>

      {/* Progress Stepper resembling modern M3 styling */}
      <div className="flex items-center justify-center mb-10 select-none">
        <div className="flex items-center w-full max-w-md">
          {/* Step 1 */}
          <div className="flex items-center text-[#274e3d] font-bold text-xs gap-1.5">
            <span className="w-5 h-5 rounded-full bg-[#c1ecd4] text-primary flex items-center justify-center text-[10px]">1</span>
            <span>Basket</span>
          </div>
          <div className="flex-1 border-t border-[#c1ecd4] mx-2" />
          {/* Step 2 */}
          <div className="flex items-center text-primary font-bold text-xs gap-1.5">
            <span className="w-5 h-5 rounded-full bg-primary text-cream-lowest flex items-center justify-center text-[10px]">2</span>
            <span>Checkout</span>
          </div>
          <div className="flex-1 border-t border-outline-variant/60 mx-2" />
          {/* Step 3 */}
          <div className="flex items-center text-outline font-bold text-xs gap-1.5">
            <span className="w-5 h-5 rounded-full bg-cream-high text-outline flex items-center justify-center text-[10px]">3</span>
            <span>Complete</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Checkout Details */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Contact Information */}
          <section className="bg-cream-lowest border border-outline-variant/40 rounded-2xl p-6 shadow-2xs relative">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-serif text-base md:text-lg font-bold text-primary flex items-center gap-2">
                Contact Information
              </h2>
              <button 
                onClick={() => setIsEditingContact(!isEditingContact)}
                className="text-[#77574d] font-bold text-xs hover:underline cursor-pointer select-none"
              >
                {isEditingContact ? "Done" : "Change"}
              </button>
            </div>

            {isEditingContact ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block mb-1">Email Match Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-cream-low/20 border border-outline-variant rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-cream-low/20 border border-outline-variant rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4 select-none">
                <div className="p-3 bg-cream-high/50 text-primary rounded-xl">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="text-xs">
                  <p className="font-black text-primary">{email}</p>
                  <p className="text-on-surface-variant mt-0.5">{phone}</p>
                </div>
              </div>
            )}
          </section>

          {/* Shipping Address */}
          <section className="bg-cream-lowest border border-outline-variant/40 rounded-2xl p-6 shadow-2xs relative">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-serif text-base md:text-lg font-bold text-primary">Shipping Address</h2>
              <button 
                onClick={() => setIsEditingAddress(!isEditingAddress)}
                className="text-[#77574d] font-bold text-xs hover:underline cursor-pointer select-none"
              >
                {isEditingAddress ? "Done" : "Edit Address"}
              </button>
            </div>

            {isEditingAddress ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                      className="w-full bg-cream-low/20 border border-outline-variant rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block mb-1">Postal Code (PIN)</label>
                    <input
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="w-full bg-cream-low/20 border border-outline-variant rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block mb-1">Street Address</label>
                  <input
                    type="text"
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full bg-cream-low/20 border border-outline-variant rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block mb-1">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-cream-low/20 border border-outline-variant rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block mb-1">State</label>
                    <input
                      type="text"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className="w-full bg-cream-low/20 border border-outline-variant rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-4 select-none">
                <div className="p-3 bg-cream-high/50 text-primary rounded-xl shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="text-xs space-y-1">
                  <p className="font-extrabold text-primary">{shippingName}</p>
                  <p className="text-on-surface-variant leading-relaxed">
                    {addressLine},<br />
                    {city}, {stateName} {zipCode}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Delivery Method */}
          <section className="bg-cream-lowest border border-outline-variant/40 rounded-2xl p-6 shadow-2xs">
            <h2 className="font-serif text-base md:text-lg font-bold text-primary mb-4">Delivery Method</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 select-none">
              
              {/* Standard */}
              <label className="cursor-pointer group block">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === "standard"}
                  onChange={() => setDeliveryMethod("standard")}
                  className="hidden"
                />
                <div className={`p-4 border-2 rounded-2xl transition-all ${
                  deliveryMethod === "standard"
                    ? "border-primary bg-[#c1ecd4]/20"
                    : "border-outline-variant hover:bg-cream-low/30"
                }`}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-[10px] uppercase bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-sm tracking-wider">
                      Standard
                    </span>
                    <span className="font-sans text-xs font-black text-primary">₹49.00</span>
                  </div>
                  <p className="font-serif font-extrabold text-xs text-primary">Eco-Friendly Delivery</p>
                  <p className="text-[10px] text-on-surface-variant mt-1">Arrival in 2-3 business days in solar/bio transport.</p>
                </div>
              </label>

              {/* Express */}
              <label className="cursor-pointer group block">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === "express"}
                  onChange={() => setDeliveryMethod("express")}
                  className="hidden"
                />
                <div className={`p-4 border-2 rounded-2xl transition-all ${
                  deliveryMethod === "express"
                    ? "border-primary bg-[#c1ecd4]/20"
                    : "border-outline-variant hover:bg-cream-low/30"
                }`}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-[10px] uppercase bg-tertiary-fixed text-on-tertiary-fixed px-2 py-0.5 rounded-sm tracking-wider">
                      Express
                    </span>
                    <span className="font-sans text-xs font-black text-primary">₹120.00</span>
                  </div>
                  <p className="font-serif font-extrabold text-xs text-primary">Morning Harvest Pick</p>
                  <p className="text-[10px] text-on-surface-variant mt-1">Next morning delivery by 9 AM directly from local barns.</p>
                </div>
              </label>
            </div>
          </section>

          {/* Payment Selection */}
          <section className="bg-cream-lowest border border-outline-variant/40 rounded-2xl p-6 shadow-2xs">
            <h2 className="font-serif text-base md:text-lg font-bold text-primary mb-4">Payment Selection</h2>
            <div className="space-y-3 select-none">
              
              {/* UPI */}
              <div
                onClick={() => setPaymentMethod("upi")}
                className={`p-4 border rounded-2xl flex items-center justify-between hover:bg-cream-low/20 transition-all cursor-pointer ${
                  paymentMethod === "upi" ? "border-primary active-ring bg-cream-low/20" : "border-outline-variant/70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cream-high/40 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <Wallet className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif font-extrabold text-xs text-primary">UPI Payment</p>
                    <p className="text-[10px] text-on-surface-variant">Google Pay, PhonePe, Paytm, BHIM</p>
                  </div>
                </div>
                <div className="text-primary shrink-0">
                  {paymentMethod === "upi" ? (
                    <CheckCircle2 className="h-5 w-5 text-primary fill-[#c1ecd4]" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border border-outline-variant" />
                  )}
                </div>
              </div>

              {/* Card */}
              <div
                onClick={() => setPaymentMethod("card")}
                className={`p-4 border rounded-2xl flex items-center justify-between hover:bg-cream-low/20 transition-all cursor-pointer ${
                  paymentMethod === "card" ? "border-primary active-ring bg-cream-low/20" : "border-outline-variant/70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cream-high/40 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif font-extrabold text-xs text-primary">Credit or Debit Card</p>
                    <p className="text-[10px] text-on-surface-variant">Visa, Mastercard, RuPay, Maestro</p>
                  </div>
                </div>
                <div className="text-primary shrink-0">
                  {paymentMethod === "card" ? (
                    <CheckCircle2 className="h-5 w-5 text-primary fill-[#c1ecd4]" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border border-outline-variant" />
                  )}
                </div>
              </div>

              {/* Net Banking */}
              <div
                onClick={() => setPaymentMethod("netbanking")}
                className={`p-4 border rounded-2xl flex items-center justify-between hover:bg-cream-low/20 transition-all cursor-pointer ${
                  paymentMethod === "netbanking" ? "border-primary active-ring bg-cream-low/20" : "border-outline-variant/70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cream-high/40 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <Landmark className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif font-extrabold text-xs text-primary">Net Banking</p>
                    <p className="text-[10px] text-on-surface-variant">SBI, HDFC, ICICI, Axis & other major Indian banks</p>
                  </div>
                </div>
                <div className="text-primary shrink-0">
                  {paymentMethod === "netbanking" ? (
                    <CheckCircle2 className="h-5 w-5 text-primary fill-[#c1ecd4]" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border border-outline-variant" />
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary Sidebar */}
        <aside className="lg:col-span-4 sticky top-24 select-none">
          <div className="bg-cream-lowest border border-outline-variant/40 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-5 bg-primary text-cream-lowest">
              <h2 className="font-serif text-base font-extrabold text-[#a5d0b9]">Order Summary</h2>
              {isCartEmpty && (
                <p className="text-[10px] text-[#c1ecd4] mt-0.5">(Demo items pre-selected for display)</p>
              )}
            </div>
            
            <div className="p-5 space-y-4">
              {/* Item List */}
              <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-1 pb-3 border-b border-outline-variant/30">
                {activeItems.map((item, index) => {
                  const farmer = farmers.find(f => f.id === item.product.farmerId) || farmers[0];
                  return (
                    <div key={index} className="flex gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-outline-variant/30 shrink-0 bg-cream-container">
                        <img className="w-full h-full object-cover" src={item.product.imageUrl} alt={item.product.name} />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="font-serif font-black text-xs text-primary truncate">{item.product.name}</p>
                        <p className="text-[10px] text-on-surface-variant mt-0.5">
                          {item.quantity} {item.quantity === 1 ? item.product.unit : `${item.product.unit}s`} • Farmer: {farmer.name}
                        </p>
                        <p className="font-sans text-xs font-black text-primary mt-1">₹{item.product.price * item.quantity}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between font-semibold text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="text-primary">₹{subtotal}</span>
                </div>
                <div className="flex justify-between font-semibold text-on-surface-variant">
                  <span>Shipping Fee</span>
                  <span className="text-[#274e3d]">₹{shippingCost}</span>
                </div>
                <div className="flex justify-between font-semibold text-on-surface-variant">
                  <span>Agri Cess Goods Tax (5% GST)</span>
                  <span className="text-primary">₹{gstTax}</span>
                </div>
                <div className="flex justify-between font-semibold text-on-surface-variant">
                  <span>Coop Platform Fee</span>
                  <span className="text-primary">₹{platformFee}</span>
                </div>
                
                <div className="pt-3 border-t border-outline-variant/30 flex justify-between items-center text-sm">
                  <span className="font-serif font-extrabold text-primary">Grand Total</span>
                  <span className="font-serif text-xl font-black text-[#5d3000]">₹{totalCost}</span>
                </div>
              </div>

              {/* Place Order CTA */}
              <button
                onClick={handlePlaceOrder}
                className="w-full bg-primary hover:bg-[#033627] text-cream-lowest font-serif font-black text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all shadow-md active:scale-97 flex items-center justify-center gap-1.5 cursor-pointer mt-4"
              >
                Place Order <ChevronRight className="h-4 w-4" />
              </button>

              {/* Badges */}
              <div className="grid grid-cols-2 gap-2 pt-4">
                <div className="flex flex-col items-center justify-center p-2.5 bg-cream-low/20 rounded-xl text-center">
                  <ShoppingBag className="h-4 w-4 text-primary mb-1 fill-emerald-100" />
                  <span className="text-[9px] font-black uppercase text-primary">Direct from Farm</span>
                </div>
                <div className="flex flex-col items-center justify-center p-2.5 bg-cream-low/20 rounded-xl text-center">
                  <ShieldCheck className="h-4 w-4 text-primary mb-1 fill-emerald-100" />
                  <span className="text-[9px] font-black uppercase text-primary">Secure Payment</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
