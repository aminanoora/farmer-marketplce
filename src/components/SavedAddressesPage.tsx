import React, { useState, useEffect } from "react";
import { 
  Home, 
  Briefcase, 
  Heart, 
  Plus, 
  Trash2, 
  Edit2, 
  Phone, 
  MapPin, 
  ChevronRight, 
  ArrowLeft,
  User, 
  LogOut, 
  CheckCircle2, 
  ShoppingBag, 
  Receipt,
  Building,
  Check,
  CreditCard,
  History,
  AlertTriangle
} from "lucide-react";

interface AddressItem {
  id: string;
  label: string; // Home, Work, Parents' House, etc.
  type: "home" | "work" | "other";
  name: string;
  addressLine: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}

interface SavedAddressesPageProps {
  userEmail?: string;
  userName?: string;
  userAvatar?: string;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

const DEFAULT_ADDRESSES: AddressItem[] = [
  {
    id: "1",
    label: "Home",
    type: "home",
    name: "Arjun Patel",
    addressLine: "45 Harvest Lane, Green Valley Sector 4",
    city: "Pune",
    state: "Maharashtra",
    zipCode: "411001",
    phone: "+91 98765 43210",
    isDefault: true
  },
  {
    id: "2",
    label: "Work",
    type: "work",
    name: "Arjun Patel",
    addressLine: "TechHub Towers, Suite 204, Outer Ring Road",
    city: "Pune",
    state: "Maharashtra",
    zipCode: "411045",
    phone: "+91 98765 43210",
    isDefault: false
  },
  {
    id: "3",
    label: "Parents' House",
    type: "other",
    name: "Meera Patel",
    addressLine: "12 Banyan Court, Riverside Colony",
    city: "Nashik",
    state: "Maharashtra",
    zipCode: "422003",
    phone: "+91 91234 56789",
    isDefault: false
  }
];

export default function SavedAddressesPage({
  userEmail,
  userName,
  userAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
}: SavedAddressesPageProps) {
  // Load addresses from local storage with pre-populated fallback
  const [addresses, setAddresses] = useState<AddressItem[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_saved_addresses");
      return saved ? JSON.parse(saved) : DEFAULT_ADDRESSES;
    } catch {
      return DEFAULT_ADDRESSES;
    }
  });

  // Sync state changes with localStorage
  useEffect(() => {
    try {
      localStorage.setItem("krishi_saved_addresses", JSON.stringify(addresses));
    } catch (e) {
      console.warn("Storage write error for addresses:", e);
    }
  }, [addresses]);

  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; label: string } | null>(null);

  const [formLabel, setFormLabel] = useState("");
  const [formType, setFormType] = useState<"home" | "work" | "other">("home");
  const [formName, setFormName] = useState("");
  const [formAddressLine, setFormAddressLine] = useState("");
  const [formCity, setFormCity] = useState("");
  const [formState, setFormState] = useState("");
  const [formZipCode, setFormZipCode] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formIsDefault, setFormIsDefault] = useState(false);

  // Open Form for Adding New Address
  const handleOpenAdd = () => {
    onNavigateTo("/user/saved-address/add-address");
  };

  // Open Form for Editing Existing Address
  const handleOpenEdit = (addr: AddressItem) => {
    setEditingAddressId(addr.id);
    setFormLabel(addr.label);
    setFormType(addr.type);
    setFormName(addr.name);
    setFormAddressLine(addr.addressLine);
    setFormCity(addr.city);
    setFormState(addr.state);
    setFormZipCode(addr.zipCode);
    setFormPhone(addr.phone);
    setFormIsDefault(addr.isDefault);
    setIsFormOpen(true);
  };

  // Confirm Delete
  const confirmDelete = () => {
    if (!deleteTarget) return;
    const { id, label } = deleteTarget;
    const updated = addresses.filter((item) => item.id !== id);
    
    // If deleted item was default, assign default state to first available
    if (updated.length > 0 && !updated.some((item) => item.isDefault)) {
      updated[0].isDefault = true;
    }
    
    setAddresses(updated);
    setDeleteTarget(null);
    setNotification(`Address "${label}" deleted successfully.`);
    setTimeout(() => setNotification(null), 3000);
  };

  // Set Address as Default
  const handleSetDefault = (id: string, label: string) => {
    const updated = addresses.map((item) => ({
      ...item,
      isDefault: item.id === id
    }));
    setAddresses(updated);
    setNotification(`"${label}" is now set as your default delivery address.`);
    setTimeout(() => setNotification(null), 3000);
  };

  // Save/Update Form Submit
  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formLabel.trim() || !formName.trim() || !formAddressLine.trim() || !formCity.trim() || !formState.trim() || !formPhone.trim()) {
      setNotification("Please fill in all required address fields.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    let updatedAddresses: AddressItem[] = [];

    if (editingAddressId) {
      // Edit mode
      updatedAddresses = addresses.map((addr) => {
        if (addr.id === editingAddressId) {
          return {
            ...addr,
            label: formLabel.trim(),
            type: formType,
            name: formName.trim(),
            addressLine: formAddressLine.trim(),
            city: formCity.trim(),
            state: formState.trim(),
            zipCode: formZipCode.trim(),
            phone: formPhone.trim(),
            isDefault: formIsDefault
          };
        }
        return addr;
      });
    } else {
      // Add mode
      const newAddr: AddressItem = {
        id: Date.now().toString(),
        label: formLabel.trim(),
        type: formType,
        name: formName.trim(),
        addressLine: formAddressLine.trim(),
        city: formCity.trim(),
        state: formState.trim(),
        zipCode: formZipCode.trim(),
        phone: formPhone.trim(),
        isDefault: formIsDefault || addresses.length === 0
      };
      updatedAddresses = [...addresses, newAddr];
    }

    // Force single default address
    if (formIsDefault) {
      updatedAddresses = updatedAddresses.map((addr) => ({
        ...addr,
        isDefault: editingAddressId ? addr.id === editingAddressId : addr.id === updatedAddresses[updatedAddresses.length - 1].id
      }));
    }

    setAddresses(updatedAddresses);
    setIsFormOpen(false);
    setNotification(editingAddressId ? "Address updated successfully!" : "New address added successfully!");
    setTimeout(() => setNotification(null), 3000);
  };

  // Return appropriate icon for address category
  const renderAddressIcon = (type: "home" | "work" | "other") => {
    switch (type) {
      case "home":
        return <Home className="h-5 w-5 text-primary" />;
      case "work":
        return <Briefcase className="h-5 w-5 text-primary" />;
      default:
        return <Heart className="h-5 w-5 text-primary" />;
    }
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
            className="text-on-surface-variant text-xs font-bold px-4 py-3 hover:bg-cream-high/50 rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left"
          >
            <Home className="h-4.5 w-4.5 text-primary shrink-0" /> Market Dashboard
          </button>
          
          <button 
            onClick={() => onNavigateTo("/user/profile")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left"
          >
            <User className="h-4.5 w-4.5 shrink-0 text-primary" /> Personal Info
          </button>

          <button 
            onClick={() => onNavigateTo("/user/saved-address")}
            className="bg-primary text-cream-lowest shadow-xs px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left"
          >
            <MapPin className="h-4.5 w-4.5 shrink-0 text-cream-lowest" /> Saved Addresses
          </button>

          <button 
            onClick={() => onNavigateTo("/user/payment-methods")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left"
          >
            <CreditCard className="h-4.5 w-4.5 shrink-0 text-primary" /> Payment Methods
          </button>

          <button 
            onClick={() => onNavigateTo("/user/order-history")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left"
          >
            <History className="h-4.5 w-4.5 shrink-0 text-primary" /> Order History
          </button>
        </nav>

        <div className="mt-auto px-4 pt-4 border-t border-outline-variant/30">
          <button 
            onClick={onSignOut}
            className="w-full text-left font-black text-xs uppercase tracking-widest text-red-600 px-4 py-3 hover:bg-red-50 rounded-xl transition-all flex items-center gap-3 cursor-pointer"
          >
            <LogOut className="h-4 w-4 text-red-600 shrink-0" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow bg-cream-base px-6 md:px-12 py-8 md:py-12">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          
          {/* Header Action Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-outline-variant/30">
            <div>
              <nav className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2.5">
                <button 
                  onClick={() => onNavigateTo("/user/profile")}
                  className="hover:text-primary transition-colors cursor-pointer"
                >
                  Account Settings
                </button>
                <ChevronRight className="h-3 w-3 text-outline" />
                <span className="text-primary font-black">Saved Addresses</span>
              </nav>
              <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-primary">Saved Addresses</h1>
              <p className="text-xs text-on-surface-variant font-medium mt-1">
                Manage your delivery locations for farm-fresh groceries.
              </p>
            </div>
            
            {!isFormOpen && (
              <button 
                onClick={handleOpenAdd}
                className="bg-primary text-cream-lowest font-serif text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full shadow-md hover:bg-primary-container transition-all flex items-center gap-2 active:scale-95 duration-150 cursor-pointer"
              >
                <Plus className="h-4 w-4" /> Add New Address
              </button>
            )}
          </div>

          {/* Inline Form Option Editor */}
          {isFormOpen && (
            <div className="bg-cream-lowest border border-outline-variant/40 rounded-2xl p-6 md:p-8 shadow-xs space-y-6">
              <h3 className="font-serif text-lg font-extrabold text-primary">
                {editingAddressId ? "Edit Saved Address" : "Add New Delivery Address"}
              </h3>
              
              <form onSubmit={handleSaveAddress} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* Address Label Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      Address Label / Name (e.g., Home, Work, Parents) *
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      placeholder="e.g. Home, Office, Cousin's Farm" 
                      type="text"
                      value={formLabel}
                      onChange={(e) => setFormLabel(e.target.value)}
                      required
                    />
                  </div>

                  {/* Icon Indicator category */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      Address Category Type
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => setFormType("home")}
                        className={`py-2 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          formType === "home" 
                            ? "bg-primary text-cream-lowest border-primary scale-[1.02] shadow-xs" 
                            : "bg-cream-low/10 text-on-surface-variant border-outline-variant/40 hover:bg-cream-high/50"
                        }`}
                      >
                        <Home className="h-4 w-4" /> Home
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormType("work")}
                        className={`py-2 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          formType === "work" 
                            ? "bg-primary text-cream-lowest border-primary scale-[1.02] shadow-xs" 
                            : "bg-cream-low/10 text-on-surface-variant border-outline-variant/40 hover:bg-cream-high/50"
                        }`}
                      >
                        <Briefcase className="h-4 w-4" /> Work
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormType("other")}
                        className={`py-2 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          formType === "other" 
                            ? "bg-primary text-cream-lowest border-primary scale-[1.02] shadow-xs" 
                            : "bg-cream-low/10 text-on-surface-variant border-outline-variant/40 hover:bg-cream-high/50"
                        }`}
                      >
                        <Heart className="h-4 w-4" /> Other
                      </button>
                    </div>
                  </div>

                  {/* Recipient Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      Recipient / Contact Person Name *
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      placeholder="e.g. Arjun Patel" 
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      required
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      Contact Phone Number *
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none animate-fade-in" 
                      placeholder="+91 XXXXX XXXXX" 
                      type="tel"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      required
                    />
                  </div>

                  {/* Full Street Address Line */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      Full Street Address (Building, Flat, Sector Lane details) *
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      placeholder="e.g. Suite 204, Outer Ring Road,Indiranagar Lane 2" 
                      type="text"
                      value={formAddressLine}
                      onChange={(e) => setFormAddressLine(e.target.value)}
                      required
                    />
                  </div>

                  {/* City */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      City *
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      placeholder="e.g. Pune" 
                      type="text"
                      value={formCity}
                      onChange={(e) => setFormCity(e.target.value)}
                      required
                    />
                  </div>

                  {/* State */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      State / Province *
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      placeholder="e.g. Maharashtra" 
                      type="text"
                      value={formState}
                      onChange={(e) => setFormState(e.target.value)}
                      required
                    />
                  </div>

                  {/* ZIP CODE */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      ZIP / Pin Code
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      placeholder="e.g. 411001" 
                      type="text"
                      value={formZipCode}
                      onChange={(e) => setFormZipCode(e.target.value)}
                    />
                  </div>

                  {/* Checkbox Default option */}
                  <div className="flex items-center gap-3 pt-4 select-none md:col-span-2">
                    <label className="relative flex items-center justify-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={formIsDefault} 
                        onChange={(e) => setFormIsDefault(e.target.checked)}
                        disabled={addresses.length === 0} // Must be default if only one is there
                        className="sr-only peer"
                      />
                      <div className="w-5 h-5 bg-cream-low/40 rounded-md border border-outline-variant/50 peer-checked:bg-primary peer-checked:border-primary transition-all flex items-center justify-center">
                        <Check className="h-3 w-3 text-cream-lowest scale-0 peer-checked:scale-100 transition-transform" />
                      </div>
                    </label>
                    <span className="text-xs font-semibold text-primary">Set as default delivery address</span>
                  </div>

                </div>

                {/* Form Action Controls */}
                <div className="pt-4 border-t border-outline-variant/20 flex justify-end gap-3 select-none">
                  <button 
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-6 py-2.5 border border-outline-variant/45 text-secondary hover:text-primary rounded-xl font-serif text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer hover:bg-cream-low/20"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-8 py-2.5 bg-primary text-cream-lowest hover:bg-primary-container rounded-xl font-serif text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Addresses Grid View OR Empty state representation */}
          {addresses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
              
              {addresses.map((item) => (
                <div 
                  key={item.id}
                  className={`bg-cream-lowest border rounded-2xl p-6 flex flex-col gap-4 transition-all relative group shadow-2xs ${
                    item.isDefault 
                      ? "border-primary ring-2 ring-primary/5" 
                      : "border-outline-variant/35 hover:border-primary/50"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        item.isDefault ? "bg-primary/10 text-primary" : "bg-cream-low/40 text-on-surface-variant"
                      }`}>
                        {renderAddressIcon(item.type)}
                      </div>
                      <span className="font-serif text-sm font-extrabold text-primary">{item.label}</span>
                      {item.isDefault && (
                        <span className="bg-[#fed3c7] text-[#795950] text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full">
                          Default
                        </span>
                      )}
                    </div>
                    
                    {/* Action buttons on Hover / desktop / general usage */}
                    <div className="flex gap-1.5 opacity-80 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenEdit(item)}
                        className="p-1.5 hover:bg-cream-high/50 text-primary rounded-lg transition-colors cursor-pointer border border-transparent hover:border-outline-variant/30" 
                        title="Edit address"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => setDeleteTarget({ id: item.id, label: item.label })}
                        className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-red-100" 
                        title="Delete address"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2.5 flex-grow">
                    <p className="font-bold text-xs text-primary">{item.name}</p>
                    <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
                      {item.addressLine}<br />
                      {item.city}, {item.state} {item.zipCode}
                    </p>
                    <div className="flex items-center gap-1.5 text-on-surface-variant text-xs font-semibold">
                      <Phone className="h-3.5 w-3.5 text-outline" />
                      <span>{item.phone}</span>
                    </div>
                  </div>

                  {!item.isDefault && (
                    <button 
                      onClick={() => handleSetDefault(item.id, item.label)}
                      className="text-primary hover:text-primary-container text-[11px] font-bold text-left hover:underline self-start cursor-pointer mt-2"
                    >
                      Set as default
                    </button>
                  )}
                </div>
              ))}

              {/* Box to quick append another address */}
              {!isFormOpen && (
                <div 
                  onClick={handleOpenAdd}
                  className="border-2 border-dashed border-outline-variant/40 hover:border-primary/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3.5 min-h-[180px] group cursor-pointer transition-all bg-cream-low/5 hover:bg-cream-low/20 shadow-2xs"
                >
                  <div className="w-11 h-11 rounded-full bg-cream-low/40 flex items-center justify-center group-hover:bg-[#c1ecd4]/50 transition-colors">
                    <MapPin className="h-5 w-5 text-on-surface-variant group-hover:text-primary transition-colors" />
                  </div>
                  <p className="font-serif text-xs font-black text-primary uppercase tracking-wider">
                    Add another delivery address
                  </p>
                </div>
              )}

            </div>
          ) : (
            // Custom requested Warm Empty State representation matching precisely
            <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-cream-lowest rounded-2xl border border-outline-variant/30 shadow-2xs animate-fade-in" id="empty-state">
              <div className="w-56 h-56 mb-6 relative overflow-hidden rounded-full border-4 border-cream-low shadow-sm bg-cream-low/10">
                <img 
                  alt="No addresses found empty road" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc-BuwE-bffLR3Ov237vxuDPoDv6vn9Zp0g2sjtrqqRo_AOSwyywSXBqXPIhlNgjdyHa3F2xu8weg4FBb7FKcsCgJmF14cMRSrrEYyAyBWG7WyiYOnp4Off1EmFCGRL8t2Nxt_zzFFWyOn_DD3iWuKyudEnCWkD7zOc9YOTBHjqWxcIj2af67eL9x6ZWQ7Z_YwLv7NkAXpWSrP5fPAwd9FXQXmU6WFcehRgWfNj4QZ4cFi0imKHbUyMA7-rpdWgg714jenSO_M8NBP" 
                />
              </div>
              <h3 className="font-serif text-lg font-extrabold text-primary mb-2">No saved addresses yet</h3>
              <p className="text-xs text-on-surface-variant font-medium max-w-sm mb-6 leading-relaxed">
                Add your first address to enjoy faster checkout and fresh delivery from local farms.
              </p>
              <button 
                onClick={handleOpenAdd}
                className="bg-primary text-cream-lowest font-serif text-xs font-black uppercase tracking-widest px-8 py-3.5 rounded-full shadow-md hover:bg-primary-container active:scale-95 transition-all cursor-pointer"
              >
                Add My First Address
              </button>
            </div>
          )}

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
            setNotification("Order receipt Tracker and history is displayed on direct user dashboard.");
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

      {/* Elegant Custom Deletion Confirmation Dialog Overlay (safe for sandboxed iframes) */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-[#012d1d]/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-cream-lowest max-w-sm w-full rounded-2xl border border-outline-variant/50 p-6 md:p-8 shadow-xl animate-fade-in space-y-5">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <h3 className="font-serif text-base font-extrabold text-primary">Delete Address</h3>
            </div>
            
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed animate-fade-in text-left">
              Are you sure you want to delete your <span className="font-bold text-primary">"{deleteTarget.label}"</span> address? This action cannot be undone.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-2.5 border border-outline-variant/45 text-secondary hover:text-primary rounded-xl font-serif text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer hover:bg-cream-low/20"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2.5 bg-red-600 text-cream-lowest hover:bg-red-700 rounded-xl font-serif text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95 text-center"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
