import React, { useState } from "react";
import { 
  ArrowLeft, Edit2, Check, X, Sprout, ShoppingBag, 
  Trash2, Plus, LayoutDashboard, Settings, ShoppingCart, Info, Sparkles,
  BarChart3, HelpCircle, LogOut
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, Farmer } from "../types";

interface MyProductsPageProps {
  userEmail: string;
  userName?: string;
  userAvatar?: string;
  productsList: Product[];
  onUpdateProduct: (updatedProduct: Product) => void;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

export default function MyProductsPage({
  userEmail,
  userName,
  userAvatar,
  productsList,
  onUpdateProduct,
  onNavigateTo,
  onSignOut,
  setNotification,
}: MyProductsPageProps) {
  const fullName = userName || "Rajesh Kumar";
  const avatarUrlState = userAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBeMnMxZZqwVTJVVu-lheqaAd7iLRcdslpA-nuuz2OM8NVoQyw5HCVuhm_APbJZenVs_zgYwznZ4Dy9xoJEPEGo2Xz6nlG20n9O0T1HmvirsxWgro1Ghx9ixJ4j70K03nMOkElSAejBYd37d9CssoY_Ce69I1_hvwAikVu_LlvJcFKQVVaqzWwB9ORaBN_13qn8_ibt_nyXOHyK1jx3uChrMdDnSS8j1cTlhUpDmlpNFVBn5ZH-eNzOTFhm4laQCMb5VBAiHky-oS8Z";

  // 1. Resolve farmer ID
  const getFarmerIdByEmail = (email: string): string => {
    const lowEmail = email.toLowerCase();
    if (lowEmail.includes("sunita")) return "sunita";
    if (lowEmail.includes("harpreet")) return "harpreet";
    // Default/fallback to ramesh so that Rajesh/Ramesh can see products
    return "ramesh";
  };

  const farmerId = getFarmerIdByEmail(userEmail);

  // 2. Filter products belonging to this farmer
  const myProductsList = productsList.filter(p => p.farmerId === farmerId);

  // States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Edit form states
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState(0);
  const [editUnit, setEditUnit] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImageUrl, setEditImageUrl] = useState("");
  const [editInStock, setEditInStock] = useState(true);
  const [editIsOrganic, setEditIsOrganic] = useState(false);

