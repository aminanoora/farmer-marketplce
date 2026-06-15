import React, { useState, useEffect } from "react";
import { 
  Home, 
  User, 
  MapPin, 
  CreditCard, 
  History, 
  LogOut, 
  ChevronRight, 
  ShoppingBag, 
  Receipt,
  Plus,
  Trash2,
  AlertTriangle,
  Lock,
  Leaf,
  Check,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  ShieldCheck,
  Info,
  Calendar,
  DollarSign,
  Truck,
  ArrowRight,
  ChevronLeft,
  X,
  Package,
  RefreshCw,
  Search
} from "lucide-react";

interface OrderItem {
  name: string;
  quantity: string;
  price: number;
}

interface OrderRecord {
  id: string; // Order ID
  orderId: string;
  date: string;
  timestamp: number;
  farmName: string;
  farmLabel: string;
  itemsString: string;
  total: number;
  status: "Delivered" | "Out for Delivery" | "Processing";
  items: OrderItem[];
}

interface OrderHistoryPageProps {
  userEmail?: string;
  userName?: string;
  userAvatar?: string;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
  onAddToCart?: (productName: string, price: number) => void; // Option to re-purchase items
}

const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: "KM-82741",
    orderId: "#KM-82741",
    date: "Oct 24, 2023",
    timestamp: 1698105600000,
    farmName: "Green Valley Farm",
    farmLabel: "Organic Mangoes, Raw Honey",
    itemsString: "Organic Mangoes, Raw Honey",
    total: 2400,
    status: "Delivered",
    items: [
      { name: "Organic Alphonso Mangoes", quantity: "2 kg", price: 1600 },
      { name: "Raw Multi-floral Forest Honey", quantity: "1 bottle (500g)", price: 800 }
    ]
  },
  {
    id: "KM-82690",
    orderId: "#KM-82690",
    date: "Oct 22, 2023",
    timestamp: 1697932800000,
    farmName: "Himachal Orchards",
    farmLabel: "Kashmiri Apples (5kg), Walnut Oil",
    itemsString: "Kashmiri Apples (5kg), Walnut Oil",
    total: 1850,
    status: "Out for Delivery",
    items: [
      { name: "Kashmiri Lal Apples", quantity: "5 kg Wood Basket", price: 1250 },
      { name: "Cold-Pressed Walnut Oil", quantity: "250 ml glass", price: 600 }
    ]
  },
  {
    id: "KM-82555",
    orderId: "#KM-82555",
    date: "Oct 20, 2023",
    timestamp: 1697760000000,
    farmName: "Sattvic Dairy",
    farmLabel: "A2 Desi Ghee, Farm Fresh Paneer",
    itemsString: "A2 Desi Ghee, Farm Fresh Paneer",
    total: 3200,
    status: "Processing",
    items: [
      { name: "A2 Desi Cow Bilona Ghee", quantity: "1 Liter Jar", price: 2400 },
      { name: "Organic Farm Fresh Paneer", quantity: "1 kg", price: 800 }
    ]
  },
  {
    id: "KM-82410",
    orderId: "#KM-82410",
    date: "Oct 15, 2023",
    timestamp: 1697328000000,
    farmName: "Spice Route Farms",
    farmLabel: "Organic Turmeric, Cardamom Pods",
    itemsString: "Organic Turmeric, Cardamom Pods",
    total: 950,
    status: "Delivered",
    items: [
      { name: "Sun-dried Organic Turmeric Powder", quantity: "500g eco-pack", price: 450 },
      { name: "Premium Green Cardamom Pods", quantity: "250g jar", price: 500 }
    ]
  }
];

