import React, { useState } from "react";
import { User, MapPin, CreditCard, History, LogOut, Edit2, Shield, Lock, ChevronRight, CheckCircle2, Leaf, Home, ShoppingBag, Receipt, Camera, Upload } from "lucide-react";
import { motion } from "motion/react";

const AVATAR_PRESETS = [
  {
    name: "Default Co-op Member",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDB4joQOWKXogLJyQFSS7AZ_jvMtT6G8EXxCAZ37X1JrJUZLXxwHis0gdBIaVpxEYhspn0ixUdBQOsXI71D8ZnQG3MQhfl5TaSFsSOboocjPU93P--NiiAuIL-07GCODasucfj_T4_EirEmQFq1uvSczzFFvwkEbkX1LW7JnaK7gMww-xiIHy6QEY-Q7OZy7smYU5glwPeNnnwDJX9plMTcrD4Iv33bC1GLvlB3UZ6HF6CBF5FSXBr7f1Cw61_pQMRhntGcOzVfoQKS"
  },
  {
    name: "Organic Farmer Advisor",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdGM1zJGLosreb9CMjOzhSrTj2-W6OF7pW3FGhUL_ervk3y7ei8ZTptMzafO6uZEsRC70S0UFMx7pOexuqm8YSdZTmBtVsRmjp_XXaxf7X38h2C1FPWOnthw8oDv-rflKKHcbHikLBtM_-g9FjQmLzStFMEEy3CgR4DIqNR2tUa83siyw9cI144kUYiRa71r1WxKbXdk5DG5K_kdO-GR8j2vl5ZNeUYXe6mniEp3SLPwiQCMfrCpgICPUdHyV_gvGuXCx_ANlkW-3Z"
  },
  {
    name: "Sustainable Harvest Lead",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCofkNzmpKFjpL5dzbWwXsphr3Ncveh9m7Aox7LyegF5gOj_p9q-6m54055ZAq7tYRd0U5J_Snhn9g-oJcu7A1DBFQiA4mkFP5Qdh5xQ7-teaZq5_ZgxevkfNLPsCPrmotaCanukd8Nq3MKSe1ODyzkYfo7wZzCzLF10FVoJBgYzFtXcpH3PT9By6vMAUdpObq26Gkwr5HgkKhSm74Guh8wGRgXhDZrC-MO_PS48YX5YJQApIOV7YKVBAVzVJC_Ub2OzfG7yWZ0ip-4"
  },
  {
    name: "Biodynamic Agronomist",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8WfbFJS8wVmDz8Fw4W2cxdb35-nhJVRnavTqR9fZxSmbb99LhmWFCenvC4MHeKCIZCDbCZyJK-uhTSYpTqVobAqwqCTFFKgDzISyghTBlstIAKFHLn2GHGIY99YRfIXlSNjVuB4XVsrqq0RfyQOMplP-ItYx0-CDpp1_FxnLbw89tfqiZikyMvSuEvxQaKUe5UYuIXfUhy1EXhfOQqd7zYi52IBkkXr9b0suK2AdnlEvcrJ8VuQrDhdBiIXgAOVRFJlL6l_Q9ZCye"
  }
];