  // When a product is clicked, show its details
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsEditing(false);
  };

  // Turn edit mode ON
  const handleStartEdit = (product: Product) => {
    setEditName(product.name);
    setEditPrice(product.price);
    setEditUnit(product.unit);
    setEditCategory(product.category);
    setEditDescription(product.description);
    setEditImageUrl(product.imageUrl);
    setEditInStock(product.inStock);
    setEditIsOrganic(!!product.isOrganic);
    setIsEditing(true);
  };

  // Save changes
  const handleSaveChanges = (e: React.FormEvent) => {
    if (!selectedProduct) return;
    e.preventDefault();

    if (!editName.trim()) {
      setNotification("Product Name cannot be empty.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    if (editPrice <= 0) {
      setNotification("Please enter a valid price greater than 0.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    const updated: Product = {
      ...selectedProduct,
      name: editName.trim(),
      price: editPrice,
      unit: editUnit.trim() || "kg",
      category: editCategory,
      description: editDescription.trim(),
      imageUrl: editImageUrl.trim(),
      inStock: editInStock,
      isOrganic: editIsOrganic,
    };

    onUpdateProduct(updated);
    setSelectedProduct(updated);
    setIsEditing(false);
    setNotification(`"${updated.name}" updated successfully!`);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] font-sans text-[#1b1c19] pb-24">
      {/* Top Breadcrumb Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 pb-2 text-left">
        <button
          onClick={() => {
            if (selectedProduct) {
              setSelectedProduct(null);
              setIsEditing(false);
            } else {
              onNavigateTo("/user/farmer/profile-settings");
            }
          }}
          className="flex items-center gap-2 text-[#012d1d] hover:text-[#1b4332] text-xs font-black uppercase tracking-wider cursor-pointer transition-all hover:-translate-x-1"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" /> 
          {selectedProduct ? "Back to My Crops" : "Back to Settings"}
        </button>
      </div>

      <div className="flex max-w-7xl mx-auto px-4 md:px-12 gap-8">
        {/* Desktop Side Navigation Rail */}
        <aside className="w-64 hidden lg:flex flex-col py-6 pr-6 shrink-0 border-r border-[#c1c8c2] space-y-6 text-left">
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-2 bg-[#f0eee9] rounded-xl border border-[#c1c8c2]/50">
              <img 
                src={avatarUrlState} 
                alt="Farmer" 
                className="w-10 h-10 rounded-full border-2 border-[#1b4332] object-cover shrink-0" 
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#012d1d] truncate">{fullName}</p>
                <span className="text-[10px] text-emerald-800 font-extrabold uppercase tracking-widest">
                  Verified Producer
                </span>
              </div>
            </div>

            <nav className="flex flex-col gap-1">
              <button 
                onClick={() => onNavigateTo("/")}
                className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors text-left cursor-pointer w-full"
              >
                <LayoutDashboard className="h-4 w-4 text-[#717973]" /> Dashboard
              </button>
              <button 
                className="flex items-center gap-3 bg-[#1b4332] text-white px-3.5 py-3 rounded-xl text-xs font-bold tracking-wide text-left cursor-default shadow-xs w-full"
              >
                <Sprout className="h-4 w-4 text-white" /> My Produce
              </button>
              <button 
                onClick={() => onNavigateTo("/user/farmer/orders")}
                className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors text-left cursor-pointer w-full"
              >
                <ShoppingBag className="h-4 w-4 text-[#717973]" /> Orders
              </button>
              <button 
                onClick={() => onNavigateTo("/user/farmer/analytics")}
                className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors text-left cursor-pointer w-full"
              >
                <BarChart3 className="h-4 w-4 text-[#717973]" /> Analytics
              </button>
              <button 
                onClick={() => onNavigateTo("/user/farmer/profile-settings")}
                className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors text-left cursor-pointer w-full"
              >
                <Settings className="h-4 w-4 text-[#717973]" /> Settings
              </button>
            </nav>
          </div>

          <button 
            onClick={() => onNavigateTo("/user/farmer/add-crop")}
            className="mt-4 w-full py-2.5 bg-[#012d1d] text-white hover:bg-[#1b4332] text-2xs font-extrabold uppercase tracking-widest rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 stroke-[3]" /> Add New Crop
          </button>

          <div className="pt-6 border-t border-[#c1c8c2]/60 flex flex-col gap-1">
            <button 
              onClick={() => {
                setNotification("Cooperative support hotline: 1800-KRISHI-HELP");
                setTimeout(() => setNotification(null), 4000);
              }}
              className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left cursor-pointer"
            >
              <HelpCircle className="h-4 w-4 text-[#717973]" /> Help Center
            </button>
            <button 
              onClick={() => {
                onSignOut();
                onNavigateTo("/");
              }}
              className="flex items-center gap-3 text-red-600 hover:bg-red-50/50 px-3.5 py-2.5 rounded-xl text-xs font-bold text-left cursor-pointer"
            >
              <LogOut className="h-4 w-4 text-red-500" /> Logout
            </button>
          </div>
        </aside>

        {/* Main Scrolling Form Content Area */}
        <main className="flex-grow py-6 text-left">
          
          <AnimatePresence mode="wait">
            {!selectedProduct ? (
              // ================= LIST VIEW =================
              <motion.div
                key="list-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-[#012d1d] tracking-tight mb-2">
                    My Fresh Crops
                  </h2>
                  <p className="text-sm text-[#717973] font-medium max-w-2xl">
                    View, manage, edit, and update the catalog items currently linked to your cooperative farm.
                  </p>
                </div>

                {myProductsList.length === 0 ? (
                  <div className="bg-white border border-[#c1c8c2] p-12 text-center rounded-[24px] shadow-xs space-y-4">
                    <div className="h-12 w-12 rounded-full bg-emerald-50 text-[#1b4332] flex items-center justify-center mx-auto">
                      <Sprout className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-bold text-[#012d1d]">No crops cataloged yet</h3>
                      <p className="text-xs text-[#717973]">You haven't listed any crops for sale in this account yet.</p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
                    {myProductsList.map((product) => (
                      <div 
                        key={product.id}
                        onClick={() => handleProductClick(product)}
                        className="bg-white border border-[#c1c8c2] rounded-[24px] overflow-hidden shadow-2xs hover:shadow-xs transition-shadow cursor-pointer flex flex-col md:flex-row h-full group"
                      >
                        <div className="w-full md:w-40 h-40 shrink-0 relative bg-[#f0eee9]">
                          <img 
                            src={product.imageUrl} 
                            alt={product.name} 
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                          {product.isOrganic && (
                            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-emerald-800 text-white text-[9px] font-black uppercase tracking-widest rounded-md">
                              Organic
                            </span>
                          )}
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-[#1b1c19]/40 backdrop-blur-2xs flex items-center justify-center">
                              <span className="px-2.5 py-1 bg-[#b91c1c] text-white text-[10px] font-extrabold uppercase rounded-lg">
                                Out of Stock
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="p-5 flex-grow flex flex-col justify-between">
                          <div className="space-y-1">
                            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#717973]">
                              {product.category}
                            </span>
                            <h3 className="font-serif text-lg md:text-xl font-bold text-[#012d1d] group-hover:text-[#1b4332] transition-colors leading-snug">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#717973] line-clamp-2 leading-relaxed">
                              {product.description}
                            </p>
                          </div>

                          <div className="flex justify-between items-center pt-4 border-t border-[#c1c8c2]/30 mt-3">
                            <div>
                              <span className="text-xs text-[#717973] font-medium">Price: </span>
                              <span className="font-serif text-base font-extrabold text-[#012d1d]">
                                ₹{product.price}
                              </span>
                              <span className="text-xs text-[#717973]"> / {product.unit}</span>
                            </div>
                            <span className="text-2xs font-extrabold uppercase tracking-wider text-[#012d1d] group-hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                              Manage <Edit2 className="h-3 w-3 stroke-[2.5]" />
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              // ================= DETAILS OR EDIT VIEW =================
              <motion.div
                key="details-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12"
              >
                {/* Visual Left Column */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white border border-[#c1c8c2] p-2 rounded-[28px] shadow-sm relative overflow-hidden aspect-video sm:aspect-square">
                    <img 
                      src={selectedProduct.imageUrl} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover rounded-[20px]"
                      referrerPolicy="no-referrer"
                    />
                    {selectedProduct.isOrganic && (
                      <span className="absolute top-5 left-5 px-3 py-1 bg-emerald-800 text-white text-2xs font-black uppercase tracking-widest rounded-md">
                        Organic Cert
                      </span>
                    )}
                  </div>

                  {/* Stock Status Indicator Box */}
                  <div className={`p-4 rounded-2xl border flex items-center gap-3.5 ${
                    selectedProduct.inStock 
                      ? "bg-emerald-50/50 border-emerald-200/60 text-[#1b4332]" 
                      : "bg-red-50/50 border-red-200/60 text-red-800"
                  }`}>
                    <div className={`p-2 rounded-xl shrink-0 ${
                      selectedProduct.inStock ? "bg-emerald-100" : "bg-red-100"
                    }`}>
                      <Sprout className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider">Inventory Status</h4>
                      <p className="text-xs font-bold mt-0.5">
                        {selectedProduct.inStock ? "Active & currently listed in co-op harvest" : "Temporarily unavailable"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Info and Form Right Column */}
                <div className="lg:col-span-7">
                  {!isEditing ? (
                    // 1. READ ONLY DETAILS SCREEN
                    <div className="bg-[#faf8f5] border border-[#c1c8c2] p-6 rounded-[24px] shadow-2xs space-y-6">
                      <div className="bg-white border border-[#c1c8c2] p-4 rounded-xl flex items-center justify-between shadow-2xs">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-[#eae8e3] rounded-xl text-[#012d1d]">
                            <Sprout className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-serif text-md font-extrabold text-[#012d1d]">Crop Details</h3>
                            <p className="text-[10px] text-[#717973] uppercase tracking-wider font-extrabold">
                              {selectedProduct.category}
                            </p>
                          </div>
                        </div>

                        {/* Pencil Edit Icon Button */}
                        <button
                          onClick={() => handleStartEdit(selectedProduct)}
                          className="p-2 bg-emerald-800 hover:bg-[#1b4332] text-white rounded-xl cursor-pointer active:scale-95 transition-all shadow-md flex items-center gap-1 text-xs font-bold"
                          title="Edit Product"
                        >
                          <Edit2 className="h-4 w-4" /> Edit Crop
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div className="text-left">
                          <span className="text-[10px] font-extrabold tracking-widest text-[#717973] uppercase block">Product Name</span>
                          <h1 className="font-serif text-2xl md:text-3.5xl font-extrabold text-[#012d1d] tracking-tight mt-0.5">
                            {selectedProduct.name}
                          </h1>
                        </div>

                        <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#c1c8c2]/50 text-left">
                          <div>
                            <span className="text-[10px] font-extrabold tracking-widest text-[#717973] uppercase block">Price Rate</span>
                            <span className="font-serif text-2xl font-black text-[#012d1d] mt-1 block">
                              ₹{selectedProduct.price}
                              <span className="text-sm text-[#717973] font-normal italic"> / {selectedProduct.unit}</span>
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] font-extrabold tracking-widest text-[#717973] uppercase block">Rating Score</span>
                            <span className="font-serif text-2xl font-black text-[#012d1d] mt-1 block flex items-center gap-1.5">
                              ★ {selectedProduct.rating || 4.8}
                              <span className="text-xs text-[#717973] font-normal italic">(Co-op feedback)</span>
                            </span>
                          </div>
                        </div>

                        <div className="text-left space-y-1">
                          <span className="text-[10px] font-extrabold tracking-widest text-[#717973] uppercase block">Co-op Harvest Description</span>
                          <p className="text-xs text-[#414844] font-medium leading-relaxed">
                            {selectedProduct.description}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#c1c8c2]/45 flex justify-end">
                        <button
                          onClick={() => setSelectedProduct(null)}
                          className="px-5 py-2.5 bg-[#eae8e3] hover:bg-[#e2e0da] text-[#012d1d] text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer"
                        >
                          Return to Crops List
                        </button>
                      </div>
                    </div>
                  ) : (
                    // 2. INTERACTIVE EDIT FORM SCREEN WITH PENCIL
                    <form 
                      onSubmit={handleSaveChanges}
                      className="bg-[#faf8f5] border border-[#c1c8c2] p-6 rounded-[24px] shadow-2xs space-y-6"
                    >
                      <div className="bg-white border border-[#c1c8c2] p-4 rounded-xl flex items-center justify-between shadow-2xs text-left">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-emerald-800 text-white rounded-xl">
                            <Edit2 className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-serif text-base font-extrabold text-[#012d1d]">Edit Crop Catalog Entry</h3>
                            <p className="text-[10px] text-[#717973] font-extrabold uppercase tracking-wider">Modify fields below</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="p-1.5 text-[#717973] hover:text-[#012d1d]"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        {/* Crop Name */}
                        <div className="flex flex-col gap-1.5 text-left">
                          <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                            Crop Name
                          </label>
                          <input 
                            type="text" 
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                            placeholder="e.g. Organic Tomatoes"
                          />
                        </div>

                        {/* Price rate and Unit */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5 text-left">
                            <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                              Price Rate (₹)
                            </label>
                            <input 
                              type="number" 
                              value={editPrice}
                              onChange={(e) => setEditPrice(Number(e.target.value))}
                              className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                              placeholder="e.g. 50"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5 text-left">
                            <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                              Measurement Unit
                            </label>
                            <input 
                              type="text" 
                              value={editUnit}
                              onChange={(e) => setEditUnit(e.target.value)}
                              className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                              placeholder="e.g. kg, L, dozen, bundle"
                            />
                          </div>
                        </div>

                        {/* Image URL & Category */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5 text-left">
                            <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                              Category
                            </label>
                            <select
                              value={editCategory}
                              onChange={(e) => setEditCategory(e.target.value)}
                              className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs cursor-pointer"
                            >
                              <option value="vegetables">Vegetables</option>
                              <option value="fruits">Fruits</option>
                              <option value="dairy">Dairy</option>
                              <option value="grains">Grains</option>
                            </select>
                          </div>
                          <div className="flex flex-col gap-1.5 text-left">
                            <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                              Image URL
                            </label>
                            <input 
                              type="text" 
                              value={editImageUrl}
                              onChange={(e) => setEditImageUrl(e.target.value)}
                              className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                              placeholder="Image web address"
                            />
                          </div>
                        </div>

                        {/* Description */}
                        <div className="flex flex-col gap-1.5 text-left">
                          <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                            Co-op Description
                          </label>
                          <textarea 
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            rows={3}
                            className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs resize-none"
                            placeholder="Write natural harvest notes or directions"
                          />
                        </div>

                        {/* Status Toggles: Organic & In Stock */}
                        <div className="grid grid-cols-2 gap-4 pt-2">
                          <label className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-[#c1c8c2] cursor-pointer select-none text-left">
                            <input 
                              type="checkbox" 
                              checked={editInStock}
                              onChange={(e) => setEditInStock(e.target.checked)}
                              className="rounded border-[#c1c8c2] text-emerald-800 focus:ring-opacity-40"
                            />
                            <div>
                              <p className="text-2xs font-extrabold uppercase text-[#1b1c19]">In Stock</p>
                              <p className="text-[10px] text-[#717973] font-medium mt-0.5">Listed for order</p>
                            </div>
                          </label>

                          <label className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-[#c1c8c2] cursor-pointer select-none text-left">
                            <input 
                              type="checkbox" 
                              checked={editIsOrganic}
                              onChange={(e) => setEditIsOrganic(e.target.checked)}
                              className="rounded border-[#c1c8c2] text-emerald-800 focus:ring-opacity-40"
                            />
                            <div>
                              <p className="text-2xs font-extrabold uppercase text-[#1b1c19]">Certified Organic</p>
                              <p className="text-[10px] text-[#717973] font-medium mt-0.5">NPOP Compliant</p>
                            </div>
                          </label>
                        </div>
                      </div>

                      {/* Cancel + Save Buttons */}
                      <div className="flex justify-end gap-2.5 pt-4 border-t border-[#c1c8c2]/50">
                        <button 
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="px-4 py-2 bg-[#eae8e3] hover:bg-[#e2e0da] text-[#012d1d] text-xs font-bold rounded-xl cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button 
                          type="submit"
                          className="px-5 py-2 bg-[#012d1d] text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-[#1b4332] shadow-sm flex items-center gap-1"
                        >
                          <Check className="h-4 w-4" /> Save Changes
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </main>
      </div>

      {/* Floating Bottom Navigator matches aesthetics and layout exactly */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#c1c8c2] flex justify-around py-2.5 z-40 shadow-lg">
        <button 
          onClick={() => onNavigateTo("/")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer text-center"
        >
          <LayoutDashboard className="h-5 w-5" />
          <span className="text-[9px] font-bold">Home</span>
        </button>
        <button 
          className="flex flex-col items-center gap-1 text-[#012d1d] cursor-default text-center"
        >
          <Sprout className="h-5 w-5" />
          <span className="text-[9px] font-black">Crops</span>
        </button>
        <div className="relative -top-4">
          <button 
            onClick={() => onNavigateTo("/user/farmer/add-crop")}
            className="bg-[#012d1d] hover:bg-[#1b4332] text-white p-3 rounded-full shadow-md flex items-center justify-center cursor-pointer"
          >
            <Plus className="h-5 w-5 stroke-[2.5]" />
          </button>
        </div>
        <button 
          onClick={() => onNavigateTo("/user/farmer/orders")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer text-center"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-[9px] font-bold">Orders</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/user/farmer/profile-settings")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer text-center"
        >
          <Settings className="h-5 w-5" />
          <span className="text-[9px] font-bold">Settings</span>
        </button>
      </nav>
    </div>
  );
}