export default function OrderHistoryPage({
  userEmail,
  userName,
  userAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
  onAddToCart,
}: OrderHistoryPageProps) {
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_saved_orders");
      if (saved) {
        return JSON.parse(saved);
      } else {
        localStorage.setItem("krishi_saved_orders", JSON.stringify(DEFAULT_ORDERS));
        return DEFAULT_ORDERS;
      }
    } catch {
      return DEFAULT_ORDERS;
    }
  });

  const [activeFilter, setActiveFilter] = useState<"all" | "delivered" | "inprogress" | "processing">("all");
  const [sortBy, setSortBy] = useState<"recent" | "amount_desc" | "oldest">("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem("krishi_saved_orders", JSON.stringify(orders));
    } catch (e) {
      console.warn("Storage write error for orders:", e);
    }
  }, [orders]);

  // Filter & Search Logic
  const filteredOrders = orders.filter((order) => {
    // 1. Filter by Status Tab
    if (activeFilter === "delivered" && order.status !== "Delivered") return false;
    if (activeFilter === "inprogress" && order.status !== "Out for Delivery") return false;
    if (activeFilter === "processing" && order.status !== "Processing") return false;

    // 2. Filter by search text (ID, FarmName, Items description)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      const matchesId = order.id.toLowerCase().includes(query) || order.orderId.toLowerCase().includes(query);
      const matchesFarmName = order.farmName.toLowerCase().includes(query);
      const matchesItems = order.itemsString.toLowerCase().includes(query) || 
        order.items.some(item => item.name.toLowerCase().includes(query));
      return matchesId || matchesFarmName || matchesItems;
    }

    return true;
  });

  // Sorting logic
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (sortBy === "recent") {
      return b.timestamp - a.timestamp;
    }
    if (sortBy === "oldest") {
      return a.timestamp - b.timestamp;
    }
    if (sortBy === "amount_desc") {
      return b.total - a.total;
    }
    return b.timestamp - a.timestamp;
  });

  // Paginated items
  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = sortedOrders.slice(startIndex, startIndex + itemsPerPage);

  // Handle re-purchase
  const handleReorder = (order: OrderRecord) => {
    order.items.forEach((item) => {
      if (onAddToCart) {
        onAddToCart(item.name, item.price);
      }
    });
    setNotification(`Successfully added ${order.items.length} items from Order ${order.orderId} back to your shopping basket!`);
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="flex max-w-7xl mx-auto min-h-[calc(100vh-88px)] font-sans pb-16 md:pb-0">
      
      {/* Sidebar Navigation - Desktop */}
      <aside className="bg-cream-low/40 w-64 hidden md:flex flex-col border-r border-[#c1c8c2]/40 py-8 shrink-0 sticky top-20 self-start h-[calc(100vh-80px)] select-none">
        <div className="px-6 mb-8 text-center md:text-left">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-[#c1ecd4] mx-auto md:mx-0 shadow-sm">
            <img 
              alt="User profile photo avatar" 
              className="w-full h-full object-cover" 
              src={userAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuDB4joQOWKXogLJyQFSS7AZ_jvMtT6G8EXxCAZ37X1JrJUZLXxwHis0gdBIaVpxEYhspn0ixUdBQOsXI71D8ZnQG3MQhfl5TaSFsSOboocjPU93P--NiiAuIL-07GCODasucfj_T4_EirEmQFq1uvSczzFFvwkEbkX1LW7JnaK7gMww-xiIHy6QEY-Q7OZy7smYU5glwPeNnnwDJX9plMTcrD4Iv33bC1GLvlB3UZ6HF6CBF5FSXBr7f1Cw61_pQMRhntGcOzVfoQKS"}
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="font-serif text-lg font-bold text-primary">Welcome back</h2>
          <p className="text-xs text-on-surface-variant font-medium mt-0.5 font-sans">Manage your harvest orders</p>
        </div>

        <nav className="flex flex-col gap-1 px-4 text-left">
          <button 
            onClick={() => onNavigateTo("/")}
            className="text-on-surface-variant text-xs font-bold px-4 py-3 hover:bg-cream-high/50 rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left font-sans"
          >
            <Home className="h-4.5 w-4.5 text-primary shrink-0" /> Market Dashboard
          </button>
          
          <button 
            onClick={() => onNavigateTo("/user/profile")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left font-sans"
          >
            <User className="h-4.5 w-4.5 shrink-0 text-primary" /> Personal Info
          </button>

          <button 
            onClick={() => onNavigateTo("/user/saved-address")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left font-sans"
          >
            <MapPin className="h-4.5 w-4.5 shrink-0 text-primary" /> Saved Addresses
          </button>

          <button 
            onClick={() => onNavigateTo("/user/payment-methods")}
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left font-sans"
          >
            <CreditCard className="h-4.5 w-4.5 shrink-0 text-primary" /> Payment Methods
          </button>

          <button 
            onClick={() => onNavigateTo("/user/order-history")}
            className="bg-primary text-cream-lowest shadow-xs px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left font-sans"
          >
            <History className="h-4.5 w-4.5 shrink-0 text-cream-lowest" /> Order History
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
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in text-left">
          
          {/* Header section with breadcrumbs */}
          <div>
            <nav className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2.5">
              <button 
                onClick={() => onNavigateTo("/user/profile")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Account Settings
              </button>
              <ChevronRight className="h-3 w-3 text-outline" />
              <span className="text-primary font-black">Order History</span>
            </nav>
            <h1 className="font-serif text-2xl md:text-4xl font-extrabold text-primary">Order History</h1>
            <p className="text-xs md:text-sm text-on-surface-variant font-medium mt-1.5 max-w-2xl leading-relaxed">
              Track, inspect, and manage your recent farm-fresh harvests and Direct-to-Consumer logistics.
            </p>
          </div>

          {/* Quick Search & Sort Filter Actions */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between select-none">
              
              {/* Left filter statuses */}
              <div className="flex gap-2 items-center overflow-x-auto pb-1 md:pb-0 scrollbar-none shrink-0">
                {(["all", "delivered", "inprogress", "processing"] as const).map((filter) => {
                  const label = filter === "all" ? "All Orders" : filter === "delivered" ? "Delivered" : filter === "inprogress" ? "In Progress" : "Processing";
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      onClick={() => {
                        setActiveFilter(filter);
                        setCurrentPage(1);
                      }}
                      className={`text-xs font-bold px-4 py-2 rounded-full transition-all whitespace-nowrap cursor-pointer ${
                        isActive 
                          ? "bg-primary text-cream-lowest shadow-xs" 
                          : "bg-white text-on-surface-variant border border-outline-variant/35 hover:bg-cream-high/40"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Right sorting action selections and search input */}
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                {/* Search Box */}
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-on-surface-variant pointer-events-none">
                    <Search className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search by ID, farm..."
                    className="h-9 w-full sm:w-48 pl-10 pr-4 text-xs font-medium bg-white text-primary border border-outline-variant/35 rounded-full placeholder-outline focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3.5 text-outline hover:text-primary transition-colors cursor-pointer text-[10px]"
                    >
                      CLEAR
                    </button>
                  )}
                </div>

                {/* Sort dropdown */}
                <div className="flex items-center gap-2 shrink-0 bg-white border border-outline-variant/35 rounded-full px-3.5 py-1.5 justify-between">
                  <span className="text-[11px] text-outline font-black uppercase tracking-wider">Sort:</span>
                  <select
                    className="bg-transparent border-none text-xs font-bold text-primary p-0 pr-6 focus:ring-0 cursor-pointer outline-none select-none"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                  >
                    <option value="recent">Recent first</option>
                    <option value="amount_desc">Amount: High to Low</option>
                    <option value="oldest">Oldest first</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

          {/* Orders Listings Container */}
          <div className="bg-white border border-[#c1c8c2]/35 rounded-2xl overflow-hidden shadow-2xs select-none">
            
            {/* Desktop Table headers (Visible of md+) */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-cream-low/20 border-b border-[#c1c8c2]/30 font-serif font-bold text-xs text-[#012d1d]">
              <div className="col-span-2">Order ID</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-3">Farm / Producer</div>
              <div className="col-span-2">Total Amount</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-1 text-right">Action</div>
            </div>

            {/* Core Iterative Rows */}
            {paginatedOrders.length > 0 ? (
              paginatedOrders.map((order) => {
                const isDelivered = order.status === "Delivered";
                const isProcessing = order.status === "Processing";
                const isOutForDelivery = order.status === "Out for Delivery";

                return (
                  <div 
                    key={order.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-4 p-5 md:px-6 md:py-5 border-b last:border-b-0 border-[#c1c8c2]/20 items-center hover:bg-cream-low/10 transition-all duration-200"
                  >
                    {/* Order ID column */}
                    <div className="col-span-2 flex md:block justify-between items-center bg-cream-low/15 md:bg-transparent px-3 py-1.5 md:p-0 rounded-lg">
                      <span className="md:hidden text-[9px] font-black uppercase tracking-wider text-outline">Order ID</span>
                      <span className="font-serif font-extrabold text-primary text-xs md:text-sm">
                        {order.orderId}
                      </span>
                    </div>

                    {/* Date column */}
                    <div className="col-span-2 flex md:block justify-between items-center">
                      <span className="md:hidden text-[9px] font-black uppercase tracking-wider text-outline">Date</span>
                      <span className="text-xs text-on-surface-variant font-medium">
                        {order.date}
                      </span>
                    </div>

                    {/* Farm/Producer details column */}
                    <div className="col-span-3 flex md:block justify-between items-center">
                      <span className="md:hidden text-[9px] font-black uppercase tracking-wider text-outline">Farm / Producer</span>
                      <div className="text-left md:max-w-[200px]">
                        <p className="text-xs font-bold text-primary truncate leading-tight select-all">
                          {order.farmName}
                        </p>
                        <p className="text-[10px] text-on-surface-variant truncate font-medium mt-0.5 max-w-[200px] select-all">
                          {order.farmLabel}
                        </p>
                      </div>
                    </div>

                    {/* Total Amount column */}
                    <div className="col-span-2 flex md:block justify-between items-center">
                      <span className="md:hidden text-[9px] font-black uppercase tracking-wider text-outline">Total</span>
                      <span className="font-serif font-extrabold text-primary text-sm">
                        ₹{order.total.toLocaleString()}
                      </span>
                    </div>

                    {/* Status badge column */}
                    <div className="col-span-2 flex md:block justify-between items-center">
                      <span className="md:hidden text-[9px] font-black uppercase tracking-wider text-outline">Status</span>
                      <div>
                        {isDelivered ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full bg-[#c1ecd4]/60 text-[#274e3d]">
                            <CheckCircle className="h-3 w-3 text-[#274e3d]" /> Delivered
                          </span>
                        ) : isOutForDelivery ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full bg-[#fed3c7]/65 text-[#795950]">
                            <Truck className="h-3 w-3 text-[#795950] animate-pulse" /> Out for Delivery
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full bg-[#ffdcc2]/70 text-[#6d3a00]">
                            <RefreshCw className="h-2.5 w-2.5 text-[#6d3a00] animate-spin" /> Processing
                          </span>
                        )}
                      </div>
                    </div>

                    {/* View Details clickable action */}
                    <div className="col-span-1 flex justify-end pt-2 md:pt-0">
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="text-primary hover:text-[#795950] font-serif text-[11px] font-black uppercase tracking-wider flex items-center gap-1 group cursor-pointer"
                      >
                        Details
                        <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-cream-low/20 flex items-center justify-center mx-auto text-primary">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-extrabold text-primary">No filtered orders found</h3>
                  <p className="text-xs text-on-surface-variant max-w-xs mx-auto mt-1 font-medium">
                    Try altering your filter badges or double check spelling coordinates in search parameters.
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Simple Pagination Footer layout */}
          {sortedOrders.length > 0 && (
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 select-none">
              <p className="text-[11px] text-on-surface-variant font-bold uppercase tracking-wider">
                Showing {startIndex + 1} - {Math.min(startIndex + itemsPerPage, sortedOrders.length)} of {sortedOrders.length} orders
              </p>

              <div className="flex items-center gap-1">
                {/* Back page */}
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#c1c8c2]/35 bg-white text-primary disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Page Number blocks */}
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pgNum = idx + 1;
                  const isCurrent = currentPage === pgNum;
                  return (
                    <button
                      key={pgNum}
                      onClick={() => setCurrentPage(pgNum)}
                      className={`w-10 h-10 font-bold rounded-xl transition-colors cursor-pointer ${
                        isCurrent 
                          ? "bg-primary text-cream-lowest shadow-xs" 
                          : "border border-[#c1c8c2]/35 bg-white text-[#012d1d] hover:bg-cream-low/20"
                      }`}
                    >
                      {pgNum}
                    </button>
                  );
                })}

                {/* Next page */}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#c1c8c2]/35 bg-white text-primary disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Trust SSL signals */}
          <section className="bg-cream-low/15 border border-[#c1c8c2]/40 rounded-2xl p-5 flex items-center gap-3.5 select-none text-left">
            <div className="w-10 h-10 bg-[#c1ecd4] rounded-full flex items-center justify-center text-primary shrink-0">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-serif text-xs font-bold text-primary">Need logistics or crop return queries addressed?</p>
              <p className="text-[11px] text-on-surface-variant font-medium mt-0.5 leading-relaxed">
                Connect with our round-the-clock rural help hub regarding delayed courier trucks, packaging issues, or credit repayments. We have you covered.
              </p>
            </div>
          </section>

        </div>
      </main>

      {/* Detailed Overlay Drawer Modal Dialog */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-[#012d1d]/45 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-cream-lowest max-w-md w-full rounded-2xl border border-outline-variant/65 p-6 md:p-8 shadow-2xl space-y-6 select-none relative animate-scale-up text-left">
            
            {/* Close trigger button */}
            <button 
              onClick={() => setSelectedOrder(null)}
              className="absolute top-4 right-4 p-1 hover:bg-cream-low/40 rounded-lg text-outline hover:text-primary transition-colors cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-1">
              <span className="text-[10px] bg-primary/10 text-primary uppercase font-bold tracking-widest px-2 py-0.5 rounded-full inline-block">
                Order details
              </span>
              <h3 className="font-serif text-lg md:text-xl font-extrabold text-primary leading-tight">
                Receipt {selectedOrder.orderId}
              </h3>
              <p className="text-[11px] text-on-surface-variant font-medium flex items-center gap-1 mt-0.5">
                <Calendar className="h-3 w-3" /> Purchased: {selectedOrder.date}
              </p>
            </div>

            {/* Visual Delivery Status timeline progress tracker */}
            <div className="py-2.5 px-3 bg-cream-low/15 border border-outline-variant/20 rounded-xl space-y-3 text-left">
              <p className="text-[10px] font-black uppercase text-outline tracking-wider">Logistics Pipeline Steps</p>
              
              <div className="relative">
                {/* Horizontal progress bar line filler */}
                <div className="absolute top-2 left-2 right-2 h-0.5 bg-outline-variant/40" />
                <div 
                  className="absolute top-2 left-2 h-0.5 bg-primary transition-all"
                  style={{
                    width: selectedOrder.status === "Delivered" ? "100%" : selectedOrder.status === "Out for Delivery" ? "50%" : "15%"
                  }}
                />

                <div className="relative flex justify-between items-center text-center">
                  {/* Step 1: Processing */}
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center z-10 text-[9px] ${
                      selectedOrder.status !== "Processing" ? "bg-primary text-white" : "bg-primary ring-4 ring-primary/20 text-white"
                    }`}>
                      <Check className="h-2.5 w-2.5" />
                    </div>
                    <span className="text-[9px] font-bold mt-1 text-primary">Processed</span>
                  </div>

                  {/* Step 2: Transit */}
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center z-10 text-[9px] ${
                      selectedOrder.status === "Delivered" || selectedOrder.status === "Out for Delivery"
                        ? "bg-primary text-white"
                        : "bg-cream-high border border-outline-variant text-[#000]"
                    }`}>
                      {(selectedOrder.status === "Delivered" || selectedOrder.status === "Out for Delivery") && <Check className="h-2.5 w-2.5" />}
                    </div>
                    <span className={`text-[9px] font-bold mt-1 ${
                      selectedOrder.status === "Delivered" || selectedOrder.status === "Out for Delivery" ? "text-primary" : "text-outline"
                    }`}>Transit</span>
                  </div>

                  {/* Step 3: Arrived */}
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center z-10 text-[9px] ${
                      selectedOrder.status === "Delivered"
                        ? "bg-primary text-white"
                        : "bg-cream-high border border-outline-variant text-[#000]"
                    }`}>
                      {selectedOrder.status === "Delivered" && <Check className="h-2.5 w-2.5" />}
                    </div>
                    <span className={`text-[9px] font-bold mt-1 ${
                      selectedOrder.status === "Delivered" ? "text-primary" : "text-outline"
                    }`}>Delivered</span>
                  </div>
                </div>
              </div>
            </div>

            {/* List of ordered items inside modal */}
            <div className="space-y-2.5 text-left">
              <p className="text-[10px] font-black uppercase text-outline tracking-wider">Purchased Crops & Goods</p>
              <div className="divide-y divide-[#c1c8c2]/20 max-h-40 overflow-y-auto pr-1">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="py-2 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-serif font-extrabold text-primary leading-tight">{item.name}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{item.quantity}</p>
                    </div>
                    <span className="font-serif font-bold text-primary">₹{item.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cost breakdown summary */}
            <div className="pt-3 border-t border-[#c1c8c2]/30 space-y-1.5 text-left text-xs bg-cream-low/10 p-3.5 rounded-xl">
              <div className="flex justify-between font-medium text-on-surface-variant">
                <span>Subtotal</span>
                <span>₹{selectedOrder.total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-medium text-on-surface-variant">
                <span>Co-op Ground Transport Delivery</span>
                <span>FREE</span>
              </div>
              <div className="flex justify-between font-bold text-primary text-sm pt-1 border-t border-dashed border-[#c1c8c2]/30">
                <span>Total Amount Paid</span>
                <span>₹{selectedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            {/* Modal action triggers */}
            <div className="grid grid-cols-2 gap-3 pt-3">
              <button
                type="button"
                onClick={() => {
                  setNotification(`Receipt PDF coordinate copy queued for download inside account alerts. Securing receipt #${selectedOrder.id}...`);
                  setTimeout(() => setNotification(null), 3000);
                  setSelectedOrder(null);
                }}
                className="py-2.5 border border-[#c1c8c2]/45 text-secondary hover:text-primary rounded-xl font-serif text-[10px] font-black uppercase tracking-wider transition-all text-center cursor-pointer hover:bg-cream-low/20"
              >
                Invoicing Copy
              </button>
              <button
                type="button"
                onClick={() => {
                  handleReorder(selectedOrder);
                  setSelectedOrder(null);
                }}
                className="py-2.5 bg-primary text-cream-lowest hover:bg-primary-container rounded-xl font-serif text-[10px] font-black uppercase tracking-wider transition-all text-center cursor-pointer shadow-xs active:scale-95 flex items-center justify-center gap-1"
              >
                Buy This Again
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Bottom Navigation Menu - Mobile Only view matching the navigation shell precisely */}
      <nav className="fixed bottom-0 left-0 w-full z-45 bg-[#fbf9f4] shadow-xl border-t border-[#c1c8c2]/35 flex justify-around items-center px-4 pb-4 pt-2 md:hidden rounded-t-xl select-none">
        <button 
          onClick={() => onNavigateTo("/")}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary transition-all cursor-pointer"
        >
          <Home className="h-5 w-5" />
          <span className="text-[10px] font-bold mt-1 font-sans">Home</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/products/all")}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary transition-all cursor-pointer"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-[10px] font-bold mt-1 font-sans">Market</span>
        </button>
        <button 
          onClick={() => {
            setNotification("Order receipt Tracker and history is displayed on direct user dashboard.");
            setTimeout(() => setNotification(null), 3000);
          }}
          className="flex flex-col items-center justify-center bg-[#c1ecd4] text-primary rounded-full px-5 py-1.5 cursor-pointer shadow-xs"
        >
          <History className="h-5 w-5 text-primary" />
          <span className="text-[10px] font-extrabold mt-0.5 font-sans">Orders</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/user/profile")}
          className="flex flex-col items-center justify-center text-outline px-4 py-1 hover:text-primary transition-all cursor-pointer"
        >
          <User className="h-5 w-5 text-outline" />
          <span className="text-[10px] font-bold mt-1 font-sans">Profile</span>
        </button>
      </nav>

    </div>
  );
}