interface UserProfilePageProps {
  userEmail?: string;
  userName?: string;
  userAvatar?: string;
  onUpdateProfile?: (name: string, email: string) => void;
  onUpdateAvatar?: (avatarUrl: string) => void;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

export default function UserProfilePage({
  userEmail,
  userName,
  userAvatar,
  onUpdateProfile,
  onUpdateAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
}: UserProfilePageProps) {
  // Navigation active tab inside profile (purely visual for high-fidelity experience)
  const [activeTab, setActiveTab] = useState<"personal" | "addresses" | "payments" | "history">("personal");

  // Only enable editing if this is true
  const [isEditing, setIsEditing] = useState(false);

  // Profile data states
  const [fullName, setFullName] = useState(userName || "Anjali Sharma");
  const [email, setEmail] = useState(userEmail || "anjali.sharma@email.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [profilePic, setProfilePic] = useState(userAvatar || AVATAR_PRESETS[0].url);

  // Preferences states
  const [twoFactor, setTwoFactor] = useState(true);
  const [newsletter, setNewsletter] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  // Profile photo custom upload states
  const [photoSourceMode, setPhotoSourceMode] = useState<"upload" | "url" | "presets">("upload");
  const [customUrl, setCustomUrl] = useState("");

  // Handle local file uploads
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setNotification("Please select an image smaller than 2MB.");
        setTimeout(() => setNotification(null), 3000);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setProfilePic(reader.result);
          setNotification("New profile picture loaded! Save changes to apply.");
          setTimeout(() => setNotification(null), 3000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle saving changes
  const handleSaveChanges = () => {
    if (onUpdateProfile) {
      onUpdateProfile(fullName, email);
    }
    if (onUpdateAvatar) {
      onUpdateAvatar(profilePic);
    }
    setIsEditing(false);
    setNotification("Profile changes saved successfully!");
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="flex max-w-7xl mx-auto min-h-[calc(100vh-88px)] font-sans pb-16 md:pb-0">
      {/* Sidebar Navigation - Desktop */}
      <aside className="bg-cream-low/40 w-64 hidden md:flex flex-col border-r border-outline-variant/40 py-8 shrink-0 sticky top-20 self-start h-[calc(100vh-80px)] select-none">
        <div className="px-6 mb-8 text-center md:text-left">
          <div className="relative group w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-[#c1ecd4] mx-auto md:mx-0 shadow-sm transition-transform duration-200 hover:scale-105">
            <img 
              alt="User profile photo" 
              className="w-full h-full object-cover" 
              src={profilePic}
              referrerPolicy="no-referrer"
            />
            {isEditing && (
              <label 
                htmlFor="desktop-avatar-upload" 
                className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-cream-lowest cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <Camera className="h-4.5 w-4.5 text-cream-lowest" />
                <span className="text-[8px] font-bold tracking-widest uppercase mt-0.5">Edit</span>
              </label>
            )}
            {isEditing && (
              <input 
                id="desktop-avatar-upload" 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange} 
                className="hidden" 
              />
            )}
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
            onClick={() => setActiveTab("personal")}
            className={`px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left ${
              activeTab === "personal" 
                ? "bg-primary text-cream-lowest shadow-xs" 
                : "text-on-surface-variant hover:bg-cream-high/50"
            }`}
          >
            <User className={`h-4.5 w-4.5 shrink-0 ${activeTab === "personal" ? "text-cream-lowest" : "text-primary"}`} /> Personal Info
          </button>

          <button 
            onClick={() => {
              onNavigateTo("/user/saved-address");
            }}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left"
          >
            <MapPin className="h-4.5 w-4.5 shrink-0 text-primary" /> Saved Addresses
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

      {/* Main Content Canvas */}
      <main className="flex-1 p-6 md:p-12 bg-cream-base/10">
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Profile Header */}
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-outline-variant/30">
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
              <div className="relative md:hidden group">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#c1ecd4] mx-auto shadow-sm relative">
                  <img 
                    alt="User profile photo" 
                    className="w-full h-full object-cover" 
                    src={profilePic}
                    referrerPolicy="no-referrer"
                  />
                  {isEditing && (
                    <label 
                      htmlFor="mobile-avatar-upload" 
                      className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-cream-lowest cursor-pointer opacity-100 transition-opacity duration-200"
                    >
                      <Camera className="h-5 w-5 text-cream-lowest" />
                      <span className="text-[9px] font-bold tracking-widest uppercase mt-0.5">Edit Photo</span>
                    </label>
                  )}
                </div>
                {isEditing && (
                  <input 
                    id="mobile-avatar-upload" 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageChange} 
                    className="hidden" 
                  />
                )}
              </div>
              <div>
                <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-primary">{fullName}</h1>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-1.5 select-none">
                  <span className="bg-[#c1ecd4] text-[#274e3d] px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border border-[#a5d0b9]/40">
                    <CheckCircle2 className="h-3 w-3 fill-emerald-100" /> Member since Mar 2023
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center select-none">
              <button 
                onClick={handleSaveChanges}
                disabled={!isEditing}
                className={`px-6 py-3 rounded-xl font-serif text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isEditing 
                    ? "bg-primary text-cream-lowest shadow-md hover:bg-primary-container active:scale-95" 
                    : "bg-cream-high/50 text-outline cursor-not-allowed border border-outline-variant/30"
                }`}
              >
                Save Changes
              </button>
            </div>
          </section>

          {/* Personal Information Grid (Asymmetric) */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-outline-variant/35 pb-3">
              <h3 className="font-serif text-lg font-extrabold text-primary">Personal Information</h3>
              
              <button 
                onClick={() => {
                  if (isEditing) {
                    // Turn off and reset editing changes
                    setIsEditing(false);
                    setFullName(userName || "Anjali Sharma");
                    setEmail(userEmail || "anjali.sharma@email.com");
                    setProfilePic(userAvatar || AVATAR_PRESETS[0].url);
                    setPhotoSourceMode("upload");
                    setCustomUrl("");
                  } else {
                    setIsEditing(true);
                  }
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-colors font-bold text-xs cursor-pointer select-none border border-outline-variant/40 ${
                  isEditing
                    ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                    : "text-primary hover:bg-[#c1ecd4]/20"
                }`}
              >
                <Edit2 className="h-3.5 w-3.5 shrink-0" />
                {isEditing ? "Cancel" : "Edit fields"}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Profile Fields */}
              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Full Name</label>
                  <input 
                    type="text" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={!isEditing}
                    className={`w-full h-11 px-4 rounded-xl border transition-all text-xs outline-none ${
                      isEditing 
                        ? "border-primary bg-cream-lowest text-primary font-bold shadow-xs focus:ring-1 focus:ring-primary" 
                        : "border-outline-variant/40 bg-cream-low/40 text-on-surface-variant cursor-not-allowed font-medium"
                    }`}
                  />
                  {!isEditing && (
                    <p className="text-[10px] text-outline italic">Click &quot;Edit fields&quot; above to modify your name</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Email Address</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={!isEditing}
                      className={`w-full h-11 px-4 rounded-xl border transition-all text-xs outline-none ${
                        isEditing 
                          ? "border-primary bg-cream-lowest text-primary font-bold shadow-xs focus:ring-1 focus:ring-primary" 
                          : "border-outline-variant/40 bg-cream-low/40 text-on-surface-variant cursor-not-allowed font-medium"
                      }`}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">Phone Number</label>
                    <input 
                      type="tel" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={!isEditing}
                      className={`w-full h-11 px-4 rounded-xl border transition-all text-xs outline-none ${
                        isEditing 
                          ? "border-primary bg-cream-lowest text-primary font-bold shadow-xs focus:ring-1 focus:ring-primary" 
                          : "border-outline-variant/40 bg-cream-low/40 text-on-surface-variant cursor-not-allowed font-medium"
                      }`}
                    />
                  </div>
                </div>
                
                {/* Profile Photo Options */}
                {isEditing && (
                  <div className="space-y-4 pt-5 border-t border-outline-variant/30 select-none">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block">
                      Profile photo source
                    </label>
                    
                    {/* Navigation Tabs for Profile Photo Sources */}
                    <div className="flex bg-cream-low/40 p-1 rounded-xl border border-outline-variant/35 max-w-md">
                      <button
                        type="button"
                        onClick={() => setPhotoSourceMode("upload")}
                        className={`flex-1 py-2 text-[10px] uppercase tracking-wider font-extrabold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          photoSourceMode === "upload"
                            ? "bg-primary text-cream-lowest shadow-xs"
                            : "text-on-surface-variant hover:text-primary hover:bg-cream-high/40"
                        }`}
                      >
                        <Upload className="h-3.5 w-3.5" /> File Upload
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhotoSourceMode("url")}
                        className={`flex-1 py-2 text-[10px] uppercase tracking-wider font-extrabold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          photoSourceMode === "url"
                            ? "bg-primary text-cream-lowest shadow-xs"
                            : "text-on-surface-variant hover:text-primary hover:bg-cream-high/40"
                        }`}
                      >
                        <Camera className="h-3.5 w-3.5" /> Web Link
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhotoSourceMode("presets")}
                        className={`flex-1 py-2 text-[10px] uppercase tracking-wider font-extrabold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          photoSourceMode === "presets"
                            ? "bg-primary text-cream-lowest shadow-xs"
                            : "text-on-surface-variant hover:text-primary hover:bg-cream-high/40"
                        }`}
                      >
                        <User className="h-3.5 w-3.5" /> Presets
                      </button>
                    </div>

                    {/* Tab panels */}
                    {photoSourceMode === "upload" && (
                      <div className="space-y-3 animate-fade-in">
                        <label 
                          htmlFor="custom-pic-file"
                          className="flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/50 rounded-2xl p-6 bg-cream-low/20 hover:bg-cream-low/30 hover:border-primary/50 transition-all cursor-pointer text-center group"
                        >
                          <Upload className="h-7 w-7 text-outline group-hover:text-primary group-hover:scale-110 transition-all mb-2" />
                          <p className="font-serif text-xs font-bold text-primary">Upload Custom Photo</p>
                          <p className="text-[10px] text-outline mt-1 max-w-xs leading-relaxed">
                            Drag & drop or Click to browse. Supports PNG, JPG, or WEBP (Max size: 2MB)
                          </p>
                          <input 
                            id="custom-pic-file"
                            type="file" 
                            accept="image/*" 
                            onChange={handleImageChange} 
                            className="hidden" 
                          />
                        </label>
                      </div>
                    )}

                    {photoSourceMode === "url" && (
                      <div className="space-y-2 animate-fade-in">
                        <div className="flex gap-2">
                          <input 
                            type="url" 
                            placeholder="https://example.com/your-photo.jpg" 
                            value={customUrl}
                            onChange={(e) => {
                              const val = e.target.value;
                              setCustomUrl(val);
                              if (val.trim()) {
                                setProfilePic(val);
                              }
                            }}
                            className="flex-1 h-11 px-4 rounded-xl border border-primary bg-cream-lowest text-primary text-xs outline-none focus:ring-1 focus:ring-primary shadow-xs font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!customUrl.trim()) {
                                setNotification("Please enter a valid image web URL");
                                setTimeout(() => setNotification(null), 3000);
                                return;
                              }
                              setProfilePic(customUrl.trim());
                              setNotification("External image URL loaded successfully!");
                              setTimeout(() => setNotification(null), 3000);
                            }}
                            className="px-4 bg-primary text-cream-lowest hover:bg-primary-container font-serif text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
                          >
                            Apply
                          </button>
                        </div>
                        <p className="text-[10px] text-outline italic">
                          Paste any online photo link. Previews instantly in the avatar slot above.
                        </p>
                      </div>
                    )}

                    {photoSourceMode === "presets" && (
                      <div className="space-y-3 animate-fade-in">
                        <p className="text-[10px] text-outline italic">
                          Select one of our verified local cooperative community member photos:
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {AVATAR_PRESETS.map((preset, idx) => {
                            const isSelected = profilePic === preset.url;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setProfilePic(preset.url);
                                  setNotification(`Avatar preset "${preset.name}" selected!`);
                                  setTimeout(() => setNotification(null), 2500);
                                }}
                                className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                                  isSelected 
                                    ? "border-primary scale-105 shadow-md ring-3 ring-primary/20" 
                                    : "border-outline-variant/40 hover:border-primary/50 opacity-80 hover:opacity-100"
                                }`}
                                title={preset.name}
                              >
                                <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                                {isSelected && (
                                  <div className="absolute inset-0 bg-primary/25 flex items-center justify-center">
                                    <CheckCircle2 className="h-4 w-4 text-cream-lowest fill-primary" />
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Side impact details */}
              <div className="lg:col-span-4">
                <div className="bg-cream-low/30 border border-outline-variant/30 rounded-2xl p-6 flex flex-col justify-center select-none text-left h-full">
                  <Leaf className="h-8 w-8 text-[#274e3d] mb-3 fill-emerald-100" />
                  <p className="text-xs text-[#77574d] font-bold leading-relaxed">
                    You have directly supported <span className="text-primary font-black">12 local growers</span> this season!
                  </p>
                  <p className="text-[10px] text-on-surface-variant mt-2 leading-relaxed">
                    Connecting directly with village harvests avoids middlemen, granting farmers better margins and assuring your household chemical-free crops.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Security & Preferences Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 select-none">
            {/* Account Security */}
            <div className="space-y-4">
              <h3 className="font-serif text-base font-extrabold text-primary border-b border-outline-variant/30 pb-2">
                Account Security
              </h3>
              <div className="space-y-3">
                <button 
                  onClick={() => {
                    onNavigateTo("/user/profile/change-password");
                  }}
                  className="w-full flex items-center justify-between p-4 bg-cream-lowest border border-outline-variant/30 hover:border-primary/50 rounded-xl transition-all text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <Lock className="h-4.5 w-4.5 text-[#77574d]" />
                    <div>
                      <p className="font-serif text-xs font-bold text-primary">Change Password</p>
                      <p className="text-[10px] text-outline">Last updated 3 months ago</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-outline group-hover:translate-x-0.5 transition-transform" />
                </button>

                <div className="w-full flex items-center justify-between p-4 bg-cream-lowest border border-outline-variant/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Shield className="h-4.5 w-4.5 text-[#77574d]" />
                    <div>
                      <p className="font-serif text-xs font-bold text-primary">Two-Factor Authentication</p>
                      <p className="text-[10px] text-outline">Protect with extra SMS or email code passcode</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={twoFactor}
                      onChange={() => setTwoFactor(!twoFactor)}
                      className="sr-only peer" 
                    />
                    <div className="w-9 h-5 bg-cream-high/80 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
                  </label>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="space-y-4">
              <h3 className="font-serif text-base font-extrabold text-primary border-b border-outline-variant/30 pb-2">
                Preferences
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3.5 p-4 bg-cream-lowest border border-outline-variant/30 rounded-xl">
                  <div className="pt-0.5">
                    <input 
                      id="newsletter" 
                      type="checkbox" 
                      checked={newsletter}
                      onChange={() => setNewsletter(!newsletter)}
                      className="w-4 h-4 text-primary rounded-md border-outline-variant/50 focus:ring-primary focus:border-primary cursor-pointer"
                    />
                  </div>
                  <label htmlFor="newsletter" className="cursor-pointer">
                    <p className="font-serif text-xs font-bold text-primary">Weekly Harvest Newsletter</p>
                    <p className="text-[10px] text-outline mt-0.5 leading-relaxed">
                      Get nutritional recipes and farm transparency logs delivered directly.
                    </p>
                  </label>
                </div>

                <div className="flex items-start gap-3.5 p-4 bg-cream-lowest border border-outline-variant/30 rounded-xl">
                  <div className="pt-0.5">
                    <input 
                      id="sms" 
                      type="checkbox" 
                      checked={smsAlerts}
                      onChange={() => setSmsAlerts(!smsAlerts)}
                      className="w-4 h-4 text-primary rounded-md border-outline-variant/50 focus:ring-primary focus:border-primary cursor-pointer"
                    />
                  </div>
                  <label htmlFor="sms" className="cursor-pointer">
                    <p className="font-serif text-xs font-bold text-primary">SMS Order Alerts</p>
                    <p className="text-[10px] text-outline mt-0.5 leading-relaxed">
                      Real-time delivery progress updates containing live-tracking coordinates.
                    </p>
                  </label>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Navigation - Mobile Platform Pivot */}
      <nav className="fixed bottom-0 left-0 w-full z-40 bg-cream-lowest shadow-xl border-t border-outline-variant/30 flex justify-around items-center px-4 pb-4 pt-2 md:hidden rounded-t-xl select-none">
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
            setNotification("Order receipt tracker displayed inside dashboard.");
            setTimeout(() => setNotification(null), 3000);
          }}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary transition-all cursor-pointer"
        >
          <Receipt className="h-5 w-5" />
          <span className="text-[10px] font-bold mt-1">Orders</span>
        </button>
        <button 
          onClick={() => setActiveTab("personal")}
          className="flex flex-col items-center justify-center bg-[#c1ecd4] text-primary rounded-full px-5 py-1.5 cursor-pointer shadow-xs"
        >
          <User className="h-5 w-5 text-primary" />
          <span className="text-[10px] font-extrabold mt-0.5">Profile</span>
        </button>
      </nav>
    </div>
  );
}
