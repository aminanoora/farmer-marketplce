import React, { useState } from "react";
import { 
  User, 
  MapPin, 
  Phone, 
  Map, 
  Home, 
  Briefcase, 
  Heart, 
  ChevronRight, 
  ArrowLeft,
  CheckCircle,
  HelpCircle,
  LogOut,
  ShoppingBag,
  Receipt,
  CreditCard,
  History
} from "lucide-react";

interface AddressItem {
  id: string;
  label: string;
  type: "home" | "work" | "other";
  name: string;
  addressLine: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}

interface AddAddressPageProps {
  userEmail?: string;
  userName?: string;
  userAvatar?: string;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

export default function AddAddressPage({
  userEmail,
  userName,
  userAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
}: AddAddressPageProps) {
  // Form fields state
  const [fullName, setFullName] = useState(userName || "Arjun Patel");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [pincode, setPincode] = useState("");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [house, setHouse] = useState("");
  const [road, setRoad] = useState("");
  const [addressType, setAddressType] = useState<"home" | "work" | "other">("home");
  const [isDefault, setIsDefault] = useState(false);

  // Custom label input if "Other" is chosen or custom labeled
  const [customLabel, setCustomLabel] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phoneNumber.trim() || !pincode.trim() || !stateName || !city || !area.trim() || !house.trim()) {
      setNotification("Please fill in all required delivery information.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Assemble address line
    const builtAddressLine = `${house.trim()}, ${road.trim() ? road.trim() + ", " : ""}${area.trim()}`;
    const labelResult = addressType === "home" ? "Home" : addressType === "work" ? "Work" : customLabel.trim() || "Other";

    // Load existing items
    let existingAddresses: AddressItem[] = [];
    try {
      const saved = localStorage.getItem("krishi_saved_addresses");
      if (saved) {
        existingAddresses = JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }

    // Build new address
    const newAddress: AddressItem = {
      id: Date.now().toString(),
      label: labelResult,
      type: addressType,
      name: fullName.trim(),
      addressLine: builtAddressLine,
      city: city,
      state: stateName,
      zipCode: pincode.trim(),
      phone: `+91 ${phoneNumber.trim()}`,
      isDefault: isDefault || existingAddresses.length === 0
    };

    // If marked as default or first address, reset others
    if (newAddress.isDefault) {
      existingAddresses = existingAddresses.map((addr) => ({
        ...addr,
        isDefault: false
      }));
    }

    const updated = [...existingAddresses, newAddress];
    localStorage.setItem("krishi_saved_addresses", JSON.stringify(updated));

    setNotification("New address added successfully!");
    setTimeout(() => {
      setNotification(null);
      onNavigateTo("/user/saved-address");
    }, 1500);
  };

  return (
    <div className="flex max-w-7xl mx-auto min-h-[calc(100vh-88px)] font-sans pb-16 md:pb-0">
      
      {/* Sidebar Navigation - Desktop */}
      <aside className="bg-cream-low/40 w-64 hidden md:flex flex-col border-r border-[#c1c8c2]/40 py-8 shrink-0 sticky top-20 self-start h-[calc(100vh-80px)] select-none">
        <div className="px-6 mb-8 text-center md:text-left">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-[#c1ecd4] mx-auto md:mx-0 shadow-sm">
            <img 
              alt="User profile photo" 
              className="w-full h-full object-cover" 
              src={userAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuDB4joQOWKXogLJyQFSS7AZ_jvMtT6G8EXxCAZ37X1JrJUZLXxwHis0gdBIaVpxEYhspn0ixUdBQOsXI71D8ZnQG3MQhfl5TaSFsSOboocjPU93P--NiiAuIL-07GCODasucfj_T4_EirEmQFq1uvSczzFFvwkEbkX1LW7JnaK7gMww-xiIHy6QEY-Q7OZy7smYU5glwPeNnnwDJX9plMTcrD4Iv33bC1GLvlB3UZ6HF6CBF5FSXBr7f1Cw61_pQMRhntGcOzVfoQKS"}
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="font-serif text-lg font-bold text-primary">Welcome back</h2>
          <p className="text-xs text-on-surface-variant font-medium mt-0.5">Manage your harvest orders</p>
        </div>

        <nav className="flex flex-col gap-1 px-4">
          <button 
            onClick={() => onNavigateTo("/")}
            className="text-on-surface-variant text-xs font-bold px-4 py-3 hover:bg-cream-high/50 rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left select-none"
          >
            <Home className="h-4.5 w-4.5 text-primary shrink-0" /> Market Dashboard
          </button>
          
          <button 
            onClick={() => onNavigateTo("/user/profile")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left select-none"
          >
            <User className="h-4.5 w-4.5 shrink-0 text-primary" /> Personal Info
          </button>

          <button 
            onClick={() => onNavigateTo("/user/saved-address")}
            className="bg-primary text-cream-lowest shadow-xs px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left select-none"
          >
            <MapPin className="h-4.5 w-4.5 shrink-0 text-cream-lowest" /> Saved Addresses
          </button>

          <button 
            onClick={() => onNavigateTo("/user/payment-methods")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left select-none"
          >
            <CreditCard className="h-4.5 w-4.5 shrink-0 text-primary" /> Payment Methods
          </button>

          <button 
            onClick={() => onNavigateTo("/user/order-history")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left select-none"
          >
            <History className="h-4.5 w-4.5 shrink-0 text-primary" /> Order History
          </button>
        </nav>

        <div className="mt-auto px-4 pt-4 border-t border-outline-variant/30">
          <button 
            onClick={onSignOut}
            className="w-full text-left font-black text-xs uppercase tracking-widest text-red-600 px-4 py-3 hover:bg-red-50 rounded-xl transition-all flex items-center gap-3 cursor-pointer select-none"
          >
            <LogOut className="h-4 w-4 text-red-600 shrink-0" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow bg-cream-base px-6 md:px-12 py-8 md:py-12">
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider select-none">
            <button 
              onClick={() => onNavigateTo("/user/profile")}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Account Settings
            </button>
            <ChevronRight className="h-3 w-3 text-outline" />
            <button 
              onClick={() => onNavigateTo("/user/saved-address")}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Saved Addresses
            </button>
            <ChevronRight className="h-3 w-3 text-outline" />
            <span className="text-primary font-black">Add New Address</span>
          </nav>

          {/* Page Heading */}
          <div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => onNavigateTo("/user/saved-address")}
                className="p-1.5 rounded-lg border border-outline-variant/35 hover:bg-cream-low/50 text-primary transition-colors cursor-pointer"
                title="Back to saved addresses"
              >
                <ArrowLeft className="h-4.5 w-4.5" />
              </button>
              <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-primary">Add New Address</h1>
            </div>
            <p className="text-xs text-on-surface-variant font-medium mt-2 max-w-2xl leading-relaxed">
              Provide your delivery details for a seamless farm-to-table experience. Accurate addresses help our local farmers deliver freshness right to your door.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Section: Personal Information */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-primary border-b border-outline-variant/20 pb-2">
                <User className="h-5 w-5 text-primary shrink-0" />
                <h2 className="font-serif text-base font-extrabold">Personal Information</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="fullName">
                    Full Name *
                  </label>
                  <input 
                    className="w-full h-12 bg-cream-lowest px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    id="fullName" 
                    placeholder="Enter your full name" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required 
                    type="text"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="phoneNumber">
                    Phone Number *
                  </label>
                  <div className="flex">
                    <div className="h-12 flex items-center px-4 bg-cream-low/40 border border-r-0 border-outline-variant/45 rounded-l-xl text-on-surface-variant font-bold text-xs select-none">
                      +91
                    </div>
                    <input 
                      className="w-full h-12 bg-cream-lowest px-4 border border-outline-variant/45 rounded-r-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      id="phoneNumber" 
                      placeholder="e.g. 9876543210" 
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      required 
                      type="tel"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Address Details */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-primary border-b border-outline-variant/20 pb-2">
                <Map className="h-5 w-5 text-primary shrink-0" />
                <h2 className="font-serif text-base font-extrabold">Address Details</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="pincode">
                    PIN Code *
                  </label>
                  <input 
                    className="w-full h-12 bg-cream-lowest px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    id="pincode" 
                    placeholder="6-digit PIN code" 
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    required 
                    type="text"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="state">
                    State *
                  </label>
                  <select 
                    className="w-full h-12 bg-cream-lowest px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none cursor-pointer" 
                    id="state" 
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    required
                  >
                    <option value="" disabled>Select State</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Delhi">Delhi</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="city">
                    City *
                  </label>
                  <select 
                    className="w-full h-12 bg-cream-lowest px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none cursor-pointer" 
                    id="city" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  >
                    <option value="" disabled>Select City</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Pune">Pune</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Amritsar">Amritsar</option>
                    <option value="Chennai">Chennai</option>
                  </select>
                </div>
              </div>

              <div className="space-y-5 mt-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="area">
                    Area / Locality *
                  </label>
                  <input 
                    className="w-full h-12 bg-cream-lowest px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    id="area" 
                    placeholder="Enter your area or sector (e.g. Green Valley Sector 4)" 
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    required 
                    type="text"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="house">
                      House No. / Building Name *
                    </label>
                    <input 
                      className="w-full h-12 bg-cream-lowest px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      id="house" 
                      placeholder="Flat, House no., Apartment (e.g. 45 Harvest Lane)" 
                      value={house}
                      onChange={(e) => setHouse(e.target.value)}
                      required 
                      type="text"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="road">
                      Road Name / Street (Optional)
                    </label>
                    <input 
                      className="w-full h-12 bg-cream-lowest px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      id="road" 
                      placeholder="Main road, landmark near you (e.g. Near River Bridge)" 
                      value={road}
                      onChange={(e) => setRoad(e.target.value)}
                      type="text"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Settings & Categories */}
            <section className="bg-cream-lowest p-6 rounded-2xl border border-outline-variant/35 border-dashed space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                
                <div className="space-y-3">
                  <p className="text-[10px] font-black uppercase text-outline tracking-wider block select-none">
                    Save Address As
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAddressType("home")}
                      className={`px-5 py-2.5 rounded-full border text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                        addressType === "home" 
                          ? "bg-primary text-cream-lowest border-primary shadow-xs" 
                          : "bg-cream-low/10 text-on-surface-variant border-outline-variant/40 hover:bg-cream-high/50"
                      }`}
                    >
                      <Home className="h-4 w-4" /> Home
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => setAddressType("work")}
                      className={`px-5 py-2.5 rounded-full border text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                        addressType === "work" 
                          ? "bg-primary text-cream-lowest border-primary shadow-xs" 
                          : "bg-cream-low/10 text-on-surface-variant border-outline-variant/40 hover:bg-cream-high/50"
                      }`}
                    >
                      <Briefcase className="h-4 w-4" /> Work
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => setAddressType("other")}
                      className={`px-5 py-2.5 rounded-full border text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                        addressType === "other" 
                          ? "bg-primary text-cream-lowest border-primary shadow-xs" 
                          : "bg-cream-low/10 text-on-surface-variant border-outline-variant/40 hover:bg-cream-high/50"
                      }`}
                    >
                      <Heart className="h-4 w-4" /> Other
                    </button>
                  </div>
                </div>

                {/* Default address checker */}
                <div className="flex items-center gap-3 p-4 bg-cream-low/40 rounded-xl border border-outline-variant/30 select-none shrink-0">
                  <label className="relative flex items-center justify-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      id="defaultAddress"
                      checked={isDefault}
                      onChange={(e) => setIsDefault(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-5 h-5 bg-cream-lowest rounded-md border border-outline-variant/50 peer-checked:bg-primary peer-checked:border-primary transition-all flex items-center justify-center">
                      <CheckCircle className="h-3 w-3 text-cream-lowest scale-0 peer-checked:scale-100 transition-transform" />
                    </div>
                  </label>
                  <label htmlFor="defaultAddress" className="text-xs font-bold text-primary cursor-pointer">
                    Set as default address
                  </label>
                </div>

              </div>

              {/* Custom address label if type "Other" is chosen */}
              {addressType === "other" && (
                <div className="space-y-1.5 animate-fade-in max-w-sm">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                    Custom Label Name
                  </label>
                  <input 
                    className="w-full h-11 bg-cream-lowest px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    placeholder="e.g. Parents' House, Farmhouse, Friends" 
                    type="text"
                    value={customLabel}
                    onChange={(e) => setCustomLabel(e.target.value)}
                  />
                </div>
              )}
            </section>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-6 border-t border-outline-variant/20 select-none">
              <button 
                type="submit"
                className="w-full sm:w-auto px-10 py-3.5 bg-primary text-cream-lowest rounded-xl font-serif text-xs font-black uppercase tracking-wider hover:bg-primary-container active:scale-95 transition-all shadow-md cursor-pointer text-center"
              >
                Save Address
              </button>
              <button 
                type="button"
                onClick={() => onNavigateTo("/user/saved-address")}
                className="w-full sm:w-auto px-10 py-3.5 border-2 border-outline-variant/40 text-secondary hover:text-primary rounded-xl font-serif text-xs font-black uppercase tracking-wider hover:bg-cream-low/20 hover:border-outline transition-all active:scale-95 cursor-pointer text-center"
              >
                Cancel
              </button>
            </div>

          </form>

        </div>
      </main>

      {/* Bottom Navigation Menu - Mobile Only view matching the navigation shell precisely */}
      <nav className="fixed bottom-0 left-0 w-full z-45 bg-[#fbf9f4] shadow-xl border-t border-[#c1c8c2]/35 flex justify-around items-center px-4 pb-4 pt-2 md:hidden rounded-t-xl select-none">
        <button 
          onClick={() => onNavigateTo("/")}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary transition-all cursor-pointer"
        >
          <Home className="h-5 w-5" />
          <span className="text-[10px] font-bold mt-1">Home</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/products/all")}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary transition-all cursor-pointer"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-[10px] font-bold mt-1">Market</span>
        </button>
        <button 
          onClick={() => {
            setNotification("Order tracker and details is accessible inside your active dashboard logs.");
            setTimeout(() => setNotification(null), 3000);
          }}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary transition-all cursor-pointer"
        >
          <Receipt className="h-5 w-5" />
          <span className="text-[10px] font-bold mt-1">Orders</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/user/profile")}
          className="flex flex-col items-center justify-center bg-[#c1ecd4] text-primary rounded-full px-5 py-1.5 cursor-pointer shadow-xs"
        >
          <User className="h-5 w-5 text-primary" />
          <span className="text-[10px] font-extrabold mt-0.5">Profile</span>
        </button>
      </nav>

    </div>
  );
}
