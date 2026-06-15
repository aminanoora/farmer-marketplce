import React, { useState } from "react";
import { 
  ArrowLeft, Edit2, Check, X, Sprout, ShoppingBag, Plus, 
  LayoutDashboard, Settings, BarChart3, HelpCircle, LogOut, 
  ChevronRight, Package, Coins, FileText, Calendar, Camera, 
  Leaf, ShieldCheck, Award, Upload, Briefcase, Trash2, Send, 
  Bold, Italic, List, Link, Info, Bell, Search, Menu
} from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";

interface AddCropPageProps {
  userEmail: string;
  userName?: string;
  userAvatar?: string;
  onAddProduct: (newProduct: Product) => void;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

export default function AddCropPage({
  userEmail,
  userName,
  userAvatar,
  onAddProduct,
  onNavigateTo,
  onSignOut,
  setNotification,
}: AddCropPageProps) {
  const fullName = userName || "Rajesh Kumar";
  const avatarUrlState = userAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBeMnMxZZqwVTJVVu-lheqaAd7iLRcdslpA-nuuz2OM8NVoQyw5HCVuhm_APbJZenVs_zgYwznZ4Dy9xoJEPEGo2Xz6nlG20n9O0T1HmvirsxWgro1Ghx9ixJ4j70K03nMOkElSAejBYd37d9CssoY_Ce69I1_hvwAikVu_LlvJcFKQVVaqzWwB9ORaBN_13qn8_ibt_nyXOHyK1jx3uChrMdDnSS8j1cTlhUpDmlpNFVBn5ZH-eNzOTFhm4laQCMb5VBAiHky-oS8Z";

  // Form States
  const [cropName, setCropName] = useState("");
  const [variety, setVariety] = useState("");
  const [category, setCategory] = useState("grains");
  const [tagline, setTagline] = useState("");
  
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("Kg");
  const [moq, setMoq] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");

  const [harvestDate, setHarvestDate] = useState("");
  const [shelfLife, setShelfLife] = useState("");
  const [storage, setStorage] = useState("");

  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=600");
  const [isOrganic, setIsOrganic] = useState(false);
  const [isFssai, setIsFssai] = useState(true);
  const [isExport, setIsExport] = useState(false);

  // File uploading mock state
  const [isUploading, setIsUploading] = useState(false);

  // Resolve farmer ID based on email (compatible with the rest of the app)
  const getFarmerIdByEmail = (email: string): string => {
    const lowEmail = email.toLowerCase();
    if (lowEmail.includes("sunita")) return "sunita";
    if (lowEmail.includes("harpreet")) return "harpreet";
    return "ramesh"; // default/main fallback
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
        setIsUploading(false);
        setNotification("Image loaded successfully!");
        setTimeout(() => setNotification(null), 2500);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();

    if (!cropName.trim()) {
      setNotification("Please specify a Crop Name.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    const priceNum = Number(price);
    if (!price || isNaN(priceNum) || priceNum <= 0) {
      setNotification("Please specify a valid price per unit.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    const mUnit = unit.toLowerCase();
    const resolvedFarmerId = getFarmerIdByEmail(userEmail);

    // Build the hybrid tags array
    const computedTags: string[] = [];
    if (variety.trim()) computedTags.push(variety.trim());
    if (isOrganic) computedTags.push("Organic");
    if (isFssai) computedTags.push("FSSAI certified");
    if (isExport) computedTags.push("Export quality");
    if (tagline.trim()) computedTags.push(tagline.trim());

    // Fallback labels if other values empty
    const descText = description.trim() || `Harvest Date: ${harvestDate || "N/A"}. Storage notes: ${storage || "Cool dry place"}.`;

    const newProduct: Product = {
      id: `crop_${Date.now()}`,
      name: cropName.trim(),
      price: priceNum,
      unit: mUnit,
      category: category,
      imageUrl: imageUrl,
      farmerId: resolvedFarmerId,
      tags: computedTags,
      inStock: Number(stock) > 0 || stock === "" ? true : false,
      isOrganic: isOrganic,
      isNearby: true,
      isNew: true,
      rating: 4.8,
      description: descText
    };

    onAddProduct(newProduct);
    setNotification(`Successfully published crop listing "${newProduct.name}"!`);
    
    // Redirect back to my produce page
    setTimeout(() => {
      setNotification(null);
      onNavigateTo("/user/farmer/my-products");
    }, 2500);
  };

  const handleSaveDraft = () => {
    setNotification("Listing saved to drafts locally.");
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] font-sans text-[#1b1c19] pb-24">
      {/* Top Breadcrumb Header Row for Application Return */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 pb-2 text-left">
        <button
          onClick={() => onNavigateTo("/user/farmer/my-products")}
          className="flex items-center gap-2 text-[#012d1d] hover:text-[#1b4332] text-xs font-black uppercase tracking-wider cursor-pointer transition-all hover:-translate-x-1"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" /> RETURN TO MY PRODUCE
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
                onClick={() => onNavigateTo("/user/farmer/my-products")}
                className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors text-left cursor-pointer w-full"
              >
                <Sprout className="h-4 w-4 text-[#717973]" /> My Produce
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
            className="mt-4 w-full py-2.5 bg-[#1b4332] text-white text-2xs font-extrabold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs cursor-default"
          >
            <Plus className="h-3.5 w-3.5 stroke-[3]" /> Add New Crop
          </button>

          <div className="pt-6 border-t border-[#c1c8c2]/60 flex flex-col gap-1">
            <button 
              onClick={() => {
                setNotification("Cooperative support hotline: 1800-KRISHI-HELP");
                setTimeout(() => setNotification(null), 4000);
              }}
              className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left cursor-pointer w-full"
            >
              <HelpCircle className="h-4 w-4 text-[#717973]" /> Help Center
            </button>
            <button 
              onClick={() => {
                onSignOut();
                onNavigateTo("/");
              }}
              className="flex items-center gap-3 text-red-600 hover:bg-red-50/50 px-3.5 py-2.5 rounded-xl text-xs font-bold text-left cursor-pointer w-full"
            >
              <LogOut className="h-4 w-4 text-red-500" /> Logout
            </button>
          </div>
        </aside>

        {/* Main Scrolling Form Content Area */}
        <main className="flex-grow py-6 text-left">
          {/* Main Title Section */}
          <header className="mb-8">
            <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-[#012d1d] tracking-tight mb-2">
              New Crop Listing
            </h2>
            <p className="text-sm md:text-base text-[#414844] font-medium">
              Fill in the details to publish your produce to the marketplace.
            </p>
          </header>

          <form onSubmit={handlePublish} className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
              
              {/* Left Column: Main Data */}
              <div className="lg:col-span-8 flex flex-col gap-8">
                
                {/* Section 1: Basic Information */}
                <div className="bg-white border border-[#e4e2dd] hover:border-[#c1c8c2] hover:shadow-[0_4px_12px_rgba(119,87,77,0.08)] transition-all rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6 border-b border-[#c1c8c2]/50 pb-4">
                    <div className="bg-emerald-100 p-2 rounded-lg text-[#012d1d]">
                      <Package className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#012d1d]">Product Details</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label htmlFor="crop_name" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Crop Name</label>
                      <input 
                        id="crop_name" 
                        required
                        value={cropName}
                        onChange={(e) => setCropName(e.target.value)}
                        placeholder="e.g. Basmati Rice" 
                        type="text"
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2.5 w-full focus:outline-none focus:ring-1 focus:ring-[#3f6653] focus:border-[#3f6653]"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="variety" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Variety / Hybrid</label>
                      <input 
                        id="variety" 
                        value={variety}
                        onChange={(e) => setVariety(e.target.value)}
                        placeholder="e.g. Pusa 1121" 
                        type="text"
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2.5 w-full focus:outline-none focus:ring-1 focus:ring-[#3f6653] focus:border-[#3f6653]"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="category" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Market Category</label>
                      <select 
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2.5 w-full bg-white focus:outline-none focus:ring-1 focus:ring-[#3f6653] focus:border-[#3f6653] cursor-pointer"
                      >
                        <option value="grains">Grains & Cereals</option>
                        <option value="vegetables">Vegetables</option>
                        <option value="fruits">Fruits</option>
                        <option value="pulses">Pulses</option>
                        <option value="spices">Spices</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="tagline" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Short Highlight / Tagline</label>
                      <input 
                        id="tagline" 
                        value={tagline}
                        onChange={(e) => setTagline(e.target.value)}
                        placeholder="e.g. Naturally grown, aged for 2 years" 
                        type="text"
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2.5 w-full focus:outline-none focus:ring-1 focus:ring-[#3f6653] focus:border-[#3f6653]"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Pricing & Inventory */}
                <div className="bg-white border border-[#e4e2dd] hover:border-[#c1c8c2] hover:shadow-[0_4px_12px_rgba(119,87,77,0.08)] transition-all rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6 border-b border-[#c1c8c2]/50 pb-4">
                    <div className="bg-emerald-100 p-2 rounded-lg text-[#012d1d]">
                      <Coins className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#012d1d]">Pricing & Inventory</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="price" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Price per Unit (₹)</label>
                      <div className="flex">
                        <input 
                          id="price" 
                          required
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          placeholder="0.00" 
                          type="number"
                          className="rounded-l-lg rounded-r-none border border-[#c1c8c2] border-r-0 px-3 py-2.5 w-full focus:outline-none focus:ring-1 focus:ring-[#3f6653]"
                        />
                        <select 
                          value={unit} 
                          onChange={(e) => setUnit(e.target.value)}
                          className="rounded-r-lg rounded-l-none w-28 bg-[#f5f3ee] border border-[#c1c8c2] px-2 py-2 text-xs font-bold cursor-pointer focus:outline-none"
                        >
                          <option value="Kg">Kg</option>
                          <option value="Quintal">Quintal</option>
                          <option value="Ton">Ton</option>
                          <option value="Box">Box</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="moq" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Min. Order (MOQ)</label>
                      <input 
                        id="moq" 
                        value={moq}
                        onChange={(e) => setMoq(e.target.value)}
                        placeholder="Qty" 
                        type="number"
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2.5 w-full focus:outline-none focus:ring-1 focus:ring-[#3f6653]"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="stock" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Available Stock</label>
                      <input 
                        id="stock" 
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        placeholder="Total Qty" 
                        type="number"
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2.5 w-full focus:outline-none focus:ring-1 focus:ring-[#3f6653]"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 3: Description */}
                <div className="bg-white border border-[#e4e2dd] hover:border-[#c1c8c2] hover:shadow-[0_4px_12px_rgba(119,87,77,0.08)] transition-all rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6 border-b border-[#c1c8c2]/50 pb-4">
                    <div className="bg-emerald-100 p-2 rounded-lg text-[#012d1d]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#012d1d]">Full Description</h3>
                  </div>

                  <div className="bg-white rounded-lg overflow-hidden border border-[#c1c8c2]">
                    <div className="bg-[#f5f3ee] p-1.5 flex gap-1 border-b border-[#c1c8c2]">
                      <button type="button" className="p-1.5 hover:bg-[#e4e2dd] rounded text-[#414844]" title="Bold">
                        <Bold className="h-4 w-4" />
                      </button>
                      <button type="button" className="p-1.5 hover:bg-[#e4e2dd] rounded text-[#414844]" title="Italic">
                        <Italic className="h-4 w-4" />
                      </button>
                      <button type="button" className="p-1.5 hover:bg-[#e4e2dd] rounded text-[#414844]" title="Bullet List">
                        <List className="h-4 w-4" />
                      </button>
                      <div className="w-px bg-[#c1c8c2] mx-1 self-stretch"></div>
                      <button type="button" className="p-1.5 hover:bg-[#e4e2dd] rounded text-[#414844]" title="Hyperlink">
                        <Link className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <textarea 
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Detail your farming practices, soil quality, irrigation methods, and any unique characteristics of this harvest..." 
                      rows={8}
                      className="border-none focus:ring-0 focus:outline-none w-full p-4 text-sm bg-white"
                    />
                  </div>
                </div>

              </div>

              {/* Right Column: Sidebar */}
              <div className="lg:col-span-4 flex flex-col gap-8">
                
                {/* Harvest Timeline */}
                <div className="bg-white border border-[#e4e2dd] hover:border-[#c1c8c2] hover:shadow-[0_4px_12px_rgba(119,87,77,0.08)] transition-all rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Calendar className="h-5 w-5 text-[#012d1d]" />
                    <h3 className="text-2xs font-extrabold text-[#012d1d] uppercase tracking-wider">Harvest Timeline</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="harvest_date" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Harvest Date</label>
                      <input 
                        id="harvest_date" 
                        value={harvestDate}
                        onChange={(e) => setHarvestDate(e.target.value)}
                        type="date"
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2 w-full focus:outline-none"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="shelf_life" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Estimated Shelf Life</label>
                      <input 
                        id="shelf_life" 
                        value={shelfLife}
                        onChange={(e) => setShelfLife(e.target.value)}
                        placeholder="e.g. 6 Months" 
                        type="text"
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2 w-full focus:outline-none"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="storage" className="text-2xs font-extrabold text-[#414844] uppercase tracking-wider mb-2 block">Storage Recommendations</label>
                      <input 
                        id="storage" 
                        value={storage}
                        onChange={(e) => setStorage(e.target.value)}
                        placeholder="e.g. Dry, Cool place" 
                        type="text"
                        className="border border-[#c1c8c2] rounded-lg px-3 py-2 w-full focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Crop Media */}
                <div className="bg-white border border-[#e4e2dd] hover:border-[#c1c8c2] hover:shadow-[0_4px_12px_rgba(119,87,77,0.08)] transition-all rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Camera className="h-5 w-5 text-[#012d1d]" />
                    <h3 className="text-2xs font-extrabold text-[#012d1d] uppercase tracking-wider">Crop Media</h3>
                  </div>

                  {imageUrl ? (
                    <div className="relative rounded-xl overflow-hidden border border-[#c1c8c2] bg-gray-50 aspect-square group">
                      <img src={imageUrl} alt="Crop Preview" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity gap-2.5">
                        <label className="p-2.5 bg-white cursor-pointer rounded-lg hover:scale-105 transition-all text-[#012d1d] font-bold text-xs shadow-md">
                          Change
                          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                        <button 
                          type="button" 
                          onClick={() => setImageUrl("")}
                          className="p-2.5 bg-red-600 rounded-lg text-white hover:scale-105 transition-all text-xs font-bold shadow-md"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="border-2 border-dashed border-[#c1c8c2] rounded-xl flex flex-col items-center justify-center p-6 bg-[#fbf9f4] hover:bg-[#f5f3ee] cursor-pointer transition-all aspect-square text-center group">
                      <Upload className="h-10 w-10 text-[#717973] group-hover:text-[#012d1d] mb-2 transition-colors" />
                      <p className="text-xs font-bold text-[#414844]">Drop photos here or click to browse</p>
                      <p className="text-[10px] text-[#717973] mt-1">Up to 5 images (Max 10MB each)</p>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  )}
                </div>

                {/* Certifications (Quality Badges) */}
                <div className="bg-white border border-[#e4e2dd] hover:border-[#c1c8c2] hover:shadow-[0_4px_12px_rgba(119,87,77,0.08)] transition-all rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Award className="h-5 w-5 text-[#012d1d]" />
                    <h3 className="text-2xs font-extrabold text-[#012d1d] uppercase tracking-wider">Certifications</h3>
                  </div>

                  <div className="space-y-4">
                    {/* Organic */}
                    <div className="flex items-center justify-between p-4 bg-[#f5f3ee] rounded-lg border border-[#c1c8c2]/50">
                      <div className="flex items-center gap-3">
                        <Leaf className="h-5 w-5 text-[#1b4332]" />
                        <div>
                          <p className="text-xs font-bold text-[#012d1d]">Organic</p>
                          <p className="text-[10px] text-[#717973] font-medium">Chemical-free</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={isOrganic}
                          onChange={(e) => setIsOrganic(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#012d1d]"></div>
                      </label>
                    </div>

                    {/* FSSAI */}
                    <div className="flex items-center justify-between p-4 bg-[#f5f3ee] rounded-lg border border-[#c1c8c2]/50">
                      <div className="flex items-center gap-3">
                        <ShieldCheck className="h-5 w-5 text-[#012d1d]" />
                        <div>
                          <p className="text-xs font-bold text-[#012d1d]">FSSAI Approved</p>
                          <p className="text-[10px] text-[#717973] font-medium">Food Safety verified</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={isFssai}
                          onChange={(e) => setIsFssai(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#012d1d]"></div>
                      </label>
                    </div>

                    {/* Export Quality */}
                    <div className="flex items-center justify-between p-4 bg-[#f5f3ee] rounded-lg border border-[#c1c8c2]/50">
                      <div className="flex items-center gap-3">
                        <Award className="h-5 w-5 text-amber-700" />
                        <div>
                          <p className="text-xs font-bold text-[#012d1d]">Export Quality</p>
                          <p className="text-[10px] text-[#717973] font-medium">Grade A++ Standards</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={isExport}
                          onChange={(e) => setIsExport(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#012d1d]"></div>
                      </label>
                    </div>
                  </div>
                </div>

              </div>

            </form>

          {/* Sticky Action Footer Bar */}
          <footer className="fixed bottom-0 left-0 lg:left-64 right-0 bg-white border-t border-[#c1c8c2] p-4 z-40 shadow-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12">
              <div className="hidden sm:flex items-center gap-2 text-[#717973] text-xs font-bold">
                <Info className="h-4 w-4 text-[#717973]" />
                <span>Changes are auto-saved to drafts</span>
              </div>
              
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button 
                  type="button" 
                  onClick={handleSaveDraft}
                  className="flex-1 sm:flex-none px-6 py-3 border border-[#717973] text-on-surface font-semibold text-xs rounded-lg hover:bg-[#f5f3ee] transition-all cursor-pointer active:scale-95"
                >
                  Save Draft
                </button>
                <button 
                  onClick={handlePublish}
                  type="submit" 
                  className="flex-1 sm:flex-none px-6 py-3 bg-[#012d1d] text-white font-bold text-xs rounded-lg shadow-lg hover:bg-[#1b4332] transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Publish Listing</span>
                </button>
              </div>
            </div>
          </footer>

        </main>
      </div>

      {/* Mobile Navigation Bottom (Secondary) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#c1c8c2] flex justify-around py-2.5 z-40 shadow-lg">
        <button 
          onClick={() => onNavigateTo("/")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer"
        >
          <LayoutDashboard className="h-5 w-5" />
          <span className="text-[9px] font-bold">Home</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/user/farmer/my-products")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer"
        >
          <Sprout className="h-5 w-5" />
          <span className="text-[9px] font-bold">Crops</span>
        </button>
        <div className="relative -top-4">
          <button 
            className="bg-[#1b4332] text-white p-3 rounded-full shadow-md flex items-center justify-center cursor-default"
          >
            <Plus className="h-5 w-5 stroke-[2.5]" />
          </button>
        </div>
        <button 
          onClick={() => onNavigateTo("/user/farmer/orders")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-[9px] font-bold">Orders</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/user/farmer/profile-settings")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer"
        >
          <Settings className="h-5 w-5" />
          <span className="text-[9px] font-bold">Settings</span>
        </button>
      </nav>

    </div>
  );
}
