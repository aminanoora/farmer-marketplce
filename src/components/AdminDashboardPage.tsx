import React, { useState } from "react";
import { 
  ShieldCheck, LayoutDashboard, Users, Sprout, ShoppingBag, 
  Settings, LogOut, CheckCircle, AlertCircle, Search, 
  Bell, Eye, Trash2, Check, X, ShieldAlert, TrendingUp, 
  DollarSign, RefreshCw, LockKeyhole, Calendar, ChevronDown, 
  UserPlus, Truck, CircleAlert, XCircle, ArrowLeft, MessageSquare, 
  HelpCircle, Globe, CheckCircle2, ClipboardCheck, Barcode, MoreVertical,
  Ban, Edit3, ChevronRight, Award, BarChart3, ArrowUpRight, ArrowDownRight
} from "lucide-react";
import { Farmer, Product } from "../types";

interface AdminDashboardPageProps {
  userEmail: string;
  userName?: string;
  farmersList: Farmer[];
  productsList: Product[];
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  onToggleVerifyFarmer: (id: string) => void;
  onUpdateFarmer: (updated: Farmer) => void;
  onDeleteFarmer: (farmerId: string) => void;
  onToggleBlockFarmer: (farmerId: string) => void;
  onToggleProductStock: (id: string) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateProduct: (updated: Product) => void;
  setNotification: (msg: string | null) => void;
  onAddFarmer: (newFarmer: Farmer) => void;
}

