import React, { useState, useEffect, useRef } from "react";
import { 
  User, Mail, Phone, MapPin, Shield, Lock, Bell, Check, 
  Upload, CreditCard, Wallet, Landmark, Activity, ChevronRight, 
  ArrowLeft, CheckCircle2, AlertTriangle, Eye, EyeOff, LayoutDashboard,
  Sprout, ShoppingBag, BarChart3, HelpCircle, LogOut, Plus, Camera, Settings
} from "lucide-react";
import { motion } from "motion/react";

interface FarmerSettingsPageProps {
  userEmail?: string;
  userName?: string;
  userAvatar?: string;
  onUpdateProfile?: (name: string, email: string) => void;
  onUpdateAvatar?: (avatarUrl: string) => void;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

export default function FarmerSettingsPage({
  userEmail,
  userName,
  userAvatar,
  onUpdateProfile,
  onUpdateAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
}: FarmerSettingsPageProps) {
  // References for file inputs
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profile forms state - initialized gracefully
  const [fullName, setFullName] = useState(userName || "Rajesh Kumar");
  const [emailAddress, setEmailAddress] = useState(userEmail || "rajesh.farmer@krishimarket.in");
  const [phoneNumber, setPhoneNumber] = useState("+91 98765 43210");
  const [avatarUrlState, setAvatarUrlState] = useState(userAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBeMnMxZZqwVTJVVu-lheqaAd7iLRcdslpA-nuuz2OM8NVoQyw5HCVuhm_APbJZenVs_zgYwznZ4Dy9xoJEPEGo2Xz6nlG20n9O0T1HmvirsxWgro1Ghx9ixJ4j70K03nMOkElSAejBYd37d9CssoY_Ce69I1_hvwAikVu_LlvJcFKQVVaqzWwB9ORaBN_13qn8_ibt_nyXOHyK1jx3uChrMdDnSS8j1cTlhUpDmlpNFVBn5ZH-eNzOTFhm4laQCMb5VBAiHky-oS8Z");

  // Farm Details fields
  const [farmName, setFarmName] = useState("Green Valley Organics");
  const [farmLocation, setFarmLocation] = useState("Village Malwa, Punjab");
  const [isCertificateLoaded, setIsCertificateLoaded] = useState(true);
  const [certificateName, setCertificateName] = useState("organic_npop_cert.pdf");

  // Banking Details
  const [accHolderName, setAccHolderName] = useState("Rajesh Kumar");
  const [bankName, setBankName] = useState("State Bank of India");
  const [accNumber, setAccNumber] = useState("12345678901");
  const [ifscCode, setIfscCode] = useState("SBIN0001234");
  const [payoutMethod, setPayoutMethod] = useState<"bank" | "upi" | "wallet" | string>("bank");
  const [showAccNumber, setShowAccNumber] = useState(false);

  // Interactive UI flags
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [marketTrends, setMarketTrends] = useState(true);
  const [platformNews, setPlatformNews] = useState(false);

  // Security interactive modal triggers
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  // Keep state updated if parent props change
  useEffect(() => {
    if (userName) setFullName(userName);
    if (userEmail) setEmailAddress(userEmail);
    if (userAvatar) setAvatarUrlState(userAvatar);
  }, [userName, userEmail, userAvatar]);

  // Profile Image replacement trigger
  const handlePhotoUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setNotification("Please select an image smaller than 5MB.");
        setTimeout(() => setNotification(null), 3000);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setAvatarUrlState(reader.result);
          if (onUpdateAvatar) {
            onUpdateAvatar(reader.result);
          }
          setNotification("Profile photo updated successfully!");
          setTimeout(() => setNotification(null), 3000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Mock certificate upload trigger
  const triggerCertificateUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf,.jpg,.jpeg,.png";
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (file) {
        setCertificateName(file.name);
        setIsCertificateLoaded(true);
        setNotification(`Certificate '${file.name}' uploaded successfully!`);
        setTimeout(() => setNotification(null), 3000);
      }
    };
    input.click();
  };

  // Save triggers for discrete sections
  const handleSaveProfile = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!fullName.trim() || !emailAddress.trim()) {
      setNotification("Full Name and Email Address are required.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    if (onUpdateProfile) {
      onUpdateProfile(fullName, emailAddress);
    }
    setNotification("Profile settings updated successfully!");
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSaveFarm = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!farmName.trim() || !farmLocation.trim()) {
      setNotification("Farm Name and Farm Location cannot be blank.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    setNotification("Farm Profile details saved successfully!");
    setTimeout(() => setNotification(null), 3000);
  };

  const handleUpdateBanking = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!accHolderName.trim() || !bankName.trim() || !accNumber.trim() || !ifscCode.trim()) {
      setNotification("Please fill in all layout banking credentials.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    setNotification("Payout references and bank credentials successfully verified and saved!");
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPass || !newPass || !confirmPass) {
      setNotification("Please fill in all password fields.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    if (newPass !== confirmPass) {
      setNotification("Confirmation password does not match.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    if (newPass.length < 6) {
      setNotification("Security password must be at least 6 characters.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Reset password change values & notify
    setCurrentPass("");
    setNewPass("");
    setConfirmPass("");
    setShowPasswordChange(false);
    setNotification("Cooperative login password changed successfully!");
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] font-sans text-[#1b1c19] pb-16">
      {/* Top Breadcrumb Header Row for Application Return */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 pb-2">
        <button
          onClick={() => onNavigateTo("/")}
          className="flex items-center gap-2 text-[#012d1d] hover:text-[#1b4332] text-xs font-black uppercase tracking-wider cursor-pointer transition-all hover:-translate-x-1"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" /> RETURN TO CROP MARKETPLACE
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
                className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors text-left cursor-pointer"
              >
                <LayoutDashboard className="h-4 w-4 text-[#717973]" /> Dashboard
              </button>
              <button 
                onClick={() => onNavigateTo("/user/farmer/my-products")}
                className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors text-left cursor-pointer"
              >
                <Sprout className="h-4 w-4 text-[#717973]" /> My Produce
              </button>
              <button 
                onClick={() => onNavigateTo("/user/farmer/orders")}
                className="flex items-center gap-3 text-[#414844] hover:bg-[#eae8e3] px-3.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-colors text-left cursor-pointer"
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
                className="flex items-center gap-3 bg-[#1b4332] text-white px-3.5 py-3 rounded-xl text-xs font-bold tracking-wide text-left cursor-default shadow-xs"
              >
                <Settings className="h-4 w-4 text-white" /> Settings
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
          {/* Main Title Section */}
          <header className="mb-8">
            <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-[#012d1d] tracking-tight mb-2">
              Farmer Settings
            </h2>
            <p className="text-sm md:text-base text-[#414844] font-medium">
              Manage your personal profile, farm details, and platform preferences.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
            
            {/* SECTION 1: Profile Management */}
            <section className="lg:col-span-12 bg-[#faf8f5] p-6 rounded-[24px] border border-[#c1c8c2] shadow-[0_1px_3px_rgba(27,28,25,0.03)] flex flex-col justify-between">
              <div>
                <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl flex items-center gap-3.5 mb-6 shadow-2xs">
                  <div className="p-3 bg-[#eae8e3] rounded-xl text-[#012d1d] flex items-center justify-center shrink-0">
                    <User className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-base md:text-lg font-extrabold text-[#012d1d] tracking-tight">
                      Profile Management
                    </h3>
                    <span className="text-xs text-[#717973] font-medium">• Editable</span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-start mb-6">
                  {/* Photo area with trigger upload options */}
                  <div className="relative group shrink-0 mx-auto md:mx-0">
                    <img 
                      alt="Farmer Profile portrait" 
                      className="w-32 h-32 rounded-full border-4 border-[#eae8e3] object-cover"
                      src={avatarUrlState}
                      referrerPolicy="no-referrer"
                    />
                    <button 
                      type="button"
                      onClick={handlePhotoUploadClick}
                      className="absolute bottom-0 right-0 p-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white rounded-full hover:scale-110 active:scale-95 transition-transform shadow-md cursor-pointer"
                      title="Upload new profile photo"
                    >
                      <Camera className="h-4 w-4" />
                    </button>
                    {/* Hidden Native Input */}
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleFileChange}
                    />
                  </div>

                  <form onSubmit={handleSaveProfile} className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    {/* Full Name input field */}
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                        Full Name
                      </label>
                      <div className="relative">
                        <input 
                          className="h-[52px] w-full bg-[#fbf9f4] px-3.5 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19]"
                          type="text" 
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Rajesh Kumar"
                        />
                      </div>
                    </div>

                    {/* Email Input Field */}
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                        Email Address
                      </label>
                      <div className="relative">
                        <input 
                          className="h-[52px] w-full bg-[#fbf9f4] px-3.5 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19]"
                          type="email" 
                          value={emailAddress}
                          onChange={(e) => setEmailAddress(e.target.value)}
                          placeholder="farmer@krishimarket.in"
                        />
                      </div>
                    </div>

                    {/* Phone Number Input Field */}
                    <div className="flex flex-col gap-1.5 md:col-span-2 text-left">
                      <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                        Phone Number
                      </label>
                      <div className="relative">
                        <input 
                          className="h-[52px] w-full bg-[#fbf9f4] px-3.5 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19]"
                          type="tel" 
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-[#c1c8c2]/35">
                <button 
                  type="button"
                  onClick={() => handleSaveProfile()}
                  className="px-6 py-3 bg-[#012d1d] text-[#ffffff] font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#1b4332] active:scale-95 transition-all cursor-pointer shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </section>

            {/* SECTION 2: Farm Profile */}
            <section className="lg:col-span-12 bg-[#faf8f5] p-6 rounded-[24px] border border-[#c1c8c2] shadow-[0_1px_3px_rgba(27,28,25,0.03)] flex flex-col justify-between">
              <div>
                <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl flex items-center gap-3.5 mb-6 shadow-2xs">
                  <div className="p-3 bg-[#eae8e3] rounded-xl text-[#012d1d] flex items-center justify-center shrink-0">
                    <Sprout className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-base md:text-lg font-extrabold text-[#012d1d] tracking-tight">
                      Farm Profile
                    </h3>
                    <span className="text-xs text-[#717973] font-medium">• Editable</span>
                  </div>
                </div>

                <form onSubmit={handleSaveFarm} className="space-y-4">
                  {/* Farm Name Field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                      Farm Name
                    </label>
                    <input 
                      type="text" 
                      className="h-[52px] w-full bg-[#fbf9f4] px-3.5 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19]"
                      value={farmName}
                      onChange={(e) => setFarmName(e.target.value)}
                      placeholder="e.g. Green Valley Organics"
                    />
                  </div>

                  {/* Farm Location Field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                      Farm Location
                    </label>
                    <div className="relative">
                      <input 
                        type="text" 
                        className="h-[52px] w-full bg-[#fbf9f4] pl-3.5 pr-12 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19]"
                        value={farmLocation}
                        onChange={(e) => setFarmLocation(e.target.value)}
                        placeholder="Village, State"
                      />
                      <MapPin className="absolute right-4.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-[#717973]" />
                    </div>
                  </div>

                  {/* Regulatory Certifications Upload */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                      Regulatory Certifications
                    </label>
                    <div 
                      onClick={triggerCertificateUpload}
                      className="p-4 border-2 border-dashed border-[#c1c8c2] rounded-xl flex flex-col items-center justify-center text-[#414844] hover:bg-[#f0eee9]/40 transition-all cursor-pointer bg-[#fbf9f4]"
                    >
                      <Upload className="h-7 w-7 text-[#717973] mb-1 animate-bounce" />
                      <p className="text-xs font-bold text-[#012d1d]">Upload NPOP/FSSAI Certificate</p>
                      <p className="text-[10px] text-outline font-semibold">PDF, JPG formats up to 5MB</p>
                      
                      {isCertificateLoaded && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 font-extrabold mt-2.5 bg-emerald-50 border border-emerald-150 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="h-3 w-3 text-emerald-700 shrink-0" /> Verified: {certificateName}
                        </span>
                      )}
                    </div>
                  </div>
                </form>
              </div>

              <div className="flex justify-end pt-4 mt-4 border-t border-[#c1c8c2]/35">
                <button 
                  type="button"
                  onClick={() => handleSaveFarm()}
                  className="px-6 py-3 bg-[#012d1d] text-[#ffffff] font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#1b4332] active:scale-95 transition-all cursor-pointer shadow-sm"
                >
                  Save Profile
                </button>
              </div>
            </section>

            {/* SECTION 3: Payment Preferences */}
            <section className="lg:col-span-12 bg-[#faf8f5] p-6 rounded-[24px] border border-[#c1c8c2] shadow-[0_1px_3px_rgba(27,28,25,0.03)]">
              <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl flex items-center gap-3.5 mb-6 shadow-2xs">
                <div className="p-3 bg-[#eae8e3] rounded-xl text-[#012d1d] flex items-center justify-center shrink-0">
                  <Wallet className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-base md:text-lg font-extrabold text-[#012d1d] tracking-tight">
                    Payment Preferences
                  </h3>
                  <span className="text-xs text-[#717973] font-medium">• Editable</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <form onSubmit={handleUpdateBanking} className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Account Holder Name */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                      Account Holder Name
                    </label>
                    <input 
                      type="text" 
                      className="h-[52px] w-full bg-[#fbf9f4] px-3.5 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19]"
                      value={accHolderName}
                      onChange={(e) => setAccHolderName(e.target.value)}
                      placeholder="Enter legal holder name"
                    />
                  </div>

                  {/* Bank Name */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                      Bank Name
                    </label>
                    <input 
                      type="text" 
                      className="h-[52px] w-full bg-[#fbf9f4] px-3.5 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19]"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      placeholder="e.g. State Bank of India"
                    />
                  </div>

                  {/* Account Number */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                      Account Number
                    </label>
                    <div className="relative">
                      <input 
                        type={showAccNumber ? "text" : "password"}
                        className="h-[52px] w-full bg-[#fbf9f4] pl-3.5 pr-12 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19]"
                        value={accNumber}
                        onChange={(e) => setAccNumber(e.target.value)}
                        placeholder="••••••••••••"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowAccNumber(!showAccNumber)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#717973] hover:text-[#012d1d]"
                      >
                        {showAccNumber ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* IFSC Code */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                      IFSC Code
                    </label>
                    <input 
                      type="text" 
                      className="h-[52px] w-full bg-[#fbf9f4] px-3.5 rounded-xl border border-[#c1c8c2] focus:border-[#012d1d] focus:ring-1 focus:ring-[#012d1d] text-xs font-bold outline-none text-[#1b1c19] uppercase"
                      value={ifscCode}
                      onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
                      placeholder="SBIN0001234"
                    />
                  </div>
                </form>

                {/* Right side selector panel for payout options from HTML template */}
                <div className="bg-[#f0eee9] p-5 rounded-2xl border border-[#c1c8c2]/60 text-left">
                  <h4 className="text-2xs font-extrabold uppercase tracking-wider text-[#795950] mb-4">
                    Payout Method
                  </h4>
                  <div className="space-y-2.5">
                    {[
                      { id: "bank", title: "Bank Transfer", desc: "Direct to account" },
                      { id: "upi", title: "UPI", desc: "Instant mobile payment" },
                      { id: "wallet", title: "Krishi Wallet", desc: "Platform credits" }
                    ].map((p) => (
                      <label 
                        key={p.id}
                        className={`flex items-center gap-3 p-3.5 bg-white rounded-xl border cursor-pointer transition-colors ${payoutMethod === p.id ? "border-[#012d1d] ring-1 ring-[#012d1d]" : "border-[#c1c8c2] hover:bg-[#eae8e3]"}`}
                      >
                        <input 
                          type="radio" 
                          name="payout-pref-opt"
                          checked={payoutMethod === p.id}
                          onChange={() => setPayoutMethod(p.id)}
                          className="text-[#012d1d] focus:ring-[#012d1d] h-4 w-4"
                        />
                        <div className="flex flex-col leading-tight">
                          <span className="text-xs font-bold text-[#1b1c19]">{p.title}</span>
                          <span className="text-[10px] text-[#414844] font-medium mt-0.5">{p.desc}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end pt-4 border-t border-[#c1c8c2]/35">
                <button 
                  type="button"
                  onClick={() => handleUpdateBanking()}
                  className="px-6 py-3 bg-[#012d1d] text-[#ffffff] font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#1b4332] active:scale-95 transition-all cursor-pointer shadow-sm"
                >
                  Update Banking Info
                </button>
              </div>
            </section>

            {/* SECTION 4: Notification Settings */}
            <section className="lg:col-span-6 bg-[#faf8f5] p-6 rounded-[24px] border border-[#c1c8c2] shadow-[0_1px_3px_rgba(27,28,25,0.03)] text-left flex flex-col justify-between">
              <div>
                <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl flex items-center gap-3.5 mb-6 shadow-2xs">
                  <div className="p-3 bg-[#eae8e3] rounded-xl text-[#012d1d] flex items-center justify-center shrink-0">
                    <Bell className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-base md:text-lg font-extrabold text-[#012d1d] tracking-tight">
                    Notification Settings
                  </h3>
                </div>

                <div className="space-y-6">
                  {/* Order Alerts Toggle */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col pr-4">
                      <span className="text-xs font-bold text-[#1b1c19]">Order Alerts</span>
                      <p className="text-[11px] text-[#414844] mt-0.5 leading-relaxed">
                        Get notified when someone buys your produce.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={orderAlerts} 
                        onChange={() => {
                          setOrderAlerts(!orderAlerts);
                          setNotification(`Order alerts ${!orderAlerts ? "enabled" : "disabled"}.`);
                          setTimeout(() => setNotification(null), 3000);
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-[#c1c8c2] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#012d1d]"></div>
                    </label>
                  </div>

                  {/* Market Price Trends */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col pr-4">
                      <span className="text-xs font-bold text-[#1b1c19]">Market Price Updates</span>
                      <p className="text-[11px] text-[#414844] mt-0.5 leading-relaxed">
                        Weekly statistical summaries on state organic crops.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={marketTrends} 
                        onChange={() => {
                          setMarketTrends(!marketTrends);
                          setNotification(`Market price trend alerts ${!marketTrends ? "enabled" : "disabled"}.`);
                          setTimeout(() => setNotification(null), 3000);
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-[#c1c8c2] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#012d1d]"></div>
                    </label>
                  </div>

                  {/* Platform Updates Newsletter */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col pr-4">
                      <span className="text-xs font-bold text-[#1b1c19]">Platform News</span>
                      <p className="text-[11px] text-[#414844] mt-0.5 leading-relaxed">
                        Feature updates and seasonal cooperative farming updates.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={platformNews} 
                        onChange={() => {
                          setPlatformNews(!platformNews);
                          setNotification(`Platform newsletter ${!platformNews ? "subscribed" : "unsubscribed"}.`);
                          setTimeout(() => setNotification(null), 3000);
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-[#c1c8c2] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#012d1d]"></div>
                    </label>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#c1c8c2]/10 mt-6 text-xs text-outline italic">
                Settings update automatically on preference toggles.
              </div>
            </section>

            {/* SECTION 5: Security */}
            <section className="lg:col-span-6 bg-[#faf8f5] p-6 rounded-[24px] border border-[#c1c8c2] shadow-[0_1px_3px_rgba(27,28,25,0.03)] text-left flex flex-col justify-between">
              <div>
                <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl flex items-center gap-3.5 mb-6 shadow-2xs">
                  <div className="p-3 bg-[#eae8e3] rounded-xl text-[#012d1d] flex items-center justify-center shrink-0">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-base md:text-lg font-extrabold text-[#012d1d] tracking-tight">
                    Security Settings
                  </h3>
                </div>

                <div className="space-y-3.5">
                  <button 
                    type="button"
                    onClick={() => setShowPasswordChange(true)}
                    className="w-full flex items-center justify-between p-4 border border-[#c1c8c2] rounded-xl hover:bg-[#eae8e3]/45 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Lock className="h-4.5 w-4.5 text-[#717973]" />
                      <span className="text-xs font-bold text-[#1b1c19]">Change Password</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#717973] group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => {
                      setNotification("Please verify your account at the closest co-op office to activate 2FA.");
                      setTimeout(() => setNotification(null), 4000);
                    }}
                    className="w-full flex items-center justify-between p-4 border border-[#c1c8c2] rounded-xl hover:bg-[#eae8e3]/45 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 text-left">
                      <Activity className="h-4.5 w-4.5 text-[#717973]" />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-[#1b1c19]">Two-Factor Authentication</span>
                        <span className="text-[10px] text-red-600 font-extrabold mt-0.5 uppercase tracking-wider">Disabled</span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#717973] group-hover:translate-x-1 transition-transform" />
                  </button>

                  {/* Info Notice block */}
                  <div className="p-4 bg-[#eae8e3]/30 border border-[#c1c8c2]/50 rounded-xl flex gap-3 text-[#795950]">
                    <AlertTriangle className="h-5 w-5 text-[#795950] shrink-0 mt-0.5" />
                    <p className="text-xs font-medium text-[#414844] leading-relaxed">
                      Last cooperative login was marked 4 hours ago from Ludhiana, PB.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#c1c8c2]/10 mt-6 text-xs text-outline italic">
                Account Security: High Resilience.
              </div>
            </section>

          </div>

          {/* Footer inside main layout content */}
          <footer className="pt-6 border-t border-[#c1c8c2] flex flex-col sm:flex-row justify-between items-center gap-4 text-[#414844]">
            <p className="text-xs font-medium">
              © 2026 Krishi Market. All agricultural cooperative rights reserved.
            </p>
            <div className="flex gap-4 text-xs font-bold">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); setNotification("Privacy policy documentation available in head cooperative offices."); setTimeout(() => setNotification(null), 3000); }} className="hover:text-[#012d1d]">Privacy Policy</a>
              <a href="#terms" onClick={(e) => { e.preventDefault(); setNotification("Terms of Service are bound by regional agricultural codes."); setTimeout(() => setNotification(null), 3000); }} className="hover:text-[#012d1d]">Terms of Service</a>
            </div>
          </footer>
        </main>
      </div>

      {/* Interactive Modal: Change Password Prompt */}
      {showPasswordChange && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1b1c19]/40 backdrop-blur-xs p-4">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white max-w-sm w-full rounded-2xl border border-[#c1c8c2] p-6 shadow-xl space-y-4 text-left"
          >
            <h4 className="font-serif text-lg font-bold text-[#012d1d] flex items-center gap-2">
              <Lock className="h-5 w-5 text-[#1b4332]" /> Change Password
            </h4>
            <p className="text-xs text-[#414844] font-medium leading-relaxed">
              Verify security details below to update cooperative access keys.
            </p>

            <form onSubmit={handlePasswordSubmit} className="space-y-3">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#717973]">Current Password</label>
                <input 
                  type="password" 
                  required
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  className="h-10 px-3 bg-[#fbf9f4] rounded-xl border border-[#c1c8c2] focus:ring-1 focus:ring-[#012d1d] focus:border-[#012d1d] outline-none text-xs"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#717973]">New Password</label>
                <input 
                  type="password" 
                  required
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  className="h-10 px-3 bg-[#fbf9f4] rounded-xl border border-[#c1c8c2] focus:ring-1 focus:ring-[#012d1d] focus:border-[#012d1d] outline-none text-xs"
                  placeholder="Min 6 characters"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#717973]">Confirm New Password</label>
                <input 
                  type="password" 
                  required
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  className="h-10 px-3 bg-[#fbf9f4] rounded-xl border border-[#c1c8c2] focus:ring-1 focus:ring-[#012d1d] focus:border-[#012d1d] outline-none text-xs"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-3">
                <button 
                  type="button"
                  onClick={() => setShowPasswordChange(false)}
                  className="px-4 py-2 border border-[#c1c8c2] text-xs font-bold rounded-lg cursor-pointer hover:bg-[#eae8e3]"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-[#012d1d] text-white text-xs font-bold rounded-lg cursor-pointer hover:bg-[#1b4332]"
                >
                  Update
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Mobile Bottom Floating Navigation Area matches template HTML */}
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
            onClick={() => onNavigateTo("/user/farmer/add-crop")}
            className="bg-[#012d1d] hover:bg-[#1b4332] text-white p-3 rounded-full shadow-md flex items-center justify-center cursor-pointer"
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
          className="flex flex-col items-center gap-1 text-[#012d1d] cursor-default"
        >
          <Settings className="h-5 w-5 stroke-[2.5]" />
          <span className="text-[9px] font-black">Settings</span>
        </button>
      </nav>
    </div>
  );
}
