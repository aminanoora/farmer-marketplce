import React, { useState } from "react";
import { 
  ArrowLeft, Edit2, Check, X, Sprout, ShoppingBag, Plus, 
  LayoutDashboard, Settings, BarChart3, HelpCircle, LogOut, 
  ChevronRight, Leaf, ShieldCheck, Award, Upload, Info, 
  Bell, Search, Menu, TrendingUp, TrendingDown, DollarSign,
  CheckCircle, Users, MapPin, Lightbulb
} from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";

interface FarmerAnalyticsPageProps {
  userEmail: string;
  userName?: string;
  userAvatar?: string;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
  productsList?: Product[];
}

export default function FarmerAnalyticsPage({
  userEmail,
  userName,
  userAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
  productsList = [],
}: FarmerAnalyticsPageProps) {
  const fullName = userName || "Rajesh Kumar";
  const avatarUrlState = userAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBeMnMxZZqwVTJVVu-lheqaAd7iLRcdslpA-nuuz2OM8NVoQyw5HCVuhm_APbJZenVs_zgYwznZ4Dy9xoJEPEGo2Xz6nlG20n9O0T1HmvirsxWgro1Ghx9ixJ4j70K03nMOkElSAejBYd37d9CssoY_Ce69I1_hvwAikVu_LlvJcFKQVVaqzWwB9ORaBN_13qn8_ibt_nyXOHyK1jx3uChrMdDnSS8j1cTlhUpDmlpNFVBn5ZH-eNzOTFhm4laQCMb5VBAiHky-oS8Z";

  const [timeRange, setTimeRange] = useState("Last 6 Months");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Dynamic values or professional mock data matching Krishi Market's scale
  const revenueData = timeRange === "Last 6 Months" ? [
    { month: "Apr", amount: 24200, label: "₹24.2k" },
    { month: "May", amount: 38100, label: "₹38.1k" },
    { month: "Jun", amount: 52400, label: "₹52.4k" },
    { month: "Jul", amount: 44000, label: "₹44.0k" },
    { month: "Aug", amount: 61000, label: "₹61.0k" },
    { month: "Sep", amount: 35000, label: "₹35.0k" },
  ] : [
    { month: "Q1", amount: 98000, label: "₹98k" },
    { month: "Q2", amount: 134500, label: "₹134k" },
    { month: "Q3", amount: 157200, label: "₹157k" },
    { month: "Q4", amount: 185000, label: "₹185k" },
  ];

  // Dynamic calculation for max bar height
  const maxAmount = Math.max(...revenueData.map(d => d.amount));

  return (
    <div className="min-h-screen bg-[#fbf9f4] font-sans text-[#1b1c19] pb-24">
      {/* Top Breadcrumb Return Row */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 pb-2 text-left">
        <button
          onClick={() => onNavigateTo("/user/farmer/my-products")}
          className="flex items-center gap-2 text-[#012d1d] hover:text-[#1b4332] text-xs font-black uppercase tracking-wider cursor-pointer transition-all hover:-translate-x-1"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" /> RETURN TO MY PRODUCE
        </button>
      </div>

      <div className="flex max-w-7xl mx-auto px-4 md:px-12 gap-8 text-left">
        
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
                className="flex items-center gap-3 bg-[#1b4332] text-white px-3.5 py-3 rounded-xl text-xs font-bold tracking-wide text-left cursor-default shadow-xs w-full"
              >
                <BarChart3 className="h-4 w-4 text-white" /> Analytics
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

        {/* Main Content Area */}
        <main className="flex-grow py-6 text-left min-w-0">
          
          {/* Main Title Section */}
          <header className="mb-8">
            <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-[#012d1d] tracking-tight mb-2">
              Analytics Dashboard
            </h2>
            <p className="text-sm md:text-base text-[#414844] font-medium">
              Track your cooperative sales patterns, yield revenue, buyer density, and seasonal crop forecasts.
            </p>
          </header>

          {/* 1. Performance Overview cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            
            {/* Total Revenue */}
            <div className="bg-white border border-[#E0DCD0] shadow-sm hover:shadow-[0_4px_20px_-4px_rgba(119,87,77,0.12)] hover:-translate-y-0.5 transition-all p-6 rounded-xl">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-extrabold text-[#717973] uppercase tracking-wider">Total Sales</span>
                <span className="text-[#1b4332] bg-[#c1ecd4] p-1.5 rounded-lg">
                  <DollarSign className="h-4 w-4" />
                </span>
              </div>
              <div className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">
                ₹2,45,820.00
              </div>
              <div className="mt-3 flex items-center gap-1 text-emerald-800 text-xs font-bold">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>+12% vs last month</span>
              </div>
            </div>

            {/* Orders Completed */}
            <div className="bg-white border border-[#E0DCD0] shadow-sm hover:shadow-[0_4px_20px_-4px_rgba(119,87,77,0.12)] hover:-translate-y-0.5 transition-all p-6 rounded-xl">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-extrabold text-[#717973] uppercase tracking-wider">Orders Filled</span>
                <span className="text-[#1b4332] bg-[#c1ecd4] p-1.5 rounded-lg">
                  <CheckCircle className="h-4 w-4" />
                </span>
              </div>
              <div className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">
                1,248
              </div>
              <div className="mt-3 flex items-center gap-1 text-emerald-800 text-xs font-bold">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>+8.4% growth</span>
              </div>
            </div>

            {/* Average Order Value */}
            <div className="bg-white border border-[#E0DCD0] shadow-sm hover:shadow-[0_4px_20px_-4px_rgba(119,87,77,0.12)] hover:-translate-y-0.5 transition-all p-6 rounded-xl">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-extrabold text-[#717973] uppercase tracking-wider">Avg Basket Value</span>
                <span className="text-amber-800 bg-amber-50 p-1.5 rounded-lg">
                  <ShoppingBag className="h-4 w-4" />
                </span>
              </div>
              <div className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">
                ₹1,970.00
              </div>
              <div className="mt-3 flex items-center gap-1 text-red-600 text-xs font-bold">
                <TrendingDown className="h-3.5 w-3.5" />
                <span>-2.1% decrease</span>
              </div>
            </div>

            {/* Retention Rate */}
            <div className="bg-white border border-[#E0DCD0] shadow-sm hover:shadow-[0_4px_20px_-4px_rgba(119,87,77,0.12)] hover:-translate-y-0.5 transition-all p-6 rounded-xl">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-extrabold text-[#717973] uppercase tracking-wider">Buyer Retention</span>
                <span className="text-[#1b4332] bg-[#c1ecd4] p-1.5 rounded-lg">
                  <Users className="h-4 w-4" />
                </span>
              </div>
              <div className="font-serif text-2xl md:text-3xl font-black text-[#012d1d]">
                76.2%
              </div>
              <div className="mt-3 flex items-center gap-1 text-[#1b4332] text-xs font-extrabold">
                <Award className="h-3.5 w-3.5 text-emerald-700" />
                <span>Premium Quality tier</span>
              </div>
            </div>

          </section>

          {/* 2. Monthly Trend Chart & Top Crops Bento Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            
            {/* Left Box: Monthly Revenue Interactive Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-[#c1c8c2]/50 p-6 flex flex-col h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif text-lg font-bold text-[#012d1d]">Monthly Sales Revenue</h3>
                <select 
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="bg-[#f5f3ee] border border-[#c1c8c2] rounded-lg text-xs font-semibold py-1 px-3 focus:ring-1 focus:ring-[#3f6653] cursor-pointer"
                >
                  <option value="Last 6 Months">Last 6 Months</option>
                  <option value="Yearly Breakdown">Yearly Breakdown</option>
                </select>
              </div>

              {/* Chart Body */}
              <div className="flex-grow flex items-end gap-4 relative pt-10 pb-4">
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-12 text-on-surface-variant opacity-10">
                  <div className="border-t border-dashed border-[#1b1c19] w-full h-0"></div>
                  <div className="border-t border-dashed border-[#1b1c19] w-full h-0"></div>
                  <div className="border-t border-dashed border-[#1b1c19] w-full h-0"></div>
                </div>

                <div className="flex-grow h-full flex items-end justify-around gap-2 z-10">
                  {revenueData.map((d, i) => {
                    const heightPercent = Math.max(12, Math.round((d.amount / maxAmount) * 100));
                    return (
                      <div 
                        key={d.month} 
                        className="flex-grow flex flex-col items-center h-full justify-end cursor-pointer"
                        onMouseEnter={() => setHoveredBar(i)}
                        onMouseLeave={() => setHoveredBar(null)}
                      >
                        <div className="relative w-full flex justify-center">
                          {hoveredBar === i && (
                            <div className="absolute -top-10 bg-[#012d1d] text-white text-[10px] px-2 py-1 rounded shadow-md z-20 font-bold">
                              {d.label}
                            </div>
                          )}
                          <div 
                            style={{ height: `${heightPercent}%` }}
                            className={`w-10 sm:w-16 rounded-t-lg transition-all duration-350 ${
                              hoveredBar === i 
                                ? "bg-[#1b4332] shadow-sm transform scale-x-105" 
                                : "bg-[#f0eee9] hover:bg-[#c1ecd4]"
                            }`}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-[#717973] mt-2 block">
                          {d.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Box: Top Yield Crops */}
            <div className="bg-white rounded-xl border border-[#c1c8c2]/50 p-6 h-[400px] flex flex-col">
              <h3 className="font-serif text-lg font-bold text-[#012d1d] mb-6">Top Revenue Crops</h3>
              
              <div className="space-y-6 flex-grow overflow-y-auto pr-1">
                
                {/* Product 1 */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-[#012d1d] flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#1b4332]"></span> 
                      Organic Basmati Rice
                    </span>
                    <span className="text-[#012d1d]">₹84,200</span>
                  </div>
                  <div className="w-full bg-[#f0eee9] rounded-full h-2">
                    <div className="bg-[#1b4332] h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>

                {/* Product 2 */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-[#012d1d] flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3f6653]"></span> 
                      Alphonso Mangoes
                    </span>
                    <span className="text-[#012d1d]">₹51,000</span>
                  </div>
                  <div className="w-full bg-[#f0eee9] rounded-full h-2">
                    <div className="bg-[#3f6653] h-2 rounded-full" style={{ width: "65%" }}></div>
                  </div>
                </div>

                {/* Product 3 */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-[#012d1d] flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3f6653]"></span> 
                      Kashmiri Saffron
                    </span>
                    <span className="text-[#012d1d]">₹48,500</span>
                  </div>
                  <div className="w-full bg-[#f0eee9] rounded-full h-2">
                    <div className="bg-[#3f6653] h-2 rounded-full" style={{ width: "52%" }}></div>
                  </div>
                </div>

                {/* Product 4 */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-[#012d1d] flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#717973]"></span> 
                      Organic Wild Honey
                    </span>
                    <span className="text-[#012d1d]">₹32,000</span>
                  </div>
                  <div className="w-full bg-[#f0eee9] rounded-full h-2">
                    <div className="bg-[#717973] h-2 rounded-full" style={{ width: "35%" }}></div>
                  </div>
                </div>

              </div>
            </div>

          </section>

          {/* 3. Seasonal Insights & Regional Demand Map */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Seasonal Insights */}
            <div className="bg-[#1b4332] text-white rounded-xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[280px]">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-white/10 p-2 rounded-lg text-amber-300">
                    <Lightbulb className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white">Seasonal Planting Insights</h3>
                </div>
                <p className="text-xs text-white/80 leading-relaxed max-w-md mb-6">
                  Based on urban commercial buyer data for this Quarter, central market intelligence recommends prioritizing winter vegetables and organic spice crops to cover expected supply shortages.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/10 backdrop-blur-xs border border-white/10 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-1.5 font-bold text-xs text-[#ffdcc2]">
                      <Sprout className="h-3.5 w-3.5" />
                      <span>Hybrid Winter Greens</span>
                    </div>
                    <p className="text-[11px] text-white/70 font-semibold">+45% Projected Demand spike</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-xs border border-white/10 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-1.5 font-bold text-xs text-[#ffdcc2]">
                      <Leaf className="h-3.5 w-3.5" />
                      <span>Root Vegetables</span>
                    </div>
                    <p className="text-[11px] text-white/70 font-semibold">Localized urban supply deficit</p>
                  </div>
                </div>
              </div>

              {/* Decorative Blur Bubble */}
              <div className="absolute -right-16 -bottom-16 w-44 h-44 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* Regional Map Heatmap card */}
            <div className="bg-white rounded-xl border border-[#c1c8c2]/50 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-lg font-bold text-[#012d1d]">Direct Consumer Density</h3>
                <span className="text-[11px] font-bold text-[#717973] flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-red-600" />
                  Primary Hub: Bengaluru
                </span>
              </div>

              {/* Mini Map simulation background */}
              <div className="relative w-full h-[160px] bg-[#f5f3ee] border border-[#c1c8c2]/30 rounded-lg overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-40 mix-blend-multiply">
                  <img 
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400" 
                    alt="Map Grid" 
                    className="w-full h-full object-cover filter grayscale scale-110" 
                  />
                </div>

                {/* Hotspots */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {/* Localized pulsating indicators */}
                  <div className="absolute top-[40%] left-[30%]">
                    <div className="absolute -inset-2 bg-[#1b4332]/35 rounded-full animate-ping" />
                    <div className="w-3.5 h-3.5 bg-[#012d1d] rounded-full border-2 border-white shadow-sm" />
                  </div>
                  <div className="absolute top-[65%] left-[55%]">
                    <div className="absolute -inset-4 bg-emerald-700/20 rounded-full animate-pulse" />
                    <div className="w-5 h-5 bg-[#1b4332] rounded-full border-2 border-white shadow-sm" />
                  </div>
                  <div className="absolute top-[25%] left-[70%]">
                    <div className="absolute -inset-1 bg-[#1b4332]/40 rounded-full animate-ping" />
                    <div className="w-2.5 h-2.5 bg-[#012d1d] rounded-full border-2 border-white shadow-sm" />
                  </div>
                </div>

                <div className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-xs px-2 py-1 rounded border border-[#c1c8c2] text-[10px] font-extrabold text-[#012d1d] flex items-center gap-2 shadow-xs">
                  <span className="w-2 h-2 bg-[#012d1d] rounded-full inline-block" /> High Coop Orders
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4 text-center divide-x divide-[#c1c8c2]/50">
                <div>
                  <p className="text-[10px] font-bold text-[#717973]">Bengaluru</p>
                  <p className="text-xs font-black text-[#012d1d] mt-0.5">42% Volume</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#717973]">Mumbai</p>
                  <p className="text-xs font-black text-[#012d1d] mt-0.5">28% Volume</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#717973]">Delhi NCR</p>
                  <p className="text-xs font-black text-[#012d1d] mt-0.5">15% Volume</p>
                </div>
              </div>

            </div>

          </section>

        </main>

      </div>

      {/* Mobile Bottom Bar for Farmer Path */}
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
            className="bg-[#012d1d] text-white p-3 rounded-full shadow-md flex items-center justify-center cursor-pointer"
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