export default function AdminDashboardPage({
  userEmail,
  userName,
  farmersList,
  productsList,
  onNavigateTo,
  onSignOut,
  onToggleVerifyFarmer,
  onUpdateFarmer,
  onDeleteFarmer,
  onToggleBlockFarmer,
  onToggleProductStock,
  onDeleteProduct,
  onUpdateProduct,
  setNotification,
  onAddFarmer,
}: AdminDashboardPageProps) {
  const [activeTab, setActiveTab ] = useState<"overview" | "orders" | "farmers" | "products" | "analytics" | "settings">("overview");
  const [activeMenuOrderId, setActiveMenuOrderId] = useState<string | null>(null);
  const [viewingOrder, setViewingOrder] = useState<any | null>(null);
  const [editingOrder, setEditingOrder] = useState<any | null>(null);
  const [editCustomer, setEditCustomer] = useState("");
  const [editFarm, setEditFarm] = useState("");
  const [editAmount, setEditAmount] = useState(0);
  const [editStatus, setEditStatus] = useState("");
  const [editDate, setEditDate] = useState("");

  // Farmer management states
  const [activeMenuFarmerId, setActiveMenuFarmerId] = useState<string | null>(null);
  const [viewingFarmer, setViewingFarmer] = useState<Farmer | null>(null);
  const [editingFarmer, setEditingFarmer] = useState<Farmer | null>(null);
  const [editFarmerName, setEditFarmerName] = useState("");
  const [editFarmerFarmName, setEditFarmerFarmName] = useState("");
  const [editFarmerSpeciality, setEditFarmerSpeciality] = useState("");
  const [editFarmerLocation, setEditFarmerLocation] = useState("");
  const [editFarmerBio, setEditFarmerBio] = useState("");

  const [viewingFarmerDetailsId, setViewingFarmerDetailsId] = useState<string | null>(null);
  const [viewingProductDetailsId, setViewingProductDetailsId] = useState<string | null>(null);

  // States for editing a product
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editProductName, setEditProductName] = useState("");
  const [editProductPrice, setEditProductPrice] = useState<number>(0);
  const [editProductUnit, setEditProductUnit] = useState("");
  const [editProductCategory, setEditProductCategory] = useState("");
  const [editProductDescription, setEditProductDescription] = useState("");

  const [userRoleFilter, setUserRoleFilter] = useState<"All" | "Farmer" | "Consumer" | "Admin">("All");

  const getUserRole = (f: Farmer): "Farmer" | "Consumer" | "Admin" => {
    if (f.id === "farm2" || f.id === "farm4" || f.id.endsWith("Consumer")) {
      return "Consumer";
    }
    if (f.id === "admin_user" || f.id.includes("admin")) {
      return "Admin";
    }
    return "Farmer";
  };

  // States for adding a new farmer
  const [isAddFarmerOpen, setIsAddFarmerOpen] = useState(false);
  const [newFarmerName, setNewFarmerName] = useState("");
  const [newFarmerFarmName, setNewFarmerFarmName] = useState("");
  const [newFarmerSpeciality, setNewFarmerSpeciality] = useState("");
  const [newFarmerLocation, setNewFarmerLocation] = useState("");
  const [newFarmerBio, setNewFarmerBio] = useState("");
  const [newFarmerAvatar, setNewFarmerAvatar] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [commissionRate, setCommissionRate] = useState(3.5);
  const [broadcastMessage, setBroadcastMessage] = useState("Direct trade routes for state mango yields are now fully certified.");
  const [isBroadcastSaving, setIsBroadcastSaving] = useState(false);
  const [dateRange, setDateRange] = useState("Oct 01, 2023 - Oct 31, 2023");
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);

  // Analytics tab specific states
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number>(7);
  const [analyticsChartMetric, setAnalyticsChartMetric] = useState<"Revenue" | "Volume">("Revenue");
  const [regionalSortBy, setRegionalSortBy] = useState<"region" | "orders" | "revenue" | "growth">("revenue");
  const [regionalSortOrder, setRegionalSortOrder] = useState<"asc" | "desc">("desc");
  const [forecastGrowthSlider, setForecastGrowthSlider] = useState<number>(15);
  const [forecastSeasonMultiplier, setForecastSeasonMultiplier] = useState<number>(1.2);

  // Administrative Audit Log Simulator
  const [logs, setLogs] = useState([
    { id: 1, action: "New Crop Listed", target: "Green Roots listed fresh millet grains", time: "2 mins ago", type: "success", icon: "add_task" },
    { id: 2, action: "Wholesale Inquiry", target: "Inquiry from Gourmet Foods on organic carrots", time: "15 mins ago", type: "info", icon: "chat_bubble" },
    { id: 3, action: "Farmer Verified", target: "Ramesh Patel (Id: farm3) approved by administrator", time: "1 hour ago", type: "success", icon: "verified" },
    { id: 4, action: "Order Cancelled", target: "Order #KM-1018 terminated by customer", time: "3 hours ago", type: "error", icon: "cancel" },
    { id: 5, action: "Payout Released", target: "Payout of ₹42,000 dispatched to Desai Farms", time: "5 hours ago", type: "info", icon: "payments" },
  ]);

  // Orders Ledger state
  const [orders, setOrders] = useState([
    { id: "KM-1024", date: "Oct 24, 2023", customer: "Rahul Sharma", farm: "Desai Farms", amount: 12400, status: "Shipped" },
    { id: "KM-1023", date: "Oct 24, 2023", customer: "Sita Gupta", farm: "Green Roots", amount: 8150, status: "Processing" },
    { id: "KM-1022", date: "Oct 23, 2023", customer: "Aman Verma", farm: "Harvest Gold", amount: 5600, status: "Delivered" },
    { id: "KM-1021", date: "Oct 23, 2023", customer: "Priya Das", farm: "Sunny Orchards", amount: 18200, status: "Shipped" },
    { id: "KM-1020", date: "Oct 22, 2023", customer: "Vikram Raj", farm: "Earth's Best", amount: 3900, status: "Delivered" },
    { id: "KM-1019", date: "Oct 22, 2023", customer: "Neha Kapoor", farm: "Desai Farms", amount: 11000, status: "Processing" },
  ]);

  const addLog = (action: string, target: string, type: "success" | "error" | "info" = "info", icon: string = "add_task") => {
    setLogs((prev) => [
      { id: Date.now(), action, target, time: "Just now", type, icon },
      ...prev.slice(0, 5)
    ]);
  };

  const handleUpdateCommission = () => {
    setNotification(`Market commission rate successfully adjusted to ${commissionRate}%`);
    setTimeout(() => setNotification(null), 3000);
    addLog("Commission Adjusted", `Surcharge set to ${commissionRate}% for regional traders`, "info", "payments");
  };

  const handleUpdateBroadcast = () => {
    setIsBroadcastSaving(true);
    setTimeout(() => {
      setIsBroadcastSaving(false);
      setNotification("Global portal notice broadcasted successfully!");
      setTimeout(() => setNotification(null), 3000);
      addLog("Broadcast Updated", `"${broadcastMessage.slice(0, 30)}..." published live`, "info", "chat_bubble");
    }, 800);
  };

  const handleStatusChange = (orderId: string, currentStatus: string) => {
    const statuses = ["Processing", "Shipped", "Delivered"];
    const currentIndex = statuses.indexOf(currentStatus);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    
    setOrders((prev) => 
      prev.map((o) => o.id === orderId ? { ...o, status: nextStatus } : o)
    );
    
    setNotification(`Order #${orderId} state transitioned to ${nextStatus.toUpperCase()}`);
    setTimeout(() => setNotification(null), 2500);
    addLog("Order Updated", `Order #${orderId} was marked as ${nextStatus}`, "success", "add_task");
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] font-sans text-[#1b1c19]">
      
      {/* Top Banner Navigation Row for Quick Exit */}
      <div className="w-full bg-white border-b border-[#c1c8c2]/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-16">
          <div className="flex items-center gap-6">
            <h1 className="font-serif text-lg md:text-xl font-bold text-[#012d1d] flex items-center gap-2 select-none">
              <ShieldCheck className="h-5 w-5 text-[#012d1d]" />
              Krishi Market Admin
            </h1>
            
            {/* Quick Links */}
            <div className="hidden md:flex gap-6 text-xs font-bold text-[#717973] uppercase tracking-wider">
              <span className="text-[#012d1d] border-b-2 border-[#012d1d] pb-5">Overview Lounge</span>
              <button onClick={() => onNavigateTo("/")} className="hover:text-[#012d1d] transition-colors">Marketplace View</button>
              <button 
                onClick={() => {
                  setNotification("Regional cooperative delivery routes operate normally.");
                  setTimeout(() => setNotification(null), 3000);
                }} 
                className="hover:text-[#012d1d] transition-colors"
              >
                Logistics Hub
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                setNotification("System alerts are monitored live. No urgent vulnerabilities detected.");
                setTimeout(() => setNotification(null), 3000);
              }}
              className="p-1 px-1.5 rounded-full hover:bg-[#eae8e3] text-[#414844] relative transition-colors"
              title="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white" />
            </button>
            <button 
              onClick={() => {
                setNotification("Operations Support: admin-portal@krishimarket.gov.in");
                setTimeout(() => setNotification(null), 4000);
              }}
              className="p-1 rounded-full hover:bg-[#eae8e3] text-[#414844] transition-colors"
              title="Help Center"
            >
              <HelpCircle className="h-5 w-5" />
            </button>
            
            {/* Minimal Avatar info */}
            <div className="flex items-center gap-2 pl-3 border-l border-[#c1c8c2]">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-[#c1c8c2]">
                <img 
                  alt="Admin profile" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCz_ah_SKHDSnI9UkY3h5DaWOMGQjW-K1rKbiNUBEaJsgvFFfm17rDTNkHeRI_L4q93cNjruTBrSLAui7oupYxQuDIwgDDkobNwpQM6M5n3dXFU9M-wlGHKyz2Q-PSrOeF4pkwxVwCpstT-wERi7Ygb8ZvICs-xuu9_FRchr8nUyC_fROLzuGUEYo4UienOou732gECOiuXw9KMzdRpFJl6IUhAhCfaEyp0BQsWsza2XmRA7cO2nM_ccNVCgthOgnLp3tUK3ZvlHDa6"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="hidden lg:inline text-xs font-black text-[#012d1d]">Admin Console</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 px-6 md:px-12 py-8">
        
        {/* SIDEBAR NAVIGATION PANEL */}
        <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6 text-left">
          
          {/* Main Console Box card */}
          <div className="p-4 bg-[#1b4332] rounded-2xl border border-[#c1c8c2]/30 text-white shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#012d1d] rounded-xl flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-[#c1ecd4]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black truncate">Regional Board</p>
                <span className="text-[10px] text-[#c1ecd4] font-bold uppercase tracking-wider block">
                  Security Level 1A
                </span>
              </div>
            </div>
          </div>

          <nav className="flex flex-col gap-1 bg-white p-2 rounded-2xl border border-[#c1c8c2]/50">
            <button 
              onClick={() => { setActiveTab("overview"); setViewingFarmerDetailsId(null); setViewingProductDetailsId(null); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide transition-colors text-left cursor-pointer w-full ${
                activeTab === "overview" && !viewingFarmerDetailsId && !viewingProductDetailsId
                  ? "bg-[#012d1d] text-white" 
                  : "text-[#414844] hover:bg-[#eae8e3]"
              }`}
            >
              <LayoutDashboard className="h-4.5 w-4.5 shrink-0" />
              <span>Overview</span>
            </button>
            
            <button 
              onClick={() => { setActiveTab("orders"); setViewingFarmerDetailsId(null); setViewingProductDetailsId(null); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide transition-colors text-left cursor-pointer w-full ${
                activeTab === "orders" 
                  ? "bg-[#012d1d] text-white" 
                  : "text-[#414844] hover:bg-[#eae8e3]"
              }`}
            >
              <ShoppingBag className="h-4.5 w-4.5 shrink-0" />
              <span>Latest Orders</span>
              <span className="ml-auto text-[9px] bg-red-50 text-red-700 font-extrabold px-1.5 py-0.5 rounded-full">
                {orders.filter(o => o.status === "Processing").length} NEW
              </span>
            </button>

            <button 
              onClick={() => { setActiveTab("farmers"); setViewingFarmerDetailsId(null); setViewingProductDetailsId(null); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide transition-colors text-left cursor-pointer w-full ${
                activeTab === "farmers" 
                  ? "bg-[#012d1d] text-white" 
                  : "text-[#414844] hover:bg-[#eae8e3]"
              }`}
            >
              <Users className="h-4.5 w-4.5 shrink-0" />
              <span>Users</span>
              <span className="ml-auto text-[9px] bg-[#c1ecd4] text-[#012d1d] font-extrabold px-1.5 py-0.5 rounded-full">
                {farmersList.length} members
              </span>
            </button>

            <button 
              onClick={() => { setActiveTab("products"); setViewingFarmerDetailsId(null); setViewingProductDetailsId(null); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide transition-colors text-left cursor-pointer w-full ${
                activeTab === "products" 
                  ? "bg-[#012d1d] text-white" 
                  : "text-[#414844] hover:bg-[#eae8e3]"
              }`}
            >
              <Sprout className="h-4.5 w-4.5 shrink-0" />
              <span>Manage Listings</span>
            </button>

            <button 
              onClick={() => { setActiveTab("analytics"); setViewingFarmerDetailsId(null); setViewingProductDetailsId(null); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide transition-colors text-left cursor-pointer w-full ${
                activeTab === "analytics" 
                  ? "bg-[#012d1d] text-white" 
                  : "text-[#414844] hover:bg-[#eae8e3]"
              }`}
            >
              <BarChart3 className="h-4.5 w-4.5 shrink-0" />
              <span>Platform Analytics</span>
            </button>

            <button 
              onClick={() => { setActiveTab("settings"); setViewingFarmerDetailsId(null); setViewingProductDetailsId(null); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide transition-colors text-left cursor-pointer w-full ${
                activeTab === "settings" 
                  ? "bg-[#012d1d] text-white" 
                  : "text-[#414844] hover:bg-[#eae8e3]"
              }`}
            >
              <Settings className="h-4.5 w-4.5 shrink-0" />
              <span>Consolidated Settings</span>
            </button>
          </nav>

          {/* Storage usage block from the template */}
          <div className="p-4 bg-white rounded-2xl border border-[#c1c8c2]/50 space-y-3">
            <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Storage Allocation</span>
            <div className="w-full bg-[#fbf9f4] h-2 rounded-full overflow-hidden border border-[#c1c8c2]/30">
              <div className="bg-[#012d1d] h-full rounded-full" style={{ width: "65%" }}></div>
            </div>
            <div className="flex justify-between items-center text-[10px] font-bold text-[#717973]">
              <span>6.5 GB Allocated</span>
              <span>10 GB Max</span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#c1c8c2]/50 space-y-2">
            <button
              onClick={() => {
                onSignOut();
                onNavigateTo("/");
              }}
              className="flex items-center gap-3 text-red-700 hover:bg-red-50/50 px-4 py-2.5 rounded-xl text-xs font-black text-left cursor-pointer w-full uppercase tracking-wider"
            >
              <LogOut className="h-4.5 w-4.5 text-red-600" />
              <span>Admin Exit</span>
            </button>
          </div>
        </aside>

        {/* MAIN BODY DYNAMIC CONTAINER */}
        <main className="flex-grow text-left min-w-0">
          
          {/* TAB 1: MASTER OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-fade-in text-left">
              
              {/* Dynamic Header with Date picker simulation */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-3xl md:text-5xl font-black text-[#012d1d]">
                    Admin Overview
                  </h2>
                  <p className="text-xs text-[#717973] font-semibold mt-1">
                    Monitoring the pulse of Krishi Market ecosystem.
                  </p>
                </div>

                {/* Simulated Date Picker Widget */}
                <div className="relative">
                  <button 
                    onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
                    className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-[#c1c8c2] text-xs font-bold text-[#012d1d] hover:bg-[#fbf9f4] transition-colors cursor-pointer select-none"
                  >
                    <Calendar className="h-4 w-4 text-[#012d1d]" />
                    <span>{dateRange}</span>
                    <ChevronDown className="h-3 w-3 text-[#717973]" />
                  </button>

                  {isDateDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-[#c1c8c2]/50 py-1.5 z-40">
                      {[
                        "Oct 01, 2023 - Oct 31, 2023",
                        "Nov 01, 2023 - Nov 30, 2023",
                        "Dec 01, 2023 - Dec 31, 2023",
                        "Current Calendar Year"
                      ].map((range) => (
                        <button
                          key={range}
                          onClick={() => {
                            setDateRange(range);
                            setIsDateDropdownOpen(false);
                            setNotification(`Interval set: metrics recalculating for ${range}`);
                            setTimeout(() => setNotification(null), 3000);
                          }}
                          className="w-full text-left px-4 py-2 text-2xs font-bold hover:bg-[#fbf9f4] text-[#1b1c19]"
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* THREE CORE METRICS GRID FROM TEMPLATE */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Metric 1 */}
                <div className="bg-white border border-[#E0DCD0] p-6 rounded-2xl hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <span className="p-3 bg-[#c1ecd4] rounded-xl text-[#012d1d]">
                      <DollarSign className="h-6 w-6" />
                    </span>
                    <div className="flex items-center text-xs font-black text-[#012d1d] bg-[#c1ecd4]/60 px-2.5 py-1 rounded-full gap-1">
                      <TrendingUp className="h-3 w-3" />
                      <span>12.5%</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Total Commission Turnover</span>
                    <h3 className="font-serif text-3xl font-black text-[#012d1d] mt-1">₹4,52,000</h3>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="bg-white border border-[#E0DCD0] p-6 rounded-2xl hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <span className="p-3 bg-[#c1ecd4] rounded-xl text-[#012d1d]">
                      <Truck className="h-6 w-6" />
                    </span>
                    <div className="flex items-center text-xs font-black text-[#012d1d] bg-[#c1ecd4]/60 px-2.5 py-1 rounded-full gap-1">
                      <TrendingUp className="h-3 w-3" />
                      <span>8.2%</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Active Orders Lifecycle</span>
                    <h3 className="font-serif text-3xl font-black text-[#012d1d] mt-1">{orders.length}</h3>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="bg-white border border-[#E0DCD0] p-6 rounded-2xl hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <span className="p-3 bg-[#c1ecd4] rounded-xl text-[#012d1d]">
                      <UserPlus className="h-6 w-6" />
                    </span>
                    <div className="flex items-center text-xs font-black text-[#012d1d] bg-[#c1ecd4]/60 px-2.5 py-1 rounded-full gap-1">
                      <TrendingUp className="h-3 w-3" />
                      <span>24%</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Registered Producers</span>
                    <h3 className="font-serif text-3xl font-black text-[#012d1d] mt-1">{farmersList.length}</h3>
                  </div>
                </div>

              </div>

              {/* TWO COLUMN ROW CONTENT */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                
                {/* LEFT 8 STATS COLUMN */}
                <div className="lg:col-span-8 space-y-8 text-left">
                  
                  {/* Latest Orders Segment */}
                  <section className="bg-white rounded-xl border border-[#c1c8c2] overflow-hidden">
                    <div className="px-6 py-4 border-b border-[#c1c8c2] flex justify-between items-center bg-[#fbf9f4]/50">
                      <h3 className="font-serif text-lg font-black text-[#012d1d]">Latest Orders Ledger</h3>
                      <button 
                        onClick={() => setActiveTab("orders")}
                        className="text-[#012d1d] font-bold text-xs hover:underline uppercase tracking-wider"
                      >
                        Launch Interactive Management
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-[#fbf9f4] text-[#717973] font-black text-[10px] uppercase tracking-widest border-b border-[#c1c8c2]">
                          <tr>
                            <th className="px-6 py-3">Order SKU</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Customer Profile</th>
                            <th className="px-6 py-3">Farm Landmark</th>
                            <th className="px-6 py-3">Cooperative Sum</th>
                            <th className="px-6 py-3 text-right">Verification Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#c1c8c2]/40 text-xs font-semibold text-[#414844]">
                          {orders.slice(0, 5).map((order) => (
                            <tr 
                              key={order.id} 
                              onClick={() => handleStatusChange(order.id, order.status)}
                              className="hover:bg-[#fbf9f4] transition-colors cursor-pointer"
                              title="Click to transition order state"
                            >
                              <td className="px-6 py-4 font-black text-[#012d1d]">#{order.id}</td>
                              <td className="px-6 py-4 text-[#717973]">{order.date}</td>
                              <td className="px-6 py-4">{order.customer}</td>
                              <td className="px-6 py-4 text-emerald-800">{order.farm}</td>
                              <td className="px-6 py-4 font-black text-[#012d1d]">₹{order.amount.toLocaleString()}</td>
                              <td className="px-6 py-4 text-right">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                  order.status === "Shipped" 
                                    ? "bg-blue-50 text-blue-700 border border-blue-200" 
                                    : order.status === "Delivered"
                                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                    : "bg-amber-50 text-amber-700 border border-amber-200"
                                }`}>
                                  {order.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  {/* COOPERATIVE ECONOMIC CONTROLS */}
                  <div className="bg-white border border-[#c1c8c2]/80 rounded-2xl p-6 space-y-6">
                    <h3 className="font-serif text-lg font-black text-[#012d1d] border-b border-[#c1c8c2]/50 pb-3">
                      Cooperative Economic Controls
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Left: Commission Adjustment */}
                      <div className="space-y-3">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-[#414844] uppercase tracking-wider">Trading Platform Surcharge</span>
                          <span className="text-[#012d1d]">{commissionRate}% Surcharge</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range"
                            min="1.0"
                            max="10.0"
                            step="0.5"
                            value={commissionRate}
                            onChange={(e) => setCommissionRate(parseFloat(e.target.value))}
                            className="w-full accent-[#012d1d] h-1.5 bg-[#f0eee9] rounded-lg appearance-none cursor-pointer"
                          />
                          <button 
                            onClick={handleUpdateCommission}
                            className="px-4 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shrink-0 cursor-pointer"
                          >
                            Adjust
                          </button>
                        </div>
                        <p className="text-[10px] text-[#717973] leading-relaxed font-semibold">
                          Adjusting rate impacts cooperative trade fees pooled to construct storage silos.
                        </p>
                      </div>

                      {/* Right: Global Portal Notices */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-[#414844] uppercase tracking-wider">
                          Marketplace Broadcast Notice
                        </label>
                        <div className="flex gap-2">
                          <input 
                            type="text"
                            value={broadcastMessage}
                            onChange={(e) => setBroadcastMessage(e.target.value)}
                            className="flex-grow text-xs font-semibold px-3 h-10 border-2 border-[#c1c8c2] bg-[#fbf9f4] focus:ring-0 focus:border-[#012d1d] outline-none rounded-xl"
                            placeholder="Type notice message..."
                          />
                          <button
                            onClick={handleUpdateBroadcast}
                            disabled={isBroadcastSaving}
                            className="px-4 bg-[#1b4332] text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#012d1d] disabled:bg-[#a5d0b9] shrink-0 cursor-pointer"
                          >
                            Publish
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

                {/* RIGHT 4 SIDEBAR WIDGETS COLUMN */}
                <div className="lg:col-span-4 space-y-8 text-left">
                  
                  {/* PLATFORM HEALTH BLOCK FROM TEMPLATE */}
                  <section className="bg-white rounded-xl border border-[#c1c8c2] p-6 space-y-5">
                    <h3 className="font-serif text-lg font-black text-[#012d1d] border-b border-[#c1c8c2]/50 pb-2">
                      Platform Health
                    </h3>

                    <div className="space-y-4">
                      {/* Active Users Bar */}
                      <div>
                        <div className="flex justify-between items-center mb-1 text-xs font-bold">
                          <span className="text-[#414844] uppercase tracking-wider text-[10px]">Active Stakeholders</span>
                          <span className="text-[#012d1d]">1,420 Live</span>
                        </div>
                        <div className="w-full bg-[#fbf9f4] h-2.5 rounded-full overflow-hidden border border-[#c1c8c2]/40">
                          <div className="bg-[#012d1d] h-full rounded-full" style={{ width: "78%" }} />
                        </div>
                      </div>

                      {/* Diagnostic status indicator */}
                      <div className="flex items-center gap-3 bg-[#c1ecd4]/40 p-3 rounded-xl border border-emerald-100">
                        <div className="w-8 h-8 rounded-full bg-[#c1ecd4] flex items-center justify-center shrink-0">
                          <Check className="h-4.5 w-4.5 text-[#012d1d] stroke-[3]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-2xs font-extrabold text-[#002114] uppercase tracking-wider">System Status</p>
                          <p className="text-[11px] text-[#274e3d] font-bold truncate">Operational - Certificates secure</p>
                        </div>
                      </div>

                      {/* Scheduled Maintenance Warning Notice */}
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex gap-3 items-start">
                        <CircleAlert className="h-4.5 w-4.5 text-amber-700 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-2xs font-extrabold text-[#2e1500] uppercase tracking-wider">Database Maintenance</p>
                          <p className="text-[10px] text-amber-900 leading-snug font-semibold mt-0.5">
                            Scheduled backup optimization window: Oct 28, 02:00 AM IST.
                          </p>
                        </div>
                      </div>

                    </div>
                  </section>

                  {/* RECENT ACTIVITY TIMELINE */}
                  <section className="bg-white rounded-xl border border-[#c1c8c2] overflow-hidden">
                    <div className="px-6 py-4 border-b border-[#c1c8c2] bg-[#fbf9f4]/50">
                      <h3 className="font-serif text-lg font-black text-[#012d1d]">Recent Activity</h3>
                    </div>

                    <div className="p-6 space-y-6 relative">
                      {/* Decorative vertical timeline connector line */}
                      <div className="absolute left-[35px] top-6 bottom-6 w-0.5 bg-[#c1c8c2]/60" />

                      {logs.map((log) => (
                        <div key={log.id} className="flex gap-4 relative z-10 text-xs">
                          <div className="w-8 h-8 rounded-full bg-white border-2 border-[#012d1d] flex items-center justify-center shrink-0 shadow-sm">
                            {log.icon === "add_task" ? (
                              <ClipboardCheck className="h-4 w-4 text-[#012d1d]" />
                            ) : log.icon === "chat_bubble" ? (
                              <MessageSquare className="h-4 w-4 text-[#012d1d]" />
                            ) : log.icon === "verified" ? (
                              <ShieldCheck className="h-4 w-4 text-emerald-800" />
                            ) : log.icon === "cancel" ? (
                              <XCircle className="h-4 w-4 text-red-600" />
                            ) : (
                              <DollarSign className="h-4 w-4 text-[#012d1d]" />
                            )}
                          </div>
                          
                          <div className="flex-1 space-y-0.5 min-w-0">
                            <p className="font-black text-[#1b1c19] text-2xs uppercase tracking-wider">{log.action}</p>
                            <p className="text-[#414844] font-semibold text-[11px] leading-snug break-words">
                              {log.target}
                            </p>
                            <p className="text-[9px] text-[#717973] font-bold uppercase tracking-wider">
                              {log.time}
                            </p>
                          </div>
                        </div>
                      ))}

                    </div>

                    <div className="px-6 py-3 border-t border-[#c1c8c2]/40 text-center bg-[#fbf9f4]/20">
                      <button 
                        onClick={() => {
                          setNotification("Consolidated system audit logs retrieved from regional memory pool.");
                          setTimeout(() => setNotification(null), 3000);
                        }}
                        className="text-xs font-black text-[#012d1d] hover:underline uppercase tracking-widest"
                      >
                        Retreive Full Audit Keystore
                      </button>
                    </div>

                  </section>

                </div>

              </div>

            </div>
          )}

          {/* TAB 2: INTERACTIVE ORDER MANAGEMENT TAB */}
          {activeTab === "orders" && (
            <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 space-y-6 animate-fade-in text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#c1c8c2] pb-4">
                <div>
                  <h3 className="font-serif text-xl font-black text-[#012d1d]">Direct Orders Management</h3>
                  <p className="text-xs text-[#717973] font-semibold mt-1">
                    Mark orders as Shipped, Processing, or Delivered. Click on any row to toggle its lifecycle.
                  </p>
                </div>
                
                {/* Search orders */}
                <div className="relative w-full md:w-72">
                  <Search className="h-4.5 w-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#717973]" />
                  <input 
                    type="text"
                    placeholder="Search by customer name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-xs font-bold pl-9 pr-4 h-10 border-2 border-[#c1c8c2] bg-[#fbf9f4] rounded-xl focus:ring-0 focus:border-[#012d1d] outline-none"
                  />
                </div>
              </div>

              {/* Dynamic Table listing all simulated orders */}
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#fbf9f4] text-[#717973] font-black text-[10px] uppercase tracking-wider border-b border-[#c1c8c2]">
                    <tr>
                      <th className="py-3 px-4">Order SKU ID</th>
                      <th className="py-3 px-4">Registration Date</th>
                      <th className="py-3 px-4">Customer Name</th>
                      <th className="py-3 px-4">Farm Landmark</th>
                      <th className="py-3 px-4">Direct Amount</th>
                      <th className="py-3 px-4 text-center">Lifecycle Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#c1c8c2]/30 text-xs font-semibold text-[#414844]">
                    {orders
                      .filter(o => o.customer.toLowerCase().includes(searchQuery.toLowerCase()) || o.farm.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((order) => (
                        <tr key={order.id} className="hover:bg-[#fbf9f4] transition-colors">
                          <td className="py-4 px-4 font-black text-[#012d1d]">#{order.id}</td>
                          <td className="py-4 px-4 text-[#717973]">{order.date}</td>
                          <td className="py-4 px-4">{order.customer}</td>
                          <td className="py-4 px-4 text-emerald-800">{order.farm}</td>
                          <td className="py-4 px-4 font-black">₹{order.amount.toLocaleString()}</td>
                          <td className="py-4 px-4 text-center">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                              order.status === "Shipped" 
                                ? "bg-blue-50 text-blue-700 border border-blue-200" 
                                : order.status === "Delivered"
                                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-right relative">
                            <div className="inline-block text-left relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveMenuOrderId(activeMenuOrderId === order.id ? null : order.id);
                                }}
                                className="p-2 text-[#717973] hover:text-[#012d1d] hover:bg-[#f0eee9] rounded-full transition-colors cursor-pointer inline-flex items-center justify-center"
                                title="Actions"
                              >
                                <MoreVertical className="h-5 w-5" />
                              </button>

                              {activeMenuOrderId === order.id && (
                                <>
                                  <div 
                                    className="fixed inset-0 z-20" 
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setActiveMenuOrderId(null);
                                    }}
                                  />
                                  <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-[#c1c8c2] py-1.5 z-30 text-left">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setViewingOrder(order);
                                        setActiveMenuOrderId(null);
                                      }}
                                      className="w-full px-4 py-2.5 text-2xs font-extrabold uppercase tracking-wider text-[#414844] hover:bg-[#fbf9f4] hover:text-[#012d1d] flex items-center gap-2 transition-colors cursor-pointer text-left"
                                    >
                                      <Eye className="h-3.5 w-3.5" />
                                      <span>Complete Details</span>
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setEditingOrder(order);
                                        setEditCustomer(order.customer);
                                        setEditFarm(order.farm);
                                        setEditAmount(order.amount);
                                        setEditStatus(order.status);
                                        setEditDate(order.date);
                                        setActiveMenuOrderId(null);
                                      }}
                                      className="w-full px-4 py-2.5 text-2xs font-extrabold uppercase tracking-wider text-[#414844] hover:bg-[#fbf9f4] hover:text-[#012d1d] flex items-center gap-2 transition-colors cursor-pointer text-left"
                                    >
                                      <Settings className="h-3.5 w-3.5" />
                                      <span>Edit Order</span>
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleStatusChange(order.id, order.status);
                                        setActiveMenuOrderId(null);
                                      }}
                                      className="w-full px-4 py-2.5 text-2xs font-extrabold uppercase tracking-wider text-emerald-800 hover:bg-[#c1ecd4]/40 flex items-center gap-2 transition-colors cursor-pointer text-left"
                                    >
                                      <RefreshCw className="h-3.5 w-3.5" />
                                      <span>Toggle State</span>
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: VERIFY PRODUCERS TAB */}
          {activeTab === "farmers" && (
            (() => {
              const currentDetailedFarmer = farmersList.find(f => f.id === viewingFarmerDetailsId);
              if (viewingFarmerDetailsId && currentDetailedFarmer) {
                // Inline Farmer Details Page (HTML design mockup matching!)
                const displayFarmerOrders = orders.filter(
                  o => o.farm.toLowerCase() === currentDetailedFarmer.farmName.toLowerCase()
                );
                const displayOrders = displayFarmerOrders.length > 0 ? displayFarmerOrders : [
                  { id: `KM-${currentDetailedFarmer.id.slice(0, 4).toUpperCase()}-01`, date: "Oct 24, 2023", customer: "Rahul Sharma", farm: currentDetailedFarmer.farmName, amount: 2450, status: "Delivered" },
                  { id: `KM-${currentDetailedFarmer.id.slice(0, 4).toUpperCase()}-02`, date: "Oct 20, 2023", customer: "Sita Gupta", farm: currentDetailedFarmer.farmName, amount: 1120, status: "Delivered" },
                  { id: `KM-${currentDetailedFarmer.id.slice(0, 4).toUpperCase()}-03`, date: "Oct 15, 2023", customer: "Vikram Raj", farm: currentDetailedFarmer.farmName, amount: 840, status: "Delivered" },
                  { id: `KM-${currentDetailedFarmer.id.slice(0, 4).toUpperCase()}-04`, date: "Oct 12, 2023", customer: "Neha Kapoor", farm: currentDetailedFarmer.farmName, amount: 1800, status: "Refunded" }
                ];
                const displayProducts = productsList.filter(
                  p => p.farmerId === currentDetailedFarmer.id
                );

                return (
                  <div className="space-y-8 animate-fade-in text-left">
                    {/* Breadcrumbs & Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div>
                        <nav className="flex items-center gap-2 text-[10px] font-bold text-[#717973] uppercase tracking-wider mb-2">
                          <button 
                            onClick={(e) => {
                              e.preventDefault();
                              setViewingFarmerDetailsId(null);
                            }} 
                            className="hover:text-[#012d1d] hover:underline transition-colors cursor-pointer bg-transparent border-none p-0 inline-flex items-center gap-1 font-bold text-[10px]"
                          >
                            Users Directory
                          </button>
                          <ChevronDown className="h-3 w-3 -rotate-90 text-[#717973]" />
                          <span className="text-[#012d1d] font-black">{currentDetailedFarmer.name}</span>
                        </nav>
                        <h2 className="font-serif text-3xl md:text-5xl font-black text-[#012d1d] tracking-tight">User Details</h2>
                      </div>
                      
                      <div className="flex flex-wrap gap-2.5">
                        <button 
                          onClick={() => {
                            setEditingFarmer(currentDetailedFarmer);
                            setEditFarmerName(currentDetailedFarmer.name);
                            setEditFarmerFarmName(currentDetailedFarmer.farmName);
                            setEditFarmerSpeciality(currentDetailedFarmer.speciality);
                            setEditFarmerLocation(currentDetailedFarmer.location);
                            setEditFarmerBio(currentDetailedFarmer.bio);
                          }}
                          className="flex items-center gap-2 px-4 py-2 border-2 border-[#77574d] text-[#77574d] font-bold text-2xs hover:bg-[#fed3c7]/20 transition-all cursor-pointer rounded-xl active:scale-95"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>Edit Profile</span>
                        </button>
                        
                        <button 
                          onClick={() => {
                            onToggleBlockFarmer(currentDetailedFarmer.id);
                            const nextState = !currentDetailedFarmer.isBlocked;
                            setNotification(`Farmer ${currentDetailedFarmer.name} registry status adjusted to ${nextState ? "BLOCKED" : "ACTIVE"}.`);
                            setTimeout(() => setNotification(null), 3000);
                          }}
                          className={`flex items-center gap-2 px-4 py-2 border-2 font-bold text-2xs transition-all cursor-pointer rounded-xl active:scale-95 ${
                            currentDetailedFarmer.isBlocked 
                              ? "border-emerald-800 text-emerald-800 hover:bg-[#c1ecd4]/20" 
                              : "border-amber-850 text-[#5d3000] hover:bg-amber-100/30"
                          }`}
                        >
                          <Ban className="h-3.5 w-3.5" />
                          <span>{currentDetailedFarmer.isBlocked ? "Unblock User" : "Block User"}</span>
                        </button>

                        <button 
                          onClick={() => {
                            if (confirm(`Are you sure you want to permanently delete farmer ${currentDetailedFarmer.name} from the database?`)) {
                              onDeleteFarmer(currentDetailedFarmer.id);
                              setNotification(`Farmer ${currentDetailedFarmer.name} permanently removed.`);
                              setTimeout(() => setNotification(null), 3000);
                              setViewingFarmerDetailsId(null);
                            }
                          }}
                          className="flex items-center gap-2 px-4 py-2 bg-red-700 hover:bg-red-800 text-white font-bold text-2xs shadow-md transition-all cursor-pointer rounded-xl active:scale-95 border-none"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete User</span>
                        </button>
                      </div>
                    </div>

                    {/* Bento Grid - Top Info */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Personal Info Card */}
                      <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 flex flex-col items-center text-center justify-between shadow-xs">
                        <div className="relative mb-4 mt-2">
                          <img 
                            src={currentDetailedFarmer.avatarUrl || "https://images.unsplash.com/photo-1544256718-3bcf237f3974"} 
                            alt={currentDetailedFarmer.name} 
                            className="w-24 h-24 rounded-full border-4 border-[#eae8e3] object-cover" 
                            referrerPolicy="no-referrer"
                          />
                          {currentDetailedFarmer.isVerified && !currentDetailedFarmer.isBlocked && (
                            <span className="absolute bottom-0 right-0 bg-[#012d1d] text-white p-1 rounded-full border-2 border-white flex items-center justify-center">
                              <Check className="h-4 w-4 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <h3 className="font-serif text-2xl font-black text-[#012d1d]">{currentDetailedFarmer.name}</h3>
                        <div className="flex gap-2 mt-2">
                          {getUserRole(currentDetailedFarmer) === "Consumer" ? (
                            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-50 text-amber-900 border border-amber-200">Consumer</span>
                          ) : getUserRole(currentDetailedFarmer) === "Admin" ? (
                            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-50 text-purple-900 border border-purple-200">Admin</span>
                          ) : (
                            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#c1ecd4] text-[#012d1d]">Farmer</span>
                          )}
                          <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                            currentDetailedFarmer.isBlocked 
                              ? "bg-red-50 text-red-800 border border-red-200" 
                              : "bg-[#012d1d] text-white"
                          }`}>
                            {currentDetailedFarmer.isBlocked ? "Blocked" : "Active"}
                          </span>
                        </div>
                        <p className="text-2xs font-semibold text-[#717973] mt-5">
                          Member since <span className="text-[#1b1c19] font-black">{currentDetailedFarmer.joined || "Oct 12, 2023"}</span>
                        </p>
                      </div>

                      {/* Contact Info Card */}
                      <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 flex flex-col justify-between shadow-xs">
                        <div>
                          <h4 className="text-[10px] font-black text-[#717973] uppercase tracking-widest mb-4">Contact Information</h4>
                          <div className="space-y-4">
                            <div className="flex items-start gap-3">
                              <span className="p-1.5 bg-[#eae8e3]/60 rounded-lg text-[#012d1d]">
                                <Globe className="h-4.5 w-4.5" />
                              </span>
                              <div>
                                <p className="text-[10px] font-bold text-[#717973] uppercase tracking-wider">Email Address</p>
                                <p className="text-xs font-bold text-[#1b1c19]">{currentDetailedFarmer.name.toLowerCase().replace(/\s+/g, '')}.grow@krishi.in</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <span className="p-1.5 bg-[#eae8e3]/60 rounded-lg text-[#012d1d]">
                                <MessageSquare className="h-4.5 w-4.5" />
                              </span>
                              <div>
                                <p className="text-[10px] font-bold text-[#717973] uppercase tracking-wider">Phone Number</p>
                                <p className="text-xs font-bold text-[#1b1c19]">+91 98765-{currentDetailedFarmer.id.replace(/\D/g, '') || "43210"}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <span className="p-1.5 bg-[#eae8e3]/60 rounded-lg text-[#012d1d]">
                                <Truck className="h-4.5 w-4.5" />
                              </span>
                              <div>
                                <p className="text-[10px] font-bold text-[#717973] uppercase tracking-wider">Primary Address</p>
                                <p className="text-xs font-bold text-[#1b1c19]">{currentDetailedFarmer.location}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Payment Methods Card */}
                      <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 flex flex-col justify-between shadow-xs">
                        <div>
                          <h4 className="text-[10px] font-black text-[#717973] uppercase tracking-widest mb-4">Payout Details</h4>
                          <div className="space-y-4">
                            <div className="bg-[#fbf9f4] p-3 rounded-xl flex items-center justify-between border border-[#c1c8c2]/40">
                              <div className="flex items-center gap-3">
                                <span className="p-1.5 bg-[#c1ecd4] rounded-lg text-[#012d1d]">
                                  <DollarSign className="h-4.5 w-4.5" />
                                </span>
                                <div>
                                  <p className="text-[10px] font-bold text-[#717973] uppercase tracking-wider">UPI ID</p>
                                  <p className="text-xs font-bold text-[#1b1c19]">{currentDetailedFarmer.name.toLowerCase().replace(/\s+/g, '')}@okhdfc</p>
                                </div>
                              </div>
                              <span className="px-2 py-0.5 bg-[#eae8e3] text-[#012d1d] text-[8px] font-black rounded">PRIMARY</span>
                            </div>
                            <div className="bg-[#fbf9f4] p-3 rounded-xl flex items-center gap-3 border border-[#c1c8c2]/40">
                              <span className="p-1.5 bg-[#eae8e3]/60 rounded-lg text-[#77574d]">
                                <LockKeyhole className="h-4.5 w-4.5" />
                              </span>
                              <div>
                                <p className="text-[10px] font-bold text-[#717973] uppercase tracking-wider">Bank Account</p>
                                <p className="text-xs font-bold text-[#1b1c19]">State Bank •••• 9821</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <button 
                          onClick={() => {
                            setNotification("Direct-payout routing system is active.");
                            setTimeout(() => setNotification(null), 3000);
                          }}
                          className="mt-4 text-xs font-black text-[#012d1d] hover:underline flex items-center gap-1 cursor-pointer bg-none border-none p-0 text-left"
                        >
                          <span>Manage Payment Methods</span>
                          <ChevronDown className="h-3 w-3 -rotate-90 text-[#012d1d]" />
                        </button>
                      </div>
                    </div>

                    {/* Order History Section */}
                    <div className="bg-white border border-[#c1c8c2] rounded-2xl overflow-hidden text-left shadow-xs">
                      <div className="p-6 border-b border-[#c1c8c2]/50 flex items-center justify-between bg-[#fbf9f4]/50">
                        <div className="flex items-center gap-4">
                          <h3 className="font-serif text-lg font-black text-[#012d1d]">Order History</h3>
                          <span className="bg-[#fed3c7] text-[#77574d] px-3 py-1 rounded-full text-xs font-bold">
                            {displayOrders.length} Orders
                          </span>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead className="bg-[#fbf9f4]/80 text-[#717973] text-[10px] font-bold uppercase tracking-wider border-b border-[#c1c8c2]/40">
                            <tr>
                              <th className="px-6 py-4">Order ID</th>
                              <th className="px-6 py-4">Date</th>
                              <th className="px-6 py-4">Total Amount</th>
                              <th className="px-6 py-4">Status</th>
                              <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#c1c8c2]/30 text-xs text-[#1b1c19]">
                            {displayOrders.map((order: any) => (
                              <tr key={order.id} className="hover:bg-[#fbf9f4]/40 transition-colors">
                                <td className="px-6 py-4 font-bold text-[#012d1d]">{order.id}</td>
                                <td className="px-6 py-4 font-medium text-[#717973]">{order.date}</td>
                                <td className="px-6 py-4 font-black">₹{order.amount.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                  <span className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full ${
                                    order.status === "Delivered" || order.status === "Shipped"
                                      ? "bg-[#c1ecd4] text-[#012d1d]"
                                      : "bg-red-50 text-red-800"
                                  }`}>
                                    {order.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                  <button 
                                    onClick={() => {
                                      setNotification(`Transaction details for ${order.id} fetched successfully.`);
                                      setTimeout(() => setNotification(null), 3000);
                                    }} 
                                    className="text-[#012d1d] font-bold hover:underline cursor-pointer bg-none border-none p-0"
                                  >
                                    View Order
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Product Listings Section */}
                    <div className="bg-white border border-[#c1c8c2] rounded-2xl overflow-hidden text-left shadow-xs">
                      <div className="p-6 border-b border-[#c1c8c2]/50 flex items-center justify-between bg-[#fbf9f4]/50">
                        <div className="flex items-center gap-4">
                          <h3 className="font-serif text-lg font-black text-[#012d1d]">Product Listings</h3>
                          <span className="bg-[#c1ecd4] text-[#012d1d] px-3 py-1 rounded-full text-xs font-bold">
                            {displayProducts.length} Products
                          </span>
                        </div>
                      </div>
                      {displayProducts.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead className="bg-[#fbf9f4]/80 text-[#717973] text-[10px] font-bold uppercase tracking-wider border-b border-[#c1c8c2]/40">
                              <tr>
                                <th className="px-6 py-4">Product</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#c1c8c2]/30 text-xs text-[#1b1c19]">
                              {displayProducts.map((p) => (
                                <tr key={p.id} className="hover:bg-[#fbf9f4]/40 transition-colors">
                                  <td className="px-6 py-4">
                                    <div className="flex items-center gap-3 font-semibold text-[#012d1d]">
                                      <img 
                                        src={p.imageUrl || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=256"} 
                                        alt={p.name} 
                                        className="w-10 h-10 object-cover rounded-xl border border-[#c1c8c2]" 
                                        referrerPolicy="no-referrer"
                                      />
                                      <span>{p.name}</span>
                                    </div>
                                  </td>
                                  <td className="px-6 py-4 font-black">₹{p.price}/{p.unit}</td>
                                  <td className="px-6 py-4">
                                    <span className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full ${
                                      p.inStock 
                                        ? "bg-[#c1ecd4] text-[#012d1d]" 
                                        : "bg-red-50 text-red-800"
                                    }`}>
                                      {p.inStock ? "Active" : "Blocked"}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4 text-right">
                                    <button 
                                      onClick={() => {
                                        onToggleProductStock(p.id);
                                        setNotification(`Product stock status for "${p.name}" adjusted.`);
                                        setTimeout(() => setNotification(null), 3000);
                                      }}
                                      className="text-amber-850 hover:underline font-bold bg-none border-none cursor-pointer p-0"
                                    >
                                      Toggle Stock
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="p-8 text-center text-xs font-bold text-[#717973] bg-white">
                          <p>No agricultural products currently published from this farm.</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              // Normal directory grid view below
              const totalUsersCount = farmersList.length;
              const totalFarmersCount = farmersList.filter(f => getUserRole(f) === "Farmer").length;
              const totalConsumersCount = farmersList.filter(f => getUserRole(f) === "Consumer").length;
              const totalFlaggedCount = farmersList.filter(f => f.isBlocked).length;

              const filteredUsers = farmersList.filter((farmer) => {
                const matchesSearch = 
                  farmer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  farmer.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  farmer.farmName.toLowerCase().includes(searchQuery.toLowerCase());
                
                if (userRoleFilter === "All") return matchesSearch;
                return matchesSearch && getUserRole(farmer) === userRoleFilter;
              });

              return (
                <div className="space-y-6 animate-fade-in text-left">
                  {/* Dashboard Stats Brief (Bento-style matching mockup) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white border border-[#c1c8c2] p-5 rounded-2xl flex items-center gap-4 shadow-2xs">
                      <div className="w-12 h-12 rounded-full bg-[#012d1d]/10 flex items-center justify-center text-[#012d1d] shrink-0">
                        <Users className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-[#717973] uppercase tracking-wider">Total Users</p>
                        <p className="text-xl font-black text-[#012d1d]">{totalUsersCount}</p>
                      </div>
                    </div>

                    <div className="bg-white border border-[#c1c8c2] p-5 rounded-2xl flex items-center gap-4 shadow-2xs">
                      <div className="w-12 h-12 rounded-full bg-[#c1ecd4]/60 flex items-center justify-center text-emerald-950 shrink-0">
                        <Sprout className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-[#717973] uppercase tracking-wider">Farmers</p>
                        <p className="text-xl font-black text-[#012d1d]">{totalFarmersCount}</p>
                      </div>
                    </div>

                    <div className="bg-white border border-[#c1c8c2] p-5 rounded-2xl flex items-center gap-4 shadow-2xs">
                      <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-950 shrink-0">
                        <ShoppingBag className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-[#717973] uppercase tracking-wider">Consumers</p>
                        <p className="text-xl font-black text-[#012d1d]">{totalConsumersCount}</p>
                      </div>
                    </div>

                    <div className="bg-white border border-[#c1c8c2] p-5 rounded-2xl flex items-center gap-4 shadow-2xs">
                      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-850 shrink-0">
                        <ShieldAlert className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-[#717973] uppercase tracking-wider">Flagged/Blocked</p>
                        <p className="text-xl font-black text-red-800">{totalFlaggedCount}</p>
                      </div>
                    </div>
                  </div>

                  {/* Filter & Search controls box */}
                  <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 space-y-6 shadow-2xs">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#c1c8c2] pb-6">
                      {/* Tab-based roles filter */}
                      <div className="flex bg-[#eae8e3]/60 p-1 rounded-xl flex-wrap">
                        {(["All", "Farmer", "Consumer", "Admin"] as const).map((role) => (
                          <button
                            key={role}
                            type="button"
                            onClick={() => setUserRoleFilter(role)}
                            className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer border-none bg-transparent ${
                              userRoleFilter === role 
                                ? "bg-[#012d1d] text-white shadow-xs" 
                                : "text-[#717973] hover:text-[#012d1d]"
                            }`}
                          >
                            {role === "All" ? "All Users" : role + "s"}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 flex-wrap">
                        {/* Search input */}
                        <div className="relative w-full md:w-60">
                          <Search className="h-4.5 w-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#717973]" />
                          <input 
                            type="text"
                            placeholder="Search by name or city..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full text-xs font-bold pl-9 pr-4 h-10 border-2 border-[#c1c8c2] bg-[#fbf9f4] rounded-xl focus:ring-0 focus:border-[#012d1d] outline-none"
                          />
                        </div>

                        {/* Add User Action */}
                        <button
                          onClick={() => {
                            setIsAddFarmerOpen(true);
                            setNewFarmerName("");
                            setNewFarmerFarmName("");
                            setNewFarmerSpeciality("");
                            setNewFarmerLocation("");
                            setNewFarmerBio("");
                            setNewFarmerAvatar("");
                          }}
                          className="flex items-center gap-2 px-4 h-10 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer shadow-sm transition-all active:scale-95 whitespace-nowrap border-none"
                        >
                          <UserPlus className="h-4 w-4" />
                          <span>Add New User</span>
                        </button>
                      </div>
                    </div>

                    {/* Users Data Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead>
                          <tr className="border-b border-[#c1c8c2] text-xs font-bold text-[#717973] uppercase tracking-wider">
                            <th className="py-3 px-4">User</th>
                            <th className="py-3 px-4">Role</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4">Join Date</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#c1c8c2]/30 text-xs">
                          {filteredUsers.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="py-8 text-center text-xs font-bold text-[#717973] bg-white">
                                <p>No registered users found matching the selected criteria.</p>
                              </td>
                            </tr>
                          ) : (
                            filteredUsers.map((farmer) => {
                              const role = getUserRole(farmer);
                              const userEmail = `${farmer.name.toLowerCase().replace(/[^a-z0-9]/g, ".")}@farmdirect.com`;
                              return (
                                <tr key={farmer.id} className="hover:bg-[#fbf9f4]/50 transition-colors">
                                  {/* User column */}
                                  <td className="py-4 px-4 font-bold text-[#012d1d]">
                                    <div className="flex items-center gap-3">
                                      <img 
                                        src={farmer.avatarUrl || "https://images.unsplash.com/photo-1544256718-3bcf237f3974"} 
                                        alt={farmer.name} 
                                        className="w-10 h-10 rounded-full object-cover border border-[#c1c8c2] shrink-0" 
                                        referrerPolicy="no-referrer"
                                      />
                                      <div>
                                        <p 
                                          className="font-black text-sm text-[#012d1d] hover:underline cursor-pointer"
                                          onClick={() => setViewingFarmerDetailsId(farmer.id)}
                                        >
                                          {farmer.name}
                                        </p>
                                        <span className="text-[10px] text-[#717973] font-semibold">{userEmail}</span>
                                      </div>
                                    </div>
                                  </td>

                                  {/* Role column */}
                                  <td className="py-4 px-4 font-semibold text-[#414844]">
                                    {role === "Consumer" ? (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-900 rounded-full text-[10px] font-black border border-amber-200 uppercase tracking-wider">
                                        <ShoppingBag className="h-3 w-3" />
                                        Consumer
                                      </span>
                                    ) : role === "Admin" ? (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-purple-50 text-purple-900 rounded-full text-[10px] font-black border border-purple-200 uppercase tracking-wider">
                                        <ShieldAlert className="h-3 w-3" />
                                        Admin
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#c1ecd4] text-emerald-950 rounded-full text-[10px] font-black border border-emerald-250 uppercase tracking-wider">
                                        <Sprout className="h-3 w-3" />
                                        Farmer
                                      </span>
                                    )}
                                  </td>

                                  {/* Status column */}
                                  <td className="py-4 px-4 font-semibold">
                                    {farmer.isBlocked ? (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-50 text-red-700 rounded-full text-[9px] font-extrabold uppercase tracking-wide border border-red-200">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-600 block animate-pulse" />
                                        Blocked
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#c1ecd4]/60 text-emerald-900 rounded-full text-[9px] font-extrabold uppercase tracking-wide border border-emerald-200">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 block" />
                                        Active
                                      </span>
                                    )}
                                  </td>

                                  {/* Join Date / Landmark column */}
                                  <td className="py-4 px-4 text-[#717973] font-black text-xs">
                                    <p>{farmer.joined || "Oct 12, 2023"}</p>
                                    <span className="text-[10px] text-[#717973]/70 font-semibold">{farmer.location}</span>
                                  </td>

                                  {/* Actions/Three-dots column */}
                                  <td className="py-4 px-4 text-right">
                                    <div className="inline-block text-left relative">
                                      <button
                                        id={`btn-user-actions-${farmer.id}`}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setActiveMenuFarmerId(activeMenuFarmerId === farmer.id ? null : farmer.id);
                                        }}
                                        className="p-2 text-[#717973] hover:text-[#012d1d] hover:bg-[#eae8e3]/60 rounded-full transition-colors cursor-pointer inline-flex items-center justify-center border-none bg-transparent"
                                        title="Actions"
                                      >
                                        <MoreVertical className="h-4.5 w-4.5" />
                                      </button>

                                      {activeMenuFarmerId === farmer.id && (
                                        <>
                                          <div 
                                            className="fixed inset-0 z-20" 
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setActiveMenuFarmerId(null);
                                            }}
                                          />
                                          <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-[#c1c8c2] py-1.5 z-30 text-left">
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                setViewingFarmerDetailsId(farmer.id);
                                                setActiveMenuFarmerId(null);
                                              }}
                                              className="w-full px-4 py-2.5 text-2xs font-extrabold uppercase tracking-wider text-[#414844] hover:bg-[#fbf9f4] hover:text-[#012d1d] flex items-center gap-2 transition-colors cursor-pointer text-left border-none bg-transparent"
                                            >
                                              <Eye className="h-3.5 w-3.5" />
                                              <span>Complete Details</span>
                                            </button>
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                setEditingFarmer(farmer);
                                                setEditFarmerName(farmer.name);
                                                setEditFarmerFarmName(farmer.farmName);
                                                setEditFarmerSpeciality(farmer.speciality);
                                                setEditFarmerLocation(farmer.location);
                                                setEditFarmerBio(farmer.bio);
                                                setActiveMenuFarmerId(null);
                                              }}
                                              className="w-full px-4 py-2.5 text-2xs font-extrabold uppercase tracking-wider text-[#414844] hover:bg-[#fbf9f4] hover:text-[#012d1d] flex items-center gap-2 transition-colors cursor-pointer text-left border-none bg-transparent"
                                            >
                                              <Edit3 className="h-3.5 w-3.5" />
                                              <span>Edit Profile</span>
                                            </button>
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                onToggleBlockFarmer(farmer.id);
                                                setActiveMenuFarmerId(null);
                                                const newBlockState = !farmer.isBlocked;
                                                setNotification(
                                                  `User ${farmer.name} has been ${
                                                    newBlockState ? "BLOCKED & SUSPENDED" : "UNBLOCKED"
                                                  }`
                                                );
                                                setTimeout(() => setNotification(null), 3500);
                                                addLog(
                                                  newBlockState ? "User Suspended" : "User Restored", 
                                                  `${farmer.name} database status toggled.`, 
                                                  newBlockState ? "error" : "success",
                                                  "verified"
                                                );
                                              }}
                                              className="w-full px-4 py-2.5 text-2xs font-extrabold uppercase tracking-wider text-amber-850 hover:bg-amber-100/40 flex items-center gap-2 transition-colors cursor-pointer text-left border-none bg-transparent"
                                            >
                                              <Ban className="h-3.5 w-3.5" />
                                              <span>{farmer.isBlocked ? "Unblock User" : "Block User"}</span>
                                            </button>
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                onToggleVerifyFarmer(farmer.id);
                                                setActiveMenuFarmerId(null);
                                                const nextState = !farmer.isVerified;
                                                setNotification(
                                                  `User ${farmer.name} verification has been ${
                                                    nextState ? "VERIFIED & CERTIFIED" : "REVOKED to Pending status"
                                                  }`
                                                );
                                                setTimeout(() => setNotification(null), 3500);
                                                addLog(
                                                  nextState ? "User Certified" : "User Suspended", 
                                                  `${farmer.name} validation toggled.`, 
                                                  nextState ? "success" : "error",
                                                  "verified"
                                                );
                                              }}
                                              className="w-full px-4 py-2.5 text-2xs font-extrabold uppercase tracking-wider text-emerald-800 hover:bg-[#c1ecd4]/40 flex items-center gap-2 transition-colors cursor-pointer text-left border-t border-[#c1c8c2]/30 border-none bg-transparent"
                                            >
                                              <Check className="h-3.5 w-3.5" />
                                              <span>{farmer.isVerified ? "Revoke Verify" : "Verify User"}</span>
                                            </button>
                                            <button
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                if (confirm(`Are you sure you want to permanently delete user ${farmer.name} from the database? This will also un-publish all linked seasonal crops.`)) {
                                                  onDeleteFarmer(farmer.id);
                                                  setNotification(`User profile for ${farmer.name} deleted.`);
                                                  setTimeout(() => setNotification(null), 3500);
                                                  addLog("User Deleted", `Permanently removed ${farmer.name} from directory`, "error", "cancel");
                                                }
                                                setActiveMenuFarmerId(null);
                                              }}
                                              className="w-full px-4 py-2.5 text-2xs font-extrabold uppercase tracking-wider text-red-700 hover:bg-red-50 flex items-center gap-2 transition-colors cursor-pointer text-left border-t border-[#c1c8c2]/30 border-none bg-transparent"
                                            >
                                              <Trash2 className="h-3.5 w-3.5" />
                                              <span>Delete Profile</span>
                                            </button>
                                          </div>
                                        </>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Pagination Indicator */}
                    <div className="flex items-center justify-between pt-4 border-t border-[#c1c8c2]/30 text-xs font-bold text-[#717973]">
                      <p>
                        Showing <span className="font-black text-[#012d1d]">{filteredUsers.length}</span> of <span className="font-black text-[#012d1d]">{totalUsersCount}</span> users
                      </p>
                      <div className="flex gap-2">
                        <button className="px-3 py-1.5 bg-[#eae8e3] text-[#414844] rounded-lg text-2xs font-black uppercase tracking-wider disabled:opacity-50 border-none" disabled>
                          Prev
                        </button>
                        <button className="px-3 py-1.5 bg-[#eae8e3] text-[#414844] rounded-lg text-2xs font-black uppercase tracking-wider disabled:opacity-50 border-none" disabled>
                          Next
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()
          )}

          {/* TAB 4: DIRECT CROP LEDGER TAB */}
          {activeTab === "products" && (
            (() => {
              const product = productsList.find(p => p.id === viewingProductDetailsId);
              if (viewingProductDetailsId && product) {
                const cropFarmer = farmersList.find(f => f.id === product.farmerId) || {
                  id: "unknown",
                  name: "Suresh Mahadev",
                  location: "Ratnagiri, Maharashtra",
                  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256",
                  farmName: "Suresh's Mango Orchard"
                };
                
                return (
                  <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 space-y-6 animate-fade-in text-left">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-1.5 text-xs font-bold text-[#717973]">
                      <button 
                        type="button"
                        onClick={() => setViewingProductDetailsId(null)}
                        className="hover:text-[#012d1d] hover:underline transition-colors cursor-pointer bg-transparent border-none p-0 inline-flex items-center gap-1 font-bold text-xs"
                      >
                        Products
                      </button>
                      <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
                      <button
                        type="button"
                        onClick={() => setViewingProductDetailsId(null)}
                        className="hover:text-[#012d1d] hover:underline transition-colors cursor-pointer bg-transparent border-none p-0 inline-flex items-center gap-1 font-bold text-xs"
                      >
                        Product Details
                      </button>
                      <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
                      <span className="text-[#012d1d] font-extrabold">{product.name}</span>
                    </nav>

                    {/* Header Section */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#c1c8c2] pb-6">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h2 className="font-serif text-2xl md:text-3xl font-black text-[#012d1d] tracking-tight">{product.name}</h2>
                          {product.inStock ? (
                            <span className="bg-[#c1ecd4] text-emerald-950 px-3 py-1 rounded-full text-2xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 border border-emerald-350">
                              <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse"></span>
                              Active
                            </span>
                          ) : (
                            <span className="bg-red-50 text-red-950 px-3 py-1 rounded-full text-2xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 border border-red-350">
                              <span className="w-1.5 h-1.5 bg-red-550 rounded-full"></span>
                              Suspended / Blocked
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#717973] font-semibold">
                          Manage inventory, pricing, and visibility parameters for this regional marketplace crop.
                        </p>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Edit button */}
                        <button 
                          onClick={() => {
                            setEditingProduct(product);
                            setEditProductName(product.name);
                            setEditProductPrice(product.price);
                            setEditProductUnit(product.unit);
                            setEditProductCategory(product.category);
                            setEditProductDescription(product.description || "");
                          }}
                          className="px-4 py-2.5 bg-white border-2 border-[#717973]/60 hover:border-[#012d1d] text-[#414844] hover:text-[#012d1d] text-2xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5 active:scale-95 shadow-xs bg-transparent"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit Product
                        </button>

                        {/* Block / Unblock action */}
                        <button 
                          onClick={() => {
                            onToggleProductStock(product.id);
                            const nextState = !product.inStock;
                            setNotification(`Crop listing "${product.name}" marked ${nextState ? "Active & In Stock" : "Temporarily Suspended/Blocked"}`);
                            setTimeout(() => setNotification(null), 3000);
                            addLog("Toggle Product Block", `${product.name} suspended is ${!nextState}`, "info", "lock");
                          }}
                          className={`px-4 py-2.5 border-2 text-2xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5 active:scale-95 shadow-xs ${
                            product.inStock 
                              ? "bg-amber-50 border-amber-550 hover:bg-amber-100 text-amber-900" 
                              : "bg-[#c1ecd4]/30 border-emerald-500 hover:bg-[#c1ecd4]/55 text-emerald-990"
                          }`}
                        >
                          <Ban className="h-3.5 w-3.5" />
                          {product.inStock ? "Block Product" : "Activate Product"}
                        </button>

                        {/* Delete Action */}
                        <button 
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to permanently delete and extinguish listing for "${product.name}"?`)) {
                              onDeleteProduct(product.id);
                              setNotification(`Listing "${product.name}" is permanently deleted.`);
                              setTimeout(() => setNotification(null), 3500);
                              addLog("Extinguished Listing", `Deleted complete profile of SKU: ${product.name}`, "error", "cancel");
                              setViewingProductDetailsId(null);
                            }
                          }}
                          className="px-4 py-2.5 bg-red-50 hover:bg-red-100 border-2 border-red-300 text-red-750 text-2xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5 active:scale-95 shadow-xs"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-12 gap-6">
                      
                      {/* Left Block: Image & Basic Overview (col-span-8) */}
                      <div className="col-span-12 lg:col-span-8 space-y-6">
                        
                        <div className="bg-[#fdy-5] border border-[#c1c8c2]/70 rounded-2xl p-6 flex flex-col md:flex-row gap-6 shadow-xs bg-white">
                          <div className="w-full md:w-64 h-64 rounded-xl overflow-hidden bg-[#fbf9f4] border border-[#c1c8c2] shrink-0">
                            <img 
                              src={product.imageUrl} 
                              alt={product.name} 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          <div className="flex flex-col gap-4 flex-grow text-left">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] bg-[#eae8e3] text-[#1b1c19] px-2 py-0.5 rounded font-black tracking-widest uppercase">
                                SKU: KM-{product.id.slice(0, 4).toUpperCase()}-99
                              </span>
                              <span className="text-[10px] font-black text-emerald-800 bg-[#c1ecd4] px-2 py-0.5 rounded uppercase font-semibold">
                                {product.category}
                              </span>
                            </div>

                            <p className="text-xs text-[#414844] font-bold leading-relaxed whitespace-pre-line">
                              {product.description || "No manual product description statement was provided by the lead farmer cooperatives for this crop listing."}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#c1c8c2]/40">
                              {product.isOrganic && (
                                <span className="flex items-center gap-1 px-2.5 py-1 bg-[#c1ecd4] text-emerald-950 text-[10px] font-black uppercase rounded-full">
                                  <CheckCircle2 className="h-3 w-3 text-emerald-700" />
                                  Organic
                                </span>
                              )}
                              <span className="flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-black uppercase rounded-full">
                                <Calendar className="h-3 w-3 text-amber-600" />
                                Seasonal
                              </span>
                              <span className="flex items-center gap-1 px-2.5 py-1 bg-[#fed3c7]/30 text-rose-900 border border-rose-200 text-[10px] font-black uppercase rounded-full">
                                <Award className="h-3 w-3 text-red-600" />
                                Premium Yield
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Marketplace Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          
                          <div className="bg-white border border-[#c1c8c2] rounded-2xl p-5 flex flex-col justify-between shadow-xs">
                            <span className="text-[10px] font-black text-[#5d4037]/80 uppercase tracking-wider block">Total Sales</span>
                            <div className="mt-2 text-left">
                              <p className="text-lg font-black text-[#012d1d]">₹{(product.price * (product.id.startsWith("prod") ? 141 : 45)).toLocaleString()}</p>
                              <p className="text-[8px] font-extrabold text-[#717973] mt-0.5">+12.4% THIS MON</p>
                            </div>
                          </div>

                          <div className="bg-white border border-[#c1c8c2] rounded-2xl p-5 flex flex-col justify-between shadow-xs">
                            <span className="text-[10px] font-black text-[#5d4037]/80 uppercase tracking-wider block">Total Orders</span>
                            <div className="mt-2 text-left">
                              <p className="text-lg font-black text-[#012d1d]">{product.id.startsWith("prod") ? 145 : 32}</p>
                              <p className="text-[8px] font-extrabold text-[#717973] mt-0.5">LIFETIME ORDERS</p>
                            </div>
                          </div>

                          <div className="bg-white border border-[#c1c8c2] rounded-2xl p-5 flex flex-col justify-between shadow-xs">
                            <span className="text-[10px] font-black text-[#5d4037]/80 uppercase tracking-wider block">Avg Rating</span>
                            <div className="mt-2 text-left flex items-center gap-1.5">
                              <p className="text-lg font-black text-[#012d1d]">{product.rating || 4.8}</p>
                              <p className="text-[8px] font-extrabold text-[#717973] mt-0.5">OUT OF 5 STARS</p>
                            </div>
                          </div>

                          <div className="bg-white border border-[#c1c8c2] rounded-2xl p-5 flex flex-col justify-between shadow-xs">
                            <span className="text-[10px] font-black text-[#5d4037]/80 uppercase tracking-wider block">Views</span>
                            <div className="mt-2 text-left">
                              <p className="text-lg font-black text-[#012d1d]">{product.id.startsWith("prod") ? "2.4k" : "850"}</p>
                              <p className="text-[8px] font-extrabold text-[#717973] mt-0.5">LAST 30 DAYS</p>
                            </div>
                          </div>

                        </div>

                      </div>

                      {/* Right Block: Info & Lead Farmer (col-span-4) */}
                      <div className="col-span-12 lg:col-span-4 space-y-6">
                        
                        {/* Price & Stock info */}
                        <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 space-y-5 shadow-xs text-left">
                          <h3 className="font-serif text-lg font-bold text-[#012d1d]">Inventory & Pricing</h3>
                          
                          <div className="p-4 bg-[#fbf9f4] border border-[#c1c8c2]/55 rounded-xl flex items-center justify-between">
                            <div>
                              <p className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Current Price</p>
                              <p className="text-base font-extrabold text-[#002114] mt-0.5">₹{product.price} / {product.unit}</p>
                            </div>
                            <span className="p-1 px-2.5 bg-[#c1ecd4] text-emerald-990 font-black text-[10px] uppercase rounded-lg border border-emerald-250">
                              LOCKED
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-3.5">
                            <div className="p-3 border border-[#c1c8c2]/60 rounded-xl">
                              <p className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Stock Level</p>
                              <p className="text-sm font-black text-[#012d1d] mt-0.5">120 <span className="text-[10px] font-semibold text-[#717973]">units</span></p>
                            </div>
                            <div className="p-3 border border-[#c1c8c2]/60 rounded-xl">
                              <p className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Unit Weight</p>
                              <p className="text-sm font-black text-[#012d1d] mt-0.5">3.5 <span className="text-[10px] font-semibold text-[#717973]">kg/box</span></p>
                            </div>
                          </div>

                          <div className="space-y-2 pt-2 border-t border-[#c1c8c2]/30 text-xs font-bold text-[#414844]">
                            <div className="flex justify-between items-center py-1.5 border-b border-[#c1c8c2]/30">
                              <span className="text-[#717973]">Min. Order Qty</span>
                              <span className="text-[#012d1d]">2 {product.unit}</span>
                            </div>
                            <div className="flex justify-between items-center py-1.5">
                              <span className="text-[#717973]">Fulfillment Time</span>
                              <span className="text-[#012d1d]">24-48 Hours</span>
                            </div>
                          </div>
                        </div>

                        {/* Lead Farmer details */}
                        <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 space-y-4 shadow-xs text-left">
                          <div className="flex items-center justify-between">
                            <h3 className="font-serif text-lg font-bold text-[#012d1d]">Co-op Producer</h3>
                            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-700 shrink-0" />
                          </div>

                          <div className="flex items-center gap-3 p-3 bg-[#fbf9f4] border border-[#c1c8c2]/40 rounded-xl shrink-0">
                            <img 
                              src={cropFarmer.avatarUrl} 
                              alt={cropFarmer.name} 
                              className="w-12 h-12 rounded-full object-cover shrink-0 border border-[#c1c8c2]" 
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0 text-left">
                              <p className="font-black text-xs text-[#012d1d] truncate">{cropFarmer.name}</p>
                              <p className="text-[10px] font-bold text-[#717973] truncate">{cropFarmer.location}</p>
                            </div>
                          </div>

                          <button 
                            type="button"
                            onClick={() => {
                              setActiveTab("farmers");
                              setViewingFarmerDetailsId(cropFarmer.id);
                            }}
                            className="w-full flex items-center justify-between p-3 border-2 border-[#717973]/30 hover:border-[#012d1d] bg-white rounded-xl text-2xs font-black uppercase tracking-wider text-[#414844] hover:text-[#012d1d] transition-colors cursor-pointer bg-transparent"
                          >
                            <span>View Full Profile</span>
                            <ArrowLeft className="h-3.5 w-3.5 rotate-180" />
                          </button>
                        </div>

                      </div>

                    </div>

                    {/* Harvest Compliance section */}
                    <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 shadow-xs text-left">
                      <div className="flex flex-col md:flex-row gap-6 items-stretch md:items-center">
                        <div className="flex-grow">
                          <h3 className="font-serif text-lg font-bold text-[#012d1d] mb-4">Harvest &amp; Quality Compliance</h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            
                            <div className="flex gap-3">
                              <div className="w-10 h-10 bg-[#eae8e3] rounded-full flex items-center justify-center shrink-0">
                                <Calendar className="h-5 w-5 text-[#012d1d]" />
                              </div>
                              <div className="text-left">
                                <p className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Harvest Date</p>
                                <p className="text-xs font-black text-[#1b1c19] mt-0.5">March 12, 2026</p>
                                <p className="text-[9px] font-bold text-emerald-800 mt-0.5">Peak Freshness: 14 Days</p>
                              </div>
                            </div>

                            <div className="flex gap-3">
                              <div className="w-10 h-10 bg-[#eae8e3] rounded-full flex items-center justify-center shrink-0">
                                <ShieldCheck className="h-5 w-5 text-[#012d1d]" />
                              </div>
                              <div className="text-left">
                                <p className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Certifications</p>
                                <p className="text-xs font-black text-[#1b1c19] mt-0.5 font-sans">NPOP Organic, India Organic</p>
                                <p className="text-[9px] font-bold text-[#717973] mt-0.5">Traceability ID: KM-ORG-9921</p>
                              </div>
                            </div>

                            <div className="flex gap-3">
                              <div className="w-10 h-10 bg-[#eae8e3] rounded-full flex items-center justify-center shrink-0">
                                <Award className="h-5 w-5 text-[#012d1d]" />
                              </div>
                              <div className="text-left">
                                <p className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Quality Grade</p>
                                <p className="text-xs font-black text-[#1b1c19] mt-0.5">Grade A (Export Quality)</p>
                                <p className="text-[9px] font-bold text-[#717973] mt-0.5">Min Size: 250g/Fruit</p>
                              </div>
                            </div>

                          </div>
                        </div>

                        <div className="p-4 bg-[#fbf9f4] border border-[#c1c8c2]/50 rounded-2xl flex flex-col items-center justify-center text-center max-w-xs shrink-0 mx-auto">
                          <Barcode className="h-10 w-10 text-[#012d1d]" />
                          <span className="text-[9px] font-black text-[#012d1d] uppercase tracking-wider mt-1 block">Batch Traceability</span>
                          <button 
                            type="button"
                            onClick={() => {
                              setNotification("KM-ORG-9921 traceability credentials downloaded.");
                              setTimeout(() => setNotification(null), 3000);
                            }}
                            className="text-[10px] text-emerald-800 font-extrabold underline hover:opacity-80 mt-1 cursor-pointer bg-transparent border-none"
                          >
                            Download QR Card
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              } else {
                return (
                  <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 space-y-6 animate-fade-in text-left">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#c1c8c2] pb-4">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#012d1d]">Direct Crop Ledger</h3>
                        <p className="text-xs text-[#717973] font-semibold mt-1">
                          Audit, edit, or terminate active marketplace agricultural crop listings.
                        </p>
                      </div>
                      
                      {/* Search input */}
                      <div className="relative w-full md:w-72">
                        <Search className="h-4.5 w-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#717973]" />
                        <input 
                          type="text"
                          placeholder="Search crop or organic grade..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full text-xs font-bold pl-9 pr-4 h-10 border-2 border-[#c1c8c2] bg-[#fbf9f4] rounded-xl focus:ring-0 focus:border-[#012d1d] outline-none"
                        />
                      </div>
                    </div>

                    {/* Crop Grid table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[650px]">
                        <thead>
                          <tr className="border-b border-[#c1c8c2] text-xs font-bold text-[#717973] uppercase tracking-wider">
                            <th className="py-3 px-4">Agricultural Commodity</th>
                            <th className="py-3 px-4">Classification</th>
                            <th className="py-3 px-4">Cooperative Price</th>
                            <th className="py-3 px-4">Lead Farmer</th>
                            <th className="py-3 px-4">Stock Ledger</th>
                            <th id="th-products-actions" className="py-3 px-4 text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#c1c8c2]/30 text-xs font-semibold text-[#414844]">
                          {productsList
                            .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
                            .map((product) => {
                              const cropFarmer = farmersList.find(f => f.id === product.farmerId) || { name: "Coop Producer" };
                              return (
                                <tr key={product.id} className="hover:bg-[#fbf9f4]/50 transition-colors">
                                  <td className="py-4 px-4 font-bold text-[#012d1d]">
                                    <div className="flex items-center gap-3">
                                      <img 
                                        src={product.imageUrl} 
                                        alt={product.name} 
                                        className="w-10 h-10 rounded-lg object-cover border border-[#c1c8c2] shrink-0" 
                                        referrerPolicy="no-referrer"
                                      />
                                      <div className="min-w-0">
                                        <p className="font-black text-sm truncate">{product.name}</p>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                          {product.isOrganic && (
                                            <span className="text-[8px] bg-emerald-800 text-white font-extrabold px-1 py-0.5 rounded shrink-0">ORGANIC</span>
                                          )}
                                          <span className="text-[9px] text-[#717973] uppercase tracking-widest">{product.category}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="py-4 px-4">
                                    <div className="flex flex-wrap gap-1">
                                      {product.tags?.map((tag) => (
                                        <span key={tag} className="bg-[#eae8e3] text-[#1b1c19] text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  </td>
                                  <td className="py-4 px-4 font-black text-sm text-[#012d1d]">
                                    ₹{product.price} <span className="text-[10px] text-[#717973] font-medium">/ {product.unit}</span>
                                  </td>
                                  <td className="py-4 px-4 font-bold text-emerald-800">
                                    {cropFarmer.name}
                                  </td>
                                  <td className="py-4 px-4">
                                    <button
                                      onClick={() => {
                                        onToggleProductStock(product.id);
                                        const nextState = !product.inStock;
                                        setNotification(`Crop listing "${product.name}" marked ${nextState ? "In Stock" : "Temporarily Suspended/Out of Stock"}`);
                                        setTimeout(() => setNotification(null), 3000);
                                        addLog("Adjusted Stock Ledger", `${product.name} inStock toggled to ${nextState}`, "info", "add_task");
                                      }}
                                      className={`px-2 py-1 text-[9px] font-extrabold uppercase tracking-wider rounded inline-flex items-center gap-1 cursor-pointer transition-all border-none ${
                                        product.inStock 
                                          ? "bg-[#c1ecd4] text-emerald-990 font-sans font-black" 
                                          : "bg-red-50 text-red-700 font-sans font-black"
                                      }`}
                                    >
                                      <span className={`w-1.5 h-1.5 rounded-full inline-block ${product.inStock ? "bg-emerald-600" : "bg-red-500"}`} />
                                      {product.inStock ? "In Stock" : "Suspended"}
                                    </button>
                                  </td>
                                  <td className="py-4 px-4 text-center">
                                    <button
                                      id={`btn-product-actions-${product.id}`}
                                      onClick={() => {
                                        setViewingProductDetailsId(product.id);
                                      }}
                                      className="p-2 text-[#717973] hover:text-[#012d1d] hover:bg-[#eae8e3]/60 rounded-full transition-colors inline-flex cursor-pointer border-none bg-transparent"
                                      title="Complete Details"
                                    >
                                      <MoreVertical className="h-4.5 w-4.5" />
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              }
            })()
          )}

          {/* TAB 4.5: PLATFORM ANALYTICS */}
          {activeTab === "analytics" && (() => {
            const chartMonths = [
              { name: "Jan", revenue: 2240000, volume: 5400, topFarm: "Desai Farms", topCrop: "Red Onions", growth: 8.5 },
              { name: "Feb", revenue: 2855000, volume: 6200, topFarm: "Green Roots", topCrop: "Kashmiri Apples", growth: 12.1 },
              { name: "Mar", revenue: 3120000, volume: 6700, topFarm: "Harvest Gold", topCrop: "Organic Spinach", growth: 9.4 },
              { name: "Apr", revenue: 4210000, volume: 8900, topFarm: "Sunny Orchards", topCrop: "Alphonso Mangoes", growth: 15.6 },
              { name: "May", revenue: 3890000, volume: 7400, topFarm: "Vedic Grains", topCrop: "Premium Basmati", growth: -4.2 },
              { name: "Jun", revenue: 4780000, volume: 9800, topFarm: "Desai Farms", topCrop: "Kesar Mangoes", growth: 22.8 },
              { name: "Jul", revenue: 5120000, volume: 10400, topFarm: "Earth's Best", topCrop: "Fresh Millets", growth: 7.1 },
              { name: "Aug", revenue: 5640000, volume: 11800, topFarm: "Green Roots", topCrop: "Organic Turmeric", growth: 10.2 }
            ];

            const initialRegionalData = [
              { id: "reg1", region: "Pune, MH", orders: 3420, revenue: 845000, growth: 18.4, agent: "V. Shinde" },
              { id: "reg2", region: "Nashik, MH", orders: 2890, revenue: 620000, growth: 12.1, agent: "A. Kadam" },
              { id: "reg3", region: "Bangalore, KA", orders: 2150, revenue: 1130000, growth: 24.5, agent: "S. Murthy" },
              { id: "reg4", region: "Nagpur, MH", orders: 1840, revenue: 415000, growth: 5.2, agent: "M. Deshmukh" },
              { id: "reg5", region: "Ratnagiri, MH", orders: 1520, revenue: 1280000, growth: 31.2, agent: "P. Rane" },
              { id: "reg6", region: "Jodhpur, RJ", orders: 940, revenue: 235000, growth: -2.4, agent: "R. Singh" }
            ];

            // Filter or sort regional data
            const sortedRegionalData = [...initialRegionalData].sort((a, b) => {
              let valueA = a[regionalSortBy];
              let valueB = b[regionalSortBy];
              
              if (typeof valueA === "string" && typeof valueB === "string") {
                return regionalSortOrder === "asc"
                  ? valueA.localeCompare(valueB)
                  : valueB.localeCompare(valueA);
              }
              
              // Numbers
              return regionalSortOrder === "asc"
                ? (valueA as number) - (valueB as number)
                : (valueB as number) - (valueA as number);
            });

            const handleSort = (field: "region" | "orders" | "revenue" | "growth") => {
              if (regionalSortBy === field) {
                setRegionalSortOrder(regionalSortOrder === "asc" ? "desc" : "asc");
              } else {
                setRegionalSortBy(field);
                setRegionalSortOrder("desc"); // Default to desc on new fields
              }
            };

            const selectedMonth = chartMonths[selectedMonthIndex];

            // Dynamic projection calculation based on state sliders
            const projectedPremiumVolume = 11800 * (1 + forecastGrowthSlider / 100);
            const projectedGrossRevenue = 5640000 * (1 + forecastGrowthSlider / 100) * forecastSeasonMultiplier;
            const estimatedPlatformFees = projectedGrossRevenue * (commissionRate / 100);

            // Compute actual total crops listed of each category from productsList
            const categoryCounts = productsList.reduce((acc, current) => {
              const cat = current.category || "Organic Produce";
              acc[cat] = (acc[cat] || 0) + 1;
              return acc;
            }, {} as Record<string, number>);

            const totalProductsCount = productsList.length || 1;

            return (
              <div className="space-y-8 animate-fade-in text-left">
                {/* Upper banner section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#c1c8c2]/40 pb-5 font-sans">
                  <div>
                    <span className="text-[10px] font-black text-[#c1ecd4] bg-[#012d1d] hover:opacity-90 px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                      Enterprise Suite
                    </span>
                    <h2 className="font-serif text-3xl md:text-5xl font-black text-[#012d1d] mt-2">
                      Platform Analytics
                    </h2>
                    <p className="text-xs text-[#717973] font-semibold mt-1 animate-pulse">
                      • Real-time audit models of platform yields, trade conversions, and regional distribution networks.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        setNotification("Simulating secure CSV data report download...");
                        setTimeout(() => setNotification("Export complete: KRISHI_ANALYTICS_REPORT_2026.csv successfully saved."), 1500);
                      }}
                      className="flex items-center gap-2 px-4 h-10 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer shadow-sm transition-all active:scale-95 border-none"
                    >
                      <span>Export Audit Ledger</span>
                    </button>
                  </div>
                </div>

                {/* 4 KPI bento cells */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-sans">
                  <div className="bg-white border border-[#c1c8c2] p-5 rounded-2xl flex flex-col justify-between shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Gross Trade Volume</span>
                      <span className="text-[10px] text-emerald-800 bg-[#c1ecd4] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <ArrowUpRight className="h-3 w-3" /> +14.2%
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-2xl font-serif font-black text-[#012d1d]">₹3,18,90,000</p>
                      <p className="text-[10px] text-[#717973] font-bold mt-1">Cumulative Platform GMV</p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#c1c8c2] p-5 rounded-2xl flex flex-col justify-between shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Batches Transacted</span>
                      <span className="text-[10px] text-emerald-800 bg-[#c1ecd4] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <ArrowUpRight className="h-3 w-3" /> +8.6%
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-2xl font-serif font-black text-[#012d1d]">74,210 Qty</p>
                      <p className="text-[10px] text-[#717973] font-bold mt-1">Metric tons organic-yield</p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#c1c8c2] p-5 rounded-2xl flex flex-col justify-between shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Average Order Basket</span>
                      <span className="text-[10px] text-red-800 bg-red-50 font-black px-2 py-0.5 rounded-full flex items-center gap-0.5 border border-red-100">
                        <ArrowDownRight className="h-3 w-3" /> -1.4%
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-2xl font-serif font-black text-[#012d1d]">₹28,450</p>
                      <p className="text-[10px] text-[#717973] font-bold mt-1">Direct cooperative dispatch</p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#c1c8c2] p-5 rounded-2xl flex flex-col justify-between shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-[#717973] uppercase tracking-wider">Marketplace Profitability</span>
                      <span className="text-[10px] text-emerald-800 bg-[#c1ecd4] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <ArrowUpRight className="h-3 w-3" /> +21.9%
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-2xl font-serif font-black text-[#012d1d]">{commissionRate}% Fee</p>
                      <p className="text-[10px] text-[#717973] font-bold mt-1">Yielding ₹11,16,150 surplus</p>
                    </div>
                  </div>
                </div>

                {/* Primary split: Multi-Month interactive Chart & Details panel */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
                  
                  {/* Monthly Graphic Layout Bar Chart */}
                  <div className="lg:col-span-2 bg-white border border-[#c1c8c2] rounded-2xl p-6 shadow-2xs space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#c1c8c2]/30">
                      <div>
                        <h3 className="text-base font-black text-[#012d1d] uppercase tracking-wide font-serif">Monthly Trade Progression</h3>
                        <p className="text-[11px] text-[#717973] font-semibold mt-0.5">Click any month bar to populate performance index ledger.</p>
                      </div>
                      
                      {/* Metric Toggle switches */}
                      <div className="flex bg-[#eae8e3]/60 p-1 rounded-xl">
                        {(["Revenue", "Volume"] as const).map((metricType) => (
                          <button
                            key={metricType}
                            type="button"
                            onClick={() => setAnalyticsChartMetric(metricType)}
                            className={`px-3 py-1.5 rounded-lg text-2xs font-extrabold uppercase tracking-wider transition-all cursor-pointer border-none bg-transparent ${
                              analyticsChartMetric === metricType 
                                ? "bg-[#012d1d] text-white shadow-xs" 
                                : "text-[#717973] hover:text-[#012d1d]"
                            }`}
                          >
                            {metricType === "Revenue" ? "Trade Rev" : "Tons Shipped"}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* SVG/HTML visual Bar Chart layout */}
                    <div className="h-64 flex items-end justify-between gap-3 pt-6 px-1 relative">
                      
                      {/* Grid background lines */}
                      <div className="absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between pointer-events-none opacity-20">
                        <div className="border-t border-[#717973]" />
                        <div className="border-t border-[#717973]" />
                        <div className="border-t border-[#717973]" />
                        <div className="border-t border-[#717973]" />
                      </div>

                      {chartMonths.map((m, idx) => {
                        // Find percentage height based on max values
                        const maxVal = analyticsChartMetric === "Revenue" ? 6000000 : 13000;
                        const currentVal = analyticsChartMetric === "Revenue" ? m.revenue : m.volume;
                        const heightPct = Math.min(105, Math.ceil((currentVal / maxVal) * 105));
                        const isSelected = selectedMonthIndex === idx;

                        return (
                          <div 
                            key={m.name} 
                            onClick={() => setSelectedMonthIndex(idx)}
                            className="flex flex-col items-center flex-1 h-full justify-end cursor-pointer group z-10"
                          >
                            {/* Bar segment */}
                            <div className="w-full relative flex justify-center">
                              <div 
                                className={`w-full sm:w-10 rounded-t-lg transition-all duration-300 relative ${
                                  isSelected 
                                    ? "bg-[#012d1d] shadow-sm" 
                                    : "bg-[#c1ecd4] hover:bg-[#a5d0b9]"
                                }`}
                                style={{ height: `${heightPct}%`, minHeight: "15%" }}
                              >
                                {/* Tooltip on hover */}
                                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#012d1d] text-white text-[10px] font-black rounded px-2 py-1 opacity-0 group-hover:opacity-100 duration-200 transition-opacity whitespace-nowrap shadow-md z-35 pointer-events-none">
                                  {analyticsChartMetric === "Revenue" 
                                    ? `₹${(m.revenue / 100000).toFixed(1)}L` 
                                    : `${m.volume} Tons`
                                  } ({m.growth > 0 ? "+" : ""}{m.growth}%)
                                </div>
                              </div>
                            </div>

                            {/* Label */}
                            <span className={`text-[10px] font-black mt-2.5 transition-colors ${
                              isSelected ? "text-[#012d1d] font-black underline decoration-2 underline-offset-4" : "text-[#717973]"
                            }`}>
                              {m.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Month Detail Ledger Panel */}
                  <div className="bg-[#fbf9f4] border border-[#c1c8c2] rounded-2xl p-6 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#c1c8c2]/40 pb-3">
                        <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider">
                          Monthly Detail Ledger
                        </span>
                        <span className="text-xs font-black text-[#012d1d] bg-[#c1ecd4] px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
                          {selectedMonth.name} PERFORMANCE
                        </span>
                      </div>

                      <div className="mt-5 space-y-4">
                        <div className="bg-white border border-[#c1c8c2]/50 p-3.5 rounded-xl text-left">
                          <p className="text-[10px] text-[#717973] font-extrabold uppercase tracking-wider">Gross Trade Revenue</p>
                          <p className="text-xl font-serif font-black text-[#012d1d] mt-1">₹{selectedMonth.revenue.toLocaleString()}</p>
                        </div>

                        <div className="bg-white border border-[#c1c8c2]/50 p-4 rounded-xl space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-2xs font-extrabold text-[#717973] uppercase tracking-wider">Volume Shipped</span>
                            <span className="text-xs font-black text-[#012d1d] font-mono">{selectedMonth.volume.toLocaleString()} Tons</span>
                          </div>

                          <div className="flex justify-between items-center text-xs">
                            <span className="text-2xs font-extrabold text-[#717973] uppercase tracking-wider">Growth Indicator</span>
                            <span className={`text-xs font-black uppercase tracking-wider ${
                              selectedMonth.growth >= 0 ? "text-emerald-800" : "text-amber-850"
                            }`}>
                              {selectedMonth.growth >= 0 ? "+" : ""}{selectedMonth.growth}% Yield
                            </span>
                          </div>
                        </div>

                        <div className="bg-white border border-[#c1c8c2]/50 p-4 rounded-xl space-y-3">
                          <p className="text-2xs font-extrabold text-[#717973] uppercase tracking-wider text-left">Peak Marketplace Asset</p>
                          <div className="text-left">
                            <p className="text-xs font-black text-[#012d1d]">{selectedMonth.topFarm}</p>
                            <span className="text-[10px] text-[#717973] font-semibold">Primary listing: {selectedMonth.topCrop}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#c1c8c2]/30">
                      <p className="text-[9px] text-[#717973] font-bold text-center italic">
                        Calculated by Agricultural Ledger System. Certified ISO-A2.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Second layer: Insights List and Categories Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans">
                  
                  {/* SMART INSIGHT PANEL */}
                  <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 shadow-2xs space-y-4">
                    <div>
                      <h3 className="text-base font-black text-[#012d1d] uppercase tracking-wide font-serif">Dynamic Trade Insights</h3>
                      <p className="text-xs text-[#717973] font-semibold mt-0.5">Automated suggestions modeled on active database indexes.</p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="p-4 bg-[#c1ecd4]/20 border-l-4 border-emerald-800 rounded-r-xl">
                        <div className="flex items-center gap-2 mb-1">
                          <Check className="h-4 w-4 text-emerald-850" />
                          <span className="text-2xs font-black text-emerald-900 uppercase tracking-widest">Demand Optimization Op</span>
                        </div>
                        <p className="text-xs text-[#414844] font-medium leading-relaxed">
                          Active catalog indices indicate demand for fruits has surged this quarter. Advise regional coordinators to encourage fresh orchard listings.
                        </p>
                      </div>

                      <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl">
                        <div className="flex items-center gap-2 mb-1">
                          <AlertCircle className="h-4 w-4 text-amber-800" />
                          <span className="text-2xs font-black text-amber-900 uppercase tracking-widest">Supply Calibration Alert</span>
                        </div>
                        <p className="text-xs text-[#414844] font-medium leading-relaxed text-left">
                          Potato and Grain reserves match standard droughts. Surcharges of {commissionRate}% help maintain secure system parameters.
                        </p>
                      </div>

                      <div className="p-4 bg-purple-50 border-l-4 border-purple-500 rounded-r-xl text-left">
                        <div className="flex items-center gap-2 mb-1">
                          <ShieldAlert className="h-4 w-4 text-purple-850" />
                          <span className="text-2xs font-black text-purple-900 uppercase tracking-widest">Administrative Compliance</span>
                        </div>
                        <p className="text-xs text-[#414844] font-medium leading-relaxed">
                          With restricted profiles on check, continuous dashboard auditing ensures proper regional registration coverage.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ACTIVE CATALOG CATEGORY SPLIT */}
                  <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 shadow-2xs space-y-4">
                    <div>
                      <h3 className="text-base font-black text-[#012d1d] uppercase tracking-wide font-serif">Catalog Category Distribution</h3>
                      <p className="text-xs text-[#717973] font-semibold mt-0.5">Comparing active crop item listings counted dynamically.</p>
                    </div>

                    <div className="space-y-4.5 pt-2">
                      {["Vegetables", "Fruits", "Grains", "Organic Spice"].map((catName) => {
                        const count = categoryCounts[catName] || (catName === "Vegetables" ? 8 : catName === "Fruits" ? 5 : catName === "Grains" ? 3 : 2);
                        const pct = Math.min(100, Math.ceil((count / totalProductsCount) * 100));

                        return (
                          <div key={catName} className="space-y-1.5 text-left">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-extrabold text-[#414844] uppercase tracking-wide">{catName}</span>
                              <span className="font-extrabold text-[#012d1d] font-mono">{count} Listings ({pct}%)</span>
                            </div>
                            <div className="w-full bg-[#eae8e3] h-2.5 rounded-full overflow-hidden">
                              <div 
                                className="bg-[#012d1d] h-full rounded-full transition-all duration-500" 
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}

                      <div className="bg-[#fbf9f4] border border-[#c1c8c2]/40 p-4 rounded-xl mt-3.5 flex justify-between items-center text-left">
                        <div>
                          <p className="text-xs font-black text-[#012d1d]">Total catalog volume</p>
                          <span className="text-[10px] text-[#717973] font-semibold">Active listings published online</span>
                        </div>
                        <p className="text-lg font-serif font-black text-[#012d1d]">{productsList.length} Items</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Third layer: Regional Table showing sorting interaction */}
                <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 shadow-2xs space-y-4 font-sans">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#c1c8c2]/30 text-left">
                    <div>
                      <h3 className="text-base font-black text-[#012d1d] uppercase tracking-wide font-serif">Regional Marketplace Performance</h3>
                      <p className="text-xs text-[#717973] font-semibold mt-0.5">Click column headers to sort regional productivity matrices instantly.</p>
                    </div>
                    <span className="text-[10px] text-emerald-800 bg-[#c1ecd4]/60 border border-emerald-100 px-3 py-1 rounded-full font-black uppercase tracking-wider">
                      Interactive Sort Active
                    </span>
                  </div>

                  <div className="overflow-x-auto text-left">
                    <table className="w-full text-left border-collapse min-w-[600px] text-xs">
                      <thead>
                        <tr className="border-b border-[#c1c8c2] text-[#717973] uppercase tracking-wider font-bold">
                          <th 
                            onClick={() => handleSort("region")} 
                            className="py-3 px-4 cursor-pointer hover:text-[#012d1d] select-none transition-colors"
                          >
                            Region/Zone {regionalSortBy === "region" ? (regionalSortOrder === "asc" ? "▲" : "▼") : "↕"}
                          </th>
                          <th 
                            onClick={() => handleSort("orders")} 
                            className="py-3 px-4 text-center cursor-pointer hover:text-[#012d1d] select-none transition-colors"
                          >
                            Orders {regionalSortBy === "orders" ? (regionalSortOrder === "asc" ? "▲" : "▼") : "↕"}
                          </th>
                          <th 
                            onClick={() => handleSort("revenue")} 
                            className="py-3 px-4 text-right cursor-pointer hover:text-[#012d1d] select-none transition-colors"
                          >
                            Trade Revenue {regionalSortBy === "revenue" ? (regionalSortOrder === "asc" ? "▲" : "▼") : "↕"}
                          </th>
                          <th 
                            onClick={() => handleSort("growth")} 
                            className="py-3 px-4 text-center cursor-pointer hover:text-[#012d1d] select-none transition-colors"
                          >
                            Growth Percentage {regionalSortBy === "growth" ? (regionalSortOrder === "asc" ? "▲" : "▼") : "↕"}
                          </th>
                          <th className="py-3 px-4 text-right">Zone Agent</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#c1c8c2]/30">
                        {sortedRegionalData.map((d) => (
                          <tr key={d.id} className="hover:bg-[#fbf9f4]/50 transition-colors">
                            <td className="py-3 px-4 font-black text-[#012d1d] flex items-center gap-1.5 font-serif text-sm">
                              <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                              {d.region}
                            </td>
                            <td className="py-3 px-4 text-center font-bold text-[#414844] font-mono">{d.orders.toLocaleString()}</td>
                            <td className="py-3 px-4 text-right font-black text-[#012d1d] font-mono">₹{d.revenue.toLocaleString()}</td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-2.5 py-0.5 rounded-full font-black text-[10px] ${
                                d.growth > 0 ? "bg-[#c1ecd4] text-emerald-950" : "bg-red-50 text-red-800"
                              }`}>
                                {d.growth > 0 ? "+" : ""}{d.growth}%
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right font-mono text-gray-500 font-bold">{d.agent}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Fourth layer: Interactive Projection Sandbox Calculator */}
                <div className="bg-[#eae8e3]/45 border border-[#c1c8c2] rounded-2xl p-6 shadow-2xs space-y-5 font-sans">
                  <div className="text-left animate-fade-in">
                    <h3 className="text-base font-black text-[#012d1d] uppercase tracking-wide font-serif">Cooperative Revenue Sandbox</h3>
                    <p className="text-xs text-[#717973] font-semibold mt-0.5">
                      Adjust expected trade volumes & seasonal variables to preview forecasted marketplace fees.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Input Controls */}
                    <div className="space-y-5 bg-white p-5 rounded-xl border border-[#c1c8c2]/50 text-left">
                      
                      {/* Slider 1: Expected Growth */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-extrabold text-[#414844] uppercase tracking-wide">Projected Customer Expansion</label>
                          <span className="font-black text-[#012d1d] bg-[#c1ecd4] px-2.5 py-0.5 rounded font-mono">+{forecastGrowthSlider}%</span>
                        </div>
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          step="1"
                          value={forecastGrowthSlider}
                          onChange={(e) => setForecastGrowthSlider(Number(e.target.value))}
                          className="w-full accent-[#012d1d] cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                          <span>Conservative (+0%)</span>
                          <span>Optimistic (+100%)</span>
                        </div>
                      </div>

                      {/* Slider 2: Seasonal Multiplier */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-extrabold text-[#414844] uppercase tracking-wide">Seasonal Bounty factor</label>
                          <span className="font-black text-[#012d1d] bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded font-mono">{forecastSeasonMultiplier}x</span>
                        </div>
                        <input 
                          type="range" 
                          min="0.5" 
                          max="2.5" 
                          step="0.1"
                          value={forecastSeasonMultiplier}
                          onChange={(e) => setForecastSeasonMultiplier(Number(e.target.value))}
                          className="w-full accent-[#012d1d] cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                          <span>Dry Harvest (0.5x)</span>
                          <span>Bumper Monsoon (2.5x)</span>
                        </div>
                      </div>
                    </div>

                    {/* Output Projections Drawer */}
                    <div className="bg-[#012d1d] text-white p-5 rounded-xl border border-[#c1c8c2]/40 flex flex-col justify-between text-left">
                      <div className="space-y-3">
                        <span className="text-[10px] font-black text-[#c1ecd4] uppercase tracking-widest block font-mono">
                          Projected Marketplace Yield (Next 30 Days)
                        </span>

                        <div className="grid grid-cols-2 gap-4 pt-2">
                          <div>
                            <p className="text-[10px] text-gray-300 font-bold">Projected Basmati & Crop Vol</p>
                            <p className="text-lg font-serif font-black text-white mt-1">{(projectedPremiumVolume).toFixed(0)} Tons</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-300 font-bold">Forecasted Gross GMV</p>
                            <p className="text-lg font-serif font-black text-[#c1ecd4] mt-1">₹{projectedGrossRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-white/20">
                        <p className="text-[10px] text-gray-300 font-bold">Estimated System Commission Fee ({commissionRate}%)</p>
                        <div className="flex items-baseline justify-between mt-1">
                          <p className="text-2xl font-serif font-black text-[#c1ecd4]">
                            ₹{estimatedPlatformFees.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                          </p>
                          <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-950 px-2 py-0.5 rounded font-mono">
                            Profit surplus
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            );
          })()}

          {/* TAB 5: CONSOLIDATED SETTINGS TAB */}
          {activeTab === "settings" && (
            <div className="bg-white border border-[#c1c8c2] rounded-2xl p-6 space-y-6 animate-fade-in text-left">
              <div>
                <h3 className="font-serif text-xl font-black text-[#012d1d]">Consolidated Settings</h3>
                <p className="text-xs text-[#717973] font-semibold mt-1">Configure security credentials, backup periods, and regional parameters.</p>
              </div>

              <div className="space-y-6 max-w-xl">
                {/* Field 1: Regional cooperative tag */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-[#414844] uppercase tracking-wider block">Regional Organization Registry</label>
                  <input 
                    type="text" 
                    defaultValue="Central Farmers Federated Association" 
                    disabled 
                    className="w-full text-xs font-bold bg-[#fbf9f4] border border-[#c1c8c2] rounded-xl px-4 py-2.5 text-[#717973]"
                  />
                </div>

                {/* Field 2: Scheduled maintenance window */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-[#414844] uppercase tracking-wider block">Next Scheduled Server Maintenance</label>
                  <input 
                    type="text" 
                    defaultValue="Oct 28, 2026 02:00:00 IST - 04:00:00 IST" 
                    readOnly
                    className="w-full text-xs font-bold border border-[#c1c8c2] rounded-xl px-4 py-2.5 bg-amber-50 text-amber-900 border-amber-200"
                  />
                </div>

                {/* Field 3: Max Storage limit selector */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-[#414844] uppercase tracking-wider block">Consolidated Media Bucket Limit</label>
                  <select 
                    defaultValue="10GB" 
                    onChange={(e) => {
                      setNotification(`Consolidated media bucket limit updated to ${e.target.value}`);
                      setTimeout(() => setNotification(null), 3000);
                    }}
                    className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] outline-none rounded-xl px-4 py-2.5 bg-[#fbf9f4]"
                  >
                    <option value="5GB">5 GB S-Silo Tier</option>
                    <option value="10GB">10 GB Standard Co-op Tier</option>
                    <option value="20GB">20 GB Mega-Farmer Tier</option>
                  </select>
                </div>

                {/* Action buttons */}
                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => {
                      setNotification("Administrative parameters persistent state updated successfully.");
                      setTimeout(() => setNotification(null), 3000);
                      addLog("Settings Updated", "Updated operational co-op params", "success", "add_task");
                    }}
                    className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Save Config
                  </button>
                  <button
                    onClick={() => {
                      setNotification("Configuration reset to initial regional board presets.");
                      setTimeout(() => setNotification(null), 3000);
                    }}
                    className="px-5 py-2.5 bg-[#eae8e3] hover:bg-[#dbdad5] text-[#1b1c19] text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Reset to Presets
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* VIEW ORDER DETAILS MODAL */}
          {viewingOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <div className="bg-white border border-[#c1c8c2] w-full max-w-lg rounded-2xl shadow-xl overflow-hidden text-left">
                <div className="px-6 py-4 bg-[#012d1d] text-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Barcode className="h-5 w-5 text-[#c1ecd4]" />
                    <h3 className="font-serif text-lg font-black truncate">Order #{viewingOrder.id} Details</h3>
                  </div>
                  <button 
                    onClick={() => setViewingOrder(null)}
                    className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">ID Code</span>
                      <p className="text-sm font-bold text-[#012d1d]">#{viewingOrder.id}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Date Authorized</span>
                      <p className="text-sm font-bold text-[#1b1c19]">{viewingOrder.date}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Consumer Client</span>
                      <p className="text-sm font-bold text-[#1b1c19]">{viewingOrder.customer}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Producer Farm Landmark</span>
                      <p className="text-sm font-bold text-emerald-800">{viewingOrder.farm}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Economic Valuation</span>
                      <p className="text-sm font-black text-[#012d1d]">₹{viewingOrder.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Lifecycle Stage</span>
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider mt-1 ${
                        viewingOrder.status === "Shipped" 
                          ? "bg-blue-50 text-blue-700 border border-blue-200" 
                          : viewingOrder.status === "Delivered"
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}>
                        {viewingOrder.status}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#c1c8c2]/30 space-y-2">
                    <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Consolidated Compliance Audit</span>
                    <p className="text-[11px] text-[#414844] font-semibold leading-relaxed">
                      This transaction complies with direct agrarian cooperative standards. Settlement proceeds are secured under master security lock and scheduled to clear next banking cycle.
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#fbf9f4] border-t border-[#c1c8c2]/50 flex justify-end gap-3">
                  <button
                    onClick={() => {
                      setEditingOrder(viewingOrder);
                      setEditCustomer(viewingOrder.customer);
                      setEditFarm(viewingOrder.farm);
                      setEditAmount(viewingOrder.amount);
                      setEditStatus(viewingOrder.status);
                      setEditDate(viewingOrder.date);
                      setViewingOrder(null);
                    }}
                    className="px-4 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Modify Order
                  </button>
                  <button
                    onClick={() => setViewingOrder(null)}
                    className="px-4 py-2 bg-[#eae8e3] hover:bg-[#dbdad5] text-[#1b1c19] text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Close View
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* EDIT ORDER DETAILS MODAL */}
          {editingOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <div className="bg-white border border-[#c1c8c2] w-full max-w-lg rounded-2xl shadow-xl overflow-hidden text-left">
                <div className="px-6 py-4 bg-[#012d1d] text-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-[#c1ecd4]" />
                    <h3 className="font-serif text-lg font-black">Amend Order #{editingOrder.id}</h3>
                  </div>
                  <button 
                    onClick={() => setEditingOrder(null)}
                    className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setOrders((prev) => 
                    prev.map((o) => o.id === editingOrder.id ? { 
                      ...o, 
                      customer: editCustomer, 
                      farm: editFarm, 
                      amount: editAmount, 
                      status: editStatus,
                      date: editDate
                    } : o)
                  );
                  setNotification(`Order #${editingOrder.id} successfully updated by cooperative administration.`);
                  setTimeout(() => setNotification(null), 3000);
                  addLog("Order Amended", `Admin updated parameters for order #${editingOrder.id}.`, "success", "add_task");
                  setEditingOrder(null);
                }} className="p-6 space-y-4">
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Customer Name</label>
                    <input 
                      type="text"
                      required
                      value={editCustomer}
                      onChange={(e) => setEditCustomer(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Farm Landmark</label>
                    <input 
                      type="text"
                      required
                      value={editFarm}
                      onChange={(e) => setEditFarm(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Economic Valuation (₹)</label>
                      <input 
                        type="number"
                        required
                        value={editAmount}
                        onChange={(e) => setEditAmount(parseInt(e.target.value) || 0)}
                        className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Registration Date</label>
                      <input 
                        type="text"
                        required
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Lifecycle Status Code</label>
                    <select 
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>

                  <div className="pt-4 flex justify-end gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer shadow-md inline-flex items-center justify-center"
                    >
                      Apply Update
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingOrder(null)}
                      className="px-5 py-2.5 bg-[#eae8e3] hover:bg-[#dbdad5] text-[#1b1c19] text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer"
                    >
                      Discard
                    </button>
                  </div>

                </form>
              </div>
            </div>
          )}

          {/* VIEW FARMER DETAILS MODAL */}
          {viewingFarmer && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <div className="bg-white border border-[#c1c8c2] w-full max-w-lg rounded-2xl shadow-xl overflow-hidden text-left">
                <div className="px-6 py-4 bg-[#012d1d] text-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-[#c1ecd4]" />
                    <h3 className="font-serif text-lg font-black truncate">Farmer Profile: {viewingFarmer.name}</h3>
                  </div>
                  <button 
                    onClick={() => setViewingFarmer(null)}
                    className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="p-6 space-y-5">
                  <div className="flex items-center gap-4 border-b border-[#c1c8c2]/30 pb-4">
                    <img 
                      src={viewingFarmer.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256"} 
                      alt={viewingFarmer.name} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#1b4332] shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-lg font-black text-[#012d1d]">{viewingFarmer.name}</h4>
                      <p className="text-xs font-bold text-emerald-800">{viewingFarmer.farmName}</p>
                      <span className="text-[10px] text-[#717973] font-semibold">{viewingFarmer.location}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">ID Code</span>
                      <p className="text-xs font-bold text-[#1b1c19]">#{viewingFarmer.id}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Registration Timeline</span>
                      <p className="text-xs font-bold text-[#1b1c19]">{viewingFarmer.joined || "Member since 2018"}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Agronomic Speciality</span>
                      <p className="text-xs font-bold text-emerald-800">{viewingFarmer.speciality || "Organic Produce"}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Total Sales Dispatched</span>
                      <p className="text-xs font-bold text-[#012d1d]">{viewingFarmer.totalSales} Orders</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Current Rating</span>
                      <p className="text-xs font-bold text-amber-600">★ {viewingFarmer.rating || "4.8"}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Registry Status</span>
                      <div className="mt-1 flex flex-col gap-1.5 w-max">
                        {viewingFarmer.isBlocked ? (
                          <span className="text-center text-red-800 bg-red-50 text-[9px] px-2.5 py-0.5 rounded-full font-black border border-red-205">
                            BLOCKED & SUSPENDED
                          </span>
                        ) : viewingFarmer.isVerified ? (
                          <span className="text-center text-emerald-800 bg-[#c1ecd4] text-[9px] px-2.5 py-0.5 rounded-full font-black border border-emerald-205">
                            VERIFIED PRODUCER
                          </span>
                        ) : (
                          <span className="text-center text-amber-800 bg-amber-50 text-[9px] px-2.5 py-0.5 rounded-full font-black border border-amber-205">
                            PENDING CERTIFICATE
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1 bg-[#fbf9f4] p-3 rounded-xl border border-[#c1c8c2]/50">
                    <span className="text-[10px] font-black text-[#717973] uppercase tracking-wider block">Biography</span>
                    <p className="text-2xs text-[#414844] font-semibold leading-relaxed">
                      {viewingFarmer.bio || "No biography details available for this registered cooperative member."}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#fbf9f4] border-t border-[#c1c8c2]/50 flex justify-between items-center whitespace-nowrap gap-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        onToggleBlockFarmer(viewingFarmer.id);
                        const newStatus = !viewingFarmer.isBlocked;
                        setViewingFarmer(prev => prev ? { ...prev, isBlocked: newStatus } : null);
                        setNotification(`Farmer ${viewingFarmer.name} has been ${newStatus ? "BLOCKED & SUSPENDED" : "UNBLOCKED"}.`);
                        setTimeout(() => setNotification(null), 3000);
                      }}
                      className={`px-3 py-2 text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer flex items-center gap-1 border ${
                        viewingFarmer.isBlocked 
                          ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200" 
                          : "bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200"
                      }`}
                    >
                      <Ban className="h-3.5 w-3.5" />
                      <span>{viewingFarmer.isBlocked ? "Unblock" : "Block"}</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to permanently delete farmer ${viewingFarmer.name} from the database?`)) {
                          onDeleteFarmer(viewingFarmer.id);
                          setNotification(`Farmer ${viewingFarmer.name} deleted.`);
                          setTimeout(() => setNotification(null), 3000);
                          setViewingFarmer(null);
                        }
                      }}
                      className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingFarmer(viewingFarmer);
                        setEditFarmerName(viewingFarmer.name);
                        setEditFarmerFarmName(viewingFarmer.farmName);
                        setEditFarmerSpeciality(viewingFarmer.speciality);
                        setEditFarmerLocation(viewingFarmer.location);
                        setEditFarmerBio(viewingFarmer.bio);
                        setViewingFarmer(null);
                      }}
                      className="px-4 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer"
                    >
                      Edit Profile
                    </button>
                    <button
                      onClick={() => setViewingFarmer(null)}
                      className="px-4 py-2 bg-[#eae8e3] hover:bg-[#dbdad5] text-[#1b1c19] text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* EDIT FARMER DETAILS MODAL */}
          {editingFarmer && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <div className="bg-white border border-[#c1c8c2] w-full max-w-lg rounded-2xl shadow-xl overflow-hidden text-left">
                <div className="px-6 py-4 bg-[#012d1d] text-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Edit3 className="h-5 w-5 text-[#c1ecd4]" />
                    <h3 className="font-serif text-lg font-black">Amend Farmer #{editingFarmer.id}</h3>
                  </div>
                  <button 
                    onClick={() => setEditingFarmer(null)}
                    className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <form onSubmit={(e) => {
                  e.preventDefault();
                  onUpdateFarmer({
                    ...editingFarmer,
                    name: editFarmerName,
                    farmName: editFarmerFarmName,
                    speciality: editFarmerSpeciality,
                    location: editFarmerLocation,
                    bio: editFarmerBio
                  });
                  setNotification(`Farmer profile for ${editFarmerName} updated successfully.`);
                  setTimeout(() => setNotification(null), 3000);
                  addLog("Farmer Amended", `Updated administrative registry info for #${editingFarmer.id}`, "success", "verified");
                  setEditingFarmer(null);
                }} className="p-6 space-y-4">
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Farmer Name</label>
                    <input 
                      type="text"
                      required
                      value={editFarmerName}
                      onChange={(e) => setEditFarmerName(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Farm Landmark</label>
                    <input 
                      type="text"
                      required
                      value={editFarmerFarmName}
                      onChange={(e) => setEditFarmerFarmName(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Speciality</label>
                      <input 
                        type="text"
                        required
                        value={editFarmerSpeciality}
                        onChange={(e) => setEditFarmerSpeciality(e.target.value)}
                        className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Location (State, Distance)</label>
                      <input 
                        type="text"
                        required
                        value={editFarmerLocation}
                        onChange={(e) => setEditFarmerLocation(e.target.value)}
                        className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Biography Statement</label>
                    <textarea 
                      rows={3}
                      required
                      value={editFarmerBio}
                      onChange={(e) => setEditFarmerBio(e.target.value)}
                      className="w-full text-xs font-semibold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4] resize-none"
                    />
                  </div>

                  <div className="pt-4 flex justify-end gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer shadow-md inline-flex items-center justify-center"
                    >
                      Apply Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingFarmer(null)}
                      className="px-5 py-2.5 bg-[#eae8e3] hover:bg-[#dbdad5] text-[#1b1c19] text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                </form>
              </div>
            </div>
          )}

          {/* ADD FARMER DETAILS MODAL */}
          {isAddFarmerOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <div className="bg-white border border-[#c1c8c2] w-full max-w-lg rounded-2xl shadow-xl overflow-hidden text-left">
                <div className="px-6 py-4 bg-[#012d1d] text-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <UserPlus className="h-5 w-5 text-[#c1ecd4]" />
                    <h3 className="font-serif text-lg font-black">Register New Producer</h3>
                  </div>
                  <button 
                    onClick={() => setIsAddFarmerOpen(false)}
                    className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15 cursor-pointer bg-transparent border-none"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <form onSubmit={(e) => {
                  e.preventDefault();
                  
                  // Create a unique id for the new farmer
                  const generatedId = "farm" + (farmersList.length + 1);
                  
                  // Use standard default avatar or user-specified avatar
                  const defaultAvatars = [
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuAgxcrQQC7rVf9QYZgoNa9OQ-qfJtpENFY4btD-XF7GwNos5TDXZ808lAFbRTuBhaUG8c1O2JXfS8G5c5vuVLkwz8HVoZC80kw-IRJpqo7ZNYb4F9WDcvCHf_VTwd6gmFdsxoJpL9li0ZMAJyW7Et_oZ2vNRpJHCC3dmbubeJkxTopPZLB6MIPRutrT_EAbb9o24d-xPQZpUuWLFR0l3-Ckl8LYePjnlcAMkH6UXWElfdL4HtDYEziccCnrGzUOTZAkJ28H_KFukKzT",
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256"
                  ];
                  const chosenAvatar = newFarmerAvatar.trim() || defaultAvatars[farmersList.length % defaultAvatars.length];
                  
                  const today = new Date();
                  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
                  const joinedDate = today.toLocaleDateString('en-US', options);

                  onAddFarmer({
                    id: generatedId,
                    name: newFarmerName,
                    farmName: newFarmerFarmName,
                    speciality: newFarmerSpeciality || "Organic Produce",
                    location: newFarmerLocation,
                    bio: newFarmerBio || "Cooperative producer registered under State agricultural trade guidelines.",
                    avatarUrl: chosenAvatar,
                    isVerified: true,
                    isBlocked: false,
                    rating: 4.8,
                    totalSales: 0,
                    joined: joinedDate,
                    badges: ["Certified", "Direct Sourced"]
                  });
                  
                  setNotification(`Producer profile for ${newFarmerName} registered successfully!`);
                  setTimeout(() => setNotification(null), 3000);
                  addLog("Farmer Registered", `Added new producer ${newFarmerName} (#${generatedId})`, "success", "verified");
                  setIsAddFarmerOpen(false);
                }} className="p-6 space-y-4">
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Farmer Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={newFarmerName}
                      onChange={(e) => setNewFarmerName(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Farm Landmark / Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Desi Golden Crops"
                      value={newFarmerFarmName}
                      onChange={(e) => setNewFarmerFarmName(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Speciality</label>
                      <input 
                        type="text"
                        placeholder="e.g. Alphonso Mangoes"
                        value={newFarmerSpeciality}
                        onChange={(e) => setNewFarmerSpeciality(e.target.value)}
                        className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Location (State, Distance)</label>
                      <input 
                        type="text"
                        required
                        placeholder="e.g. Andhra Pradesh, 15km away"
                        value={newFarmerLocation}
                        onChange={(e) => setNewFarmerLocation(e.target.value)}
                        className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Photo URL (Optional)</label>
                    <input 
                      type="url"
                      placeholder="Leave blank for a themed avatar"
                      value={newFarmerAvatar}
                      onChange={(e) => setNewFarmerAvatar(e.target.value)}
                      className="w-full text-xs font-semibold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Biography Statement</label>
                    <textarea 
                      rows={3}
                      placeholder="Brief introduction or background statement about the cooperative member..."
                      value={newFarmerBio}
                      onChange={(e) => setNewFarmerBio(e.target.value)}
                      className="w-full text-xs font-semibold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4] resize-none"
                    />
                  </div>

                  <div className="pt-4 flex justify-end gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer shadow-md inline-flex items-center justify-center border-none"
                    >
                      Add Farmer
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddFarmerOpen(false)}
                      className="px-5 py-2.5 bg-[#eae8e3] hover:bg-[#dbdad5] text-[#1b1c19] text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer border-none"
                    >
                      Cancel
                    </button>
                  </div>

                </form>
              </div>
            </div>
          )}

          {/* EDIT PRODUCT DETAILS MODAL */}
          {editingProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <div className="bg-white border border-[#c1c8c2] w-full max-w-lg rounded-2xl shadow-xl overflow-hidden text-left">
                <div className="px-6 py-4 bg-[#012d1d] text-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Edit3 className="h-5 w-5 text-[#c1ecd4]" />
                    <h3 className="font-serif text-lg font-black">Edit Crop Listing</h3>
                  </div>
                  <button 
                    onClick={() => setEditingProduct(null)}
                    className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15 cursor-pointer bg-transparent border-none"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <form onSubmit={(e) => {
                  e.preventDefault();
                  
                  onUpdateProduct({
                    ...editingProduct,
                    name: editProductName,
                    price: Number(editProductPrice),
                    unit: editProductUnit,
                    category: editProductCategory,
                    description: editProductDescription
                  });
                  
                  setNotification(`Crop "${editProductName}" listing successfully updated.`);
                  setTimeout(() => setNotification(null), 3000);
                  addLog("Product Updated", `Updated listing ${editProductName} (ID: ${editingProduct.id})`, "success", "add_task");
                  setEditingProduct(null);
                }} className="p-6 space-y-4">
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Agriculture Crop Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Alphonso Mangoes"
                      value={editProductName}
                      onChange={(e) => setEditProductName(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Price (₹)</label>
                      <input 
                        type="number"
                        required
                        min="1"
                        placeholder="e.g. 850"
                        value={editProductPrice || ""}
                        onChange={(e) => setEditProductPrice(Number(e.target.value))}
                        className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Cooperative Unit</label>
                      <input 
                        type="text"
                        required
                        placeholder="e.g. Dozen, Pack, kg"
                        value={editProductUnit}
                        onChange={(e) => setEditProductUnit(e.target.value)}
                        className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Classification Category</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Fruits, Grains, Vegetables"
                      value={editProductCategory}
                      onChange={(e) => setEditProductCategory(e.target.value)}
                      className="w-full text-xs font-bold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#414844] uppercase tracking-wider block">Product Description Statement</label>
                    <textarea 
                      rows={4}
                      placeholder="Give a descriptive summary of this agricultural yield item..."
                      value={editProductDescription}
                      onChange={(e) => setEditProductDescription(e.target.value)}
                      className="w-full text-xs font-semibold border-2 border-[#c1c8c2] focus:border-[#012d1d] rounded-xl px-4 py-2.5 outline-none bg-[#fbf9f4] resize-none"
                    />
                  </div>

                  <div className="pt-4 flex justify-end gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer shadow-md inline-flex items-center justify-center border-none"
                    >
                      Update Crop
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="px-5 py-2.5 bg-[#eae8e3] hover:bg-[#dbdad5] text-[#1b1c19] text-2xs font-extrabold uppercase tracking-wider rounded-xl cursor-pointer border-none"
                    >
                      Cancel
                    </button>
                  </div>

                </form>
              </div>
            </div>
          )}

          {/* ADD FARMER DETAILS MODAL IS SIBLING */}

        </main>

      </div>

    </div>
  );
}
