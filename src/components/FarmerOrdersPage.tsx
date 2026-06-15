import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, Edit2, Check, X, Sprout, ShoppingBag, Plus, 
  LayoutDashboard, Settings, BarChart3, HelpCircle, LogOut, 
  Clock, CheckCircle, Truck, Package, Search, ChevronRight, AlertTriangle, Trash2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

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
  status: "Delivered" | "Out for Delivery" | "Processing" | string;
  items: OrderItem[];
  customerName?: string;
  customerEmail?: string;
  deliveryAddress?: string;
  farmerNotes?: string;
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
    customerName: "Amit Sharma",
    customerEmail: "amit.sharma@example.com",
    deliveryAddress: "Pocket C4, Vasant Kunj, New Delhi, 110070",
    farmerNotes: "Grown NPOP compliant - delivered in wooden basket crate.",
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
    customerName: "Priya Patel",
    customerEmail: "priya.patel@example.com",
    deliveryAddress: "Flat 405, Orchid Heights, Sector 56, Gurgaon, 122011",
    farmerNotes: "Handle delicate wooden apples container with extra care.",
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
    customerName: "Rajeev Verma",
    customerEmail: "rajeev.verma@example.com",
    deliveryAddress: "C-12, Sector 15, Noida, Uttar Pradesh, 201301",
    farmerNotes: "Refrigerated transit required.",
    items: [
      { name: "A2 Desi Cow Bilona Ghee", quantity: "1 Liter Jar", price: 2400 },
      { name: "Organic Farm Fresh Paneer", quantity: "1 kg", price: 800 }
    ]
  }
];

interface FarmerOrdersPageProps {
  userEmail: string;
  userName?: string;
  userAvatar?: string;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

export default function FarmerOrdersPage({
  userEmail,
  userName,
  userAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
}: FarmerOrdersPageProps) {
  const fullName = userName || "Rajesh Kumar";
  const avatarUrlState = userAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBeMnMxZZqwVTJVVu-lheqaAd7iLRcdslpA-nuuz2OM8NVoQyw5HCVuhm_APbJZenVs_zgYwznZ4Dy9xoJEPEGo2Xz6nlG20n9O0T1HmvirsxWgro1Ghx9ixJ4j70K03nMOkElSAejBYd37d9CssoY_Ce69I1_hvwAikVu_LlvJcFKQVVaqzWwB9ORaBN_13qn8_ibt_nyXOHyK1jx3uChrMdDnSS8j1cTlhUpDmlpNFVBn5ZH-eNzOTFhm4laQCMb5VBAiHky-oS8Z";

  // State
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_saved_orders");
      if (saved) {
        return JSON.parse(saved);
      }
      localStorage.setItem("krishi_saved_orders", JSON.stringify(DEFAULT_ORDERS));
      return DEFAULT_ORDERS;
    } catch {
      return DEFAULT_ORDERS;
    }
  });

  const [activeFilter, setActiveFilter] = useState<"all" | "Delivered" | "Out for Delivery" | "Processing">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Edit fields state
  const [editStatus, setEditStatus] = useState("Processing");
  const [editDate, setEditDate] = useState("");
  const [editFarmName, setEditFarmName] = useState("");
  const [editCustomerName, setEditCustomerName] = useState("");
  const [editCustomerEmail, setEditCustomerEmail] = useState("");
  const [editDeliveryAddress, setEditDeliveryAddress] = useState("");
  const [editFarmerNotes, setEditFarmerNotes] = useState("");
  const [editItems, setEditItems] = useState<OrderItem[]>([]);

  // Synchronize with local storage on state updates
  useEffect(() => {
    try {
      localStorage.setItem("krishi_saved_orders", JSON.stringify(orders));
    } catch (e) {
      console.warn("Storage write error for orders:", e);
    }
  }, [orders]);

  // Click on order to view detail
  const handleOrderClick = (order: OrderRecord) => {
    setSelectedOrder(order);
    setIsEditing(false);
  };

  // Convert details view to edits mode
  const handleStartEdit = (order: OrderRecord) => {
    setEditStatus(order.status);
    setEditDate(order.date);
    setEditFarmName(order.farmName);
    setEditCustomerName(order.customerName || "Customer");
    setEditCustomerEmail(order.customerEmail || "customer@example.com");
    setEditDeliveryAddress(order.deliveryAddress || "");
    setEditFarmerNotes(order.farmerNotes || "");
    setEditItems([...order.items]);
    setIsEditing(true);
  };

  // Live item edits helper inside form
  const handleUpdateItemField = (index: number, key: keyof OrderItem, val: string | number) => {
    const next = [...editItems];
    next[index] = {
      ...next[index],
      [key]: val
    };
    setEditItems(next);
  };

  // Add empty item to edit items
  const handleAddEditItem = () => {
    setEditItems([...editItems, { name: "", quantity: "1 kg", price: 0 }]);
  };

  // Remove item from edit list
  const handleRemoveEditItem = (index: number) => {
    if (editItems.length <= 1) {
      setNotification("An order must contain at least one item.");
      setTimeout(() => setNotification(null), 3500);
      return;
    }
    setEditItems(editItems.filter((_, i) => i !== index));
  };

  // Form submit handler to save the state
  const handleSaveOrderChanges = (e: React.FormEvent) => {
    if (!selectedOrder) return;
    e.preventDefault();

    // Verify fields
    if (!editFarmName.trim()) {
      setNotification("Farm source is required.");
      setTimeout(() => setNotification(null), 2500);
      return;
    }

    // Verify items
    const invalidItem = editItems.some(item => !item.name.trim() || item.price < 0);
    if (invalidItem) {
      setNotification("All items must have valid names and positive prices.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Recalculate dynamic items strings and totals
    const computedTotal = editItems.reduce((acc, current) => acc + current.price, 0);
    const computedLabels = editItems.map(item => `${item.name} (${item.quantity})`).join(", ");
    const computedItemsString = editItems.map(item => item.name).join(", ");

    const updatedOrder: OrderRecord = {
      ...selectedOrder,
      status: editStatus,
      date: editDate.trim() || selectedOrder.date,
      farmName: editFarmName.trim(),
      customerName: editCustomerName.trim(),
      customerEmail: editCustomerEmail.trim(),
      deliveryAddress: editDeliveryAddress.trim(),
      farmerNotes: editFarmerNotes.trim(),
      items: editItems,
      farmLabel: computedLabels,
      itemsString: computedItemsString,
      total: computedTotal
    };

    setOrders(prev => prev.map(o => o.id === selectedOrder.id ? updatedOrder : o));
    setSelectedOrder(updatedOrder);
    setIsEditing(false);
    setNotification(`Order ${updatedOrder.orderId} updated successfully.`);
    setTimeout(() => setNotification(null), 3000);
  };

  // Delete cooperative order
  const handleDeleteOrder = (orderId: string) => {
    const isConfirmed = window.confirm(`Are you sure you want to cancel and delete Order ${orderId}? This cannot be undone.`);
    if (isConfirmed) {
      setOrders(prev => prev.filter(o => o.id !== orderId));
      setSelectedOrder(null);
      setIsEditing(false);
      setNotification(`Order ${orderId} has been successfully canceled.`);
      setTimeout(() => setNotification(null), 3000);
    }
  };

  // Filter & Search computation
  const filteredOrders = orders.filter(order => {
    // 1. Status Filter
    if (activeFilter !== "all" && order.status !== activeFilter) {
      return false;
    }
    // 2. Search query matches Order ID, customer, farm, or items
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesId = order.orderId.toLowerCase().includes(q) || order.id.toLowerCase().includes(q);
      const matchesFarm = order.farmName.toLowerCase().includes(q);
      const matchesCustomer = (order.customerName || "").toLowerCase().includes(q);
      const matchesItems = order.items.some(item => item.name.toLowerCase().includes(q));
      return matchesId || matchesFarm || matchesCustomer || matchesItems;
    }
    return true;
  });

  // Calculate stats for widgets
  const totalOrdersCount = orders.length;
  const processingCount = orders.filter(o => o.status === "Processing").length;
  const deliveryCount = orders.filter(o => o.status === "Out for Delivery").length;
  const completedCount = orders.filter(o => o.status === "Delivered").length;

  return (
    <div className="min-h-screen bg-[#fbf9f4] font-sans text-[#1b1c19] pb-24">
      {/* Top Breadcrumb Context Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 pb-2 text-left">
        <button
          onClick={() => {
            if (selectedOrder) {
              setSelectedOrder(null);
              setIsEditing(false);
            } else {
              onNavigateTo("/user/farmer/profile-settings");
            }
          }}
          className="flex items-center gap-2 text-[#012d1d] hover:text-[#1b4332] text-xs font-black uppercase tracking-wider cursor-pointer transition-all hover:-translate-x-1"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" /> 
          {selectedOrder ? "Back to Orders Terminal" : "Back to Settings"}
        </button>
      </div>

      <div className="flex max-w-7xl mx-auto px-4 md:px-12 gap-8">
        
        {/* Desktop Side Navigation Rail (Identical Styling to other Farmer Panels) */}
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
                className="flex items-center gap-3 bg-[#1b4332] text-white px-3.5 py-3 rounded-xl text-xs font-bold tracking-wide text-left cursor-default shadow-xs w-full"
              >
                <ShoppingBag className="h-4 w-4 text-white" /> Orders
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

        {/* Main Panel Content */}
        <main className="flex-grow py-6 text-left">
          
          <AnimatePresence mode="wait">
            {!selectedOrder ? (
              // ================= ORDERS LIST MANAGEMENT =================
              <motion.div
                key="orders-list-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Headers */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-[#012d1d] tracking-tight mb-2">
                      Co-op Orders Terminal
                    </h2>
                    <p className="text-sm text-[#717973] font-medium max-w-2xl">
                      Deliver food direct. View and update processing order statuses, logs, details, and dispatch values.
                    </p>
                  </div>
                </div>

                {/* Cooperative Statistics Panel */}
                <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl shadow-2xs flex flex-col justify-between">
                    <span className="text-[10px] text-[#717973] font-black uppercase tracking-wider">Total Orders</span>
                    <span className="font-serif text-2xl md:text-3.5xl font-extrabold text-[#012d1d] mt-1">
                      {totalOrdersCount}
                    </span>
                  </div>
                  <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl shadow-2xs flex flex-col justify-between">
                    <span className="text-[10px] text-amber-700 font-black uppercase tracking-wider flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Processing
                    </span>
                    <span className="font-serif text-2xl md:text-3.5xl font-extrabold text-amber-800 mt-1">
                      {processingCount}
                    </span>
                  </div>
                  <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl shadow-2xs flex flex-col justify-between">
                    <span className="text-[10px] text-blue-700 font-black uppercase tracking-wider flex items-center gap-1">
                      <Truck className="h-3 w-3" /> Transit
                    </span>
                    <span className="font-serif text-2xl md:text-3.5xl font-extrabold text-blue-800 mt-1">
                      {deliveryCount}
                    </span>
                  </div>
                  <div className="bg-white border border-[#c1c8c2] p-4 rounded-2xl shadow-2xs flex flex-col justify-between">
                    <span className="text-[10px] text-emerald-700 font-black uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" /> Delivered
                    </span>
                    <span className="font-serif text-2xl md:text-3.5xl font-extrabold text-emerald-800 mt-1">
                      {completedCount}
                    </span>
                  </div>
                </section>

                {/* Filters Row */}
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white border border-[#c1c8c2] p-4 rounded-2xl shadow-3xs">
                  {/* Search box */}
                  <div className="relative w-full md:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#717973]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search Order ID, Client, Crop..."
                      className="w-full bg-[#fbf9f4] border border-[#c1c8c2] rounded-xl pl-10 pr-4 py-2 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-[#012d1d]"
                    />
                  </div>

                  {/* Filter tab selectors */}
                  <div className="flex items-center gap-1 overflow-x-auto self-start md:self-auto w-full md:w-auto pb-1 md:pb-0">
                    {(["all", "Processing", "Out for Delivery", "Delivered"] as const).map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-3 py-1.5 rounded-lg text-2xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer shrink-0 ${
                          activeFilter === filter 
                            ? "bg-[#012d1d] text-white" 
                            : "bg-[#fbf9f4] hover:bg-[#eae8e3] text-[#717973] border border-[#c1c8c2]/55"
                        }`}
                      >
                        {filter === "all" ? "All Logs" : filter}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Render List */}
                {filteredOrders.length === 0 ? (
                  <div className="bg-white border border-[#c1c8c2] rounded-3xl p-16 text-center space-y-4">
                    <div className="h-16 w-16 bg-cream-low rounded-full flex items-center justify-center mx-auto text-[#012d1d]">
                      <ShoppingBag className="h-8 w-8 text-[#012d1d]" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-bold text-[#012d1d]">No cooperative logs found</h3>
                      <p className="text-xs text-[#717973]">No orders matched that query or filter state.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredOrders.map((order) => {
                      const isDelivered = order.status === "Delivered";
                      const isTransit = order.status === "Out for Delivery";
                      const isProcessing = order.status === "Processing";

                      return (
                        <div
                          key={order.id}
                          onClick={() => handleOrderClick(order)}
                          className="bg-white border border-[#c1c8c2] rounded-2xl p-5 hover:border-[#1b4332] transition-colors cursor-pointer text-left relative flex flex-col md:flex-row md:items-center justify-between gap-4 group shadow-3xs"
                        >
                          <div className="space-y-2 max-w-xl">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="text-xs font-black text-[#012d1d] bg-[#f0eee9] px-2.5 py-1 rounded-md">
                                {order.orderId}
                              </span>
                              <span className="text-xs text-[#717973] font-semibold">{order.date}</span>
                              
                              {/* Pill indicators */}
                              {isDelivered && (
                                <span className="bg-emerald-50 text-[#1b4332] text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg border border-emerald-200">
                                  Delivered
                                </span>
                              )}
                              {isTransit && (
                                <span className="bg-blue-50 text-blue-800 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg border border-blue-200">
                                  In Transit
                                </span>
                              )}
                              {isProcessing && (
                                <span className="bg-amber-50 text-amber-800 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg border border-amber-200">
                                  Processing
                                </span>
                              )}
                              {!isDelivered && !isTransit && !isProcessing && (
                                <span className="bg-gray-100 text-gray-700 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg">
                                  {order.status}
                                </span>
                              )}
                            </div>

                            <div className="space-y-1">
                              <h4 className="text-2xs uppercase tracking-widest text-[#717973] font-bold">
                                Source: {order.farmName}
                              </h4>
                              <p className="text-xs font-bold text-[#1b1c19] line-clamp-1 group-hover:text-[#012d1d] transition-colors">
                                {order.farmLabel || order.itemsString}
                              </p>
                              {order.customerName && (
                                <p className="text-[10px] text-[#717973] font-medium">
                                  Client: {order.customerName}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between md:justify-end gap-6 pt-4 md:pt-0 border-t md:border-none border-[#c1c8c2]/50">
                            <div className="text-left md:text-right">
                              <span className="text-[10px] text-[#717973] font-medium block">Total Value</span>
                              <span className="font-serif text-lg font-black text-[#012d1d]">
                                ₹{order.total}
                              </span>
                            </div>
                            <ChevronRight className="h-5 w-5 text-[#717973] group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            ) : (
              // ================= ORDER DETAILS OR INTEGRATED EDIT CARD =================
              <motion.div
                key="order-detail-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 text-left"
              >
                {/* Visual Left Frame: Order Summary and Customer metadata */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white border border-[#c1c8c2] p-6 rounded-[24px] shadow-sm space-y-5">
                    <div className="border-b border-[#c1c8c2]/50 pb-4">
                      <span className="text-[10px] text-[#717973] uppercase tracking-widest font-black">Co-op Receipt</span>
                      <h2 className="font-serif text-2xl font-black text-[#012d1d] mt-1">
                        Order {selectedOrder.orderId}
                      </h2>
                      <p className="text-xs text-[#717973] font-medium mt-1">Logged on {selectedOrder.date}</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] text-[#717973] uppercase tracking-widest font-black block">Client Profile</span>
                        <h4 className="text-sm font-bold text-[#1b1c19] mt-0.5">
                          {selectedOrder.customerName || "Verified Co-op Client"}
                        </h4>
                        <p className="text-xs text-[#717973] font-semibold">{selectedOrder.customerEmail || "No digital email associated"}</p>
                      </div>

                      <div>
                        <span className="text-[10px] text-[#717973] uppercase tracking-widest font-black block">Delivery Address</span>
                        <p className="text-xs text-[#414844] font-medium mt-0.5 leading-relaxed bg-[#fbf9f4] p-3 rounded-xl border border-[#c1c8c2]/50">
                          {selectedOrder.deliveryAddress || "Regional pickup locker - standard dispatch"}
                        </p>
                      </div>

                      {selectedOrder.farmerNotes && (
                        <div>
                          <span className="text-[10px] text-[#717973] uppercase tracking-widest font-black block">Internal Co-op Dispatch Notes</span>
                          <p className="text-[11px] text-[#1b4332] font-semibold mt-0.5 italic">
                            "{selectedOrder.farmerNotes}"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Action Delete / Cancel button */}
                  <div className="bg-red-50/40 border border-red-200 p-5 rounded-2xl flex items-center justify-between shadow-3xs">
                    <div className="flex gap-3 items-center">
                      <span className="p-2 bg-red-100 text-red-700 rounded-xl">
                        <AlertTriangle className="h-5 w-5" />
                      </span>
                      <div>
                        <h4 className="text-xs font-extrabold uppercase text-red-900">Cancel Listing</h4>
                        <p className="text-[10px] text-red-700 font-medium">Remove from public tracking</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteOrder(selectedOrder.id)}
                      className="p-2.5 bg-[#b91c1c] hover:bg-[#991b1b] text-white rounded-xl text-2xs font-extrabold uppercase tracking-wider cursor-pointer shadow-sm active:scale-95 transition-all text-center flex items-center gap-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Cancel Order
                    </button>
                  </div>
                </div>

                {/* Interactive Right Frame: Detail Inspection VS Edit Form */}
                <div className="lg:col-span-7">
                  {!isEditing ? (
                    // 1. INSPECT THE PRODUCTS & COST BREAKDOWN
                    <div className="bg-white border border-[#c1c8c2] p-6 rounded-[24px] shadow-sm space-y-6">
                      
                      <div className="flex items-center justify-between border-b border-[#c1c8c2]/50 pb-4">
                        <div className="flex items-center gap-2.5">
                          <span className="p-2 bg-[#eae8e3] text-[#012d1d] rounded-xl">
                            <Package className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="text-sm font-black text-[#012d1d]">Order Crop Lines</h3>
                            <p className="text-[10px] text-[#717973] uppercase tracking-widest font-bold">
                              Supplied by {selectedOrder.farmName}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleStartEdit(selectedOrder)}
                          className="px-4 py-2 bg-emerald-800 hover:bg-[#1b4332] text-white rounded-xl cursor-pointer shadow-xs font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95"
                        >
                          <Edit2 className="h-3.5 w-3.5" /> Edit Order
                        </button>
                      </div>

                      {/* Items rows */}
                      <div className="space-y-3.5">
                        {selectedOrder.items.map((item, index) => (
                          <div 
                            key={index}
                            className="flex items-center justify-between bg-[#fbf9f4] p-3.5 rounded-xl border border-[#c1c8c2]/35"
                          >
                            <div>
                              <h5 className="text-xs font-extrabold text-[#1b1c19]">{item.name}</h5>
                              <p className="text-[10px] text-[#717973] font-medium">Quantity: {item.quantity}</p>
                            </div>
                            <span className="text-xs font-extrabold text-[#1b1c19]">₹{item.price}</span>
                          </div>
                        ))}
                      </div>

                      {/* Total Cost Display with beautiful typography */}
                      <div className="bg-[#eae8e3]/40 border border-[#c1c8c2]/60 p-4 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-2xs uppercase tracking-widest text-[#717973] font-black">Status Indicator</span>
                          <span className="block text-xs font-bold text-[#012d1d] mt-0.5">{selectedOrder.status}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-2xs uppercase tracking-widest text-[#717973] font-black block">Grand Total</span>
                          <span className="font-serif text-2xl font-black text-[#012d1d] block">₹{selectedOrder.total}</span>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => setSelectedOrder(null)}
                          className="px-5 py-2.5 bg-[#eae8e3] hover:bg-[#e2e0da] text-[#012d1d] text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer"
                        >
                          Completed Viewing
                        </button>
                      </div>

                    </div>
                  ) : (
                    // 2. LIVE INTEGRATED EDIT FORM
                    <form 
                      onSubmit={handleSaveOrderChanges}
                      className="bg-[#faf8f5] border border-[#c1c8c2] p-6 rounded-[24px] shadow-sm space-y-6"
                    >
                      <div className="flex items-center justify-between border-b border-[#c1c8c2]/60 pb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-emerald-800 text-white rounded-xl">
                            <Edit2 className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-serif text-base font-extrabold text-[#012d1d]">Modify Order Entry</h3>
                            <p className="text-[10px] text-[#717973] font-extrabold uppercase tracking-wider">Configure dispatch parameters</p>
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
                        {/* Order Status & Date */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1 text-left">
                            <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                              Order Status
                            </label>
                            <select
                              value={editStatus}
                              onChange={(e) => setEditStatus(e.target.value)}
                              className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1b1c19] focus:outline-[#012d1d] cursor-pointer shadow-2xs"
                            >
                              <option value="Processing">Processing</option>
                              <option value="Out for Delivery">Out for Delivery</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </div>
                          <div className="flex flex-col gap-1 text-left">
                            <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                              Logging Date
                            </label>
                            <input
                              type="text"
                              value={editDate}
                              onChange={(e) => setEditDate(e.target.value)}
                              className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                              placeholder="e.g. Oct 24, 2023"
                            />
                          </div>
                        </div>

                        {/* Farm name / Producer source info */}
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                            Cooperative Farm Source
                          </label>
                          <input
                            type="text"
                            value={editFarmName}
                            onChange={(e) => setEditFarmName(e.target.value)}
                            className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                            placeholder="e.g. Green Valley Farm"
                          />
                        </div>

                        {/* Customer profile items */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1 text-left">
                            <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                              Customer Name
                            </label>
                            <input
                              type="text"
                              value={editCustomerName}
                              onChange={(e) => setEditCustomerName(e.target.value)}
                              className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                              placeholder="Client name"
                            />
                          </div>
                          <div className="flex flex-col gap-1 text-left">
                            <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                              Customer Email
                            </label>
                            <input
                              type="email"
                              value={editCustomerEmail}
                              onChange={(e) => setEditCustomerEmail(e.target.value)}
                              className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                              placeholder="Email endpoint"
                            />
                          </div>
                        </div>

                        {/* Address & dispatch instructions */}
                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                            Recipient Delivery Address
                          </label>
                          <input
                            type="text"
                            value={editDeliveryAddress}
                            onChange={(e) => setEditDeliveryAddress(e.target.value)}
                            className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs"
                            placeholder="Full delivery location details"
                          />
                        </div>

                        <div className="flex flex-col gap-1 text-left">
                          <label className="text-2xs font-extrabold uppercase tracking-wider text-[#414844]">
                            Cooperative Dispatch / Driver Notes
                          </label>
                          <textarea
                            value={editFarmerNotes}
                            onChange={(e) => setEditFarmerNotes(e.target.value)}
                            rows={2}
                            placeholder="Add tracking link, transit logs, packaging conditions..."
                            className="w-full bg-white border border-[#c1c8c2] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#1b1c19] focus:outline-[#012d1d] shadow-2xs resize-none"
                          />
                        </div>

                        {/* ----------------- EDIT CROP ITEMS MATRIX ----------------- */}
                        <div className="border-t border-[#c1c8c2]/50 pt-4 text-left">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-xs font-black uppercase tracking-wider text-[#1b4332]">
                              Line Crops Breakdown
                            </h4>
                            <button
                              type="button"
                              onClick={handleAddEditItem}
                              className="flex items-center gap-1 text-2xs font-black uppercase text-emerald-800 hover:text-[#1b4332] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5 stroke-[2.5]" /> Add Crop Item
                            </button>
                          </div>

                          <div className="space-y-3">
                            {editItems.map((item, index) => (
                              <div 
                                key={index}
                                className="bg-white border border-[#c1c8c2]/60 p-3 rounded-xl grid grid-cols-12 gap-2.5 items-center relative"
                              >
                                {/* Name Input */}
                                <div className="col-span-12 md:col-span-6 flex flex-col gap-0.5">
                                  <label className="text-[9px] font-extrabold uppercase text-[#717973]">Crop Name</label>
                                  <input
                                    type="text"
                                    value={item.name}
                                    onChange={(e) => handleUpdateItemField(index, "name", e.target.value)}
                                    className="p-1 px-2 border border-[#c1c8c2]/75 rounded-md text-2xs font-extrabold focus:outline-[#012d1d] w-full"
                                    placeholder="e.g. Alphonso Mangoes"
                                  />
                                </div>

                                {/* Quantity Input */}
                                <div className="col-span-6 md:col-span-3 flex flex-col gap-0.5">
                                  <label className="text-[9px] font-extrabold uppercase text-[#717973]">Quantity</label>
                                  <input
                                    type="text"
                                    value={item.quantity}
                                    onChange={(e) => handleUpdateItemField(index, "quantity", e.target.value)}
                                    className="p-1 px-2 border border-[#c1c8c2]/75 rounded-md text-2xs font-bold focus:outline-[#012d1d] w-full"
                                    placeholder="e.g. 2 kg"
                                  />
                                </div>

                                {/* Price / Item Total input */}
                                <div className="col-span-4 md:col-span-2 flex flex-col gap-0.5">
                                  <label className="text-[9px] font-extrabold uppercase text-[#717973]">Sub-Price (₹)</label>
                                  <input
                                    type="number"
                                    value={item.price}
                                    onChange={(e) => handleUpdateItemField(index, "price", Number(e.target.value))}
                                    className="p-1 px-2 border border-[#c1c8c2]/75 rounded-md text-2xs font-black focus:outline-[#012d1d] w-full"
                                    placeholder="800"
                                  />
                                </div>

                                {/* Remove item button */}
                                <div className="col-span-2 md:col-span-1 flex items-center justify-center pt-3 md:pt-0">
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveEditItem(index)}
                                    className="p-1 bg-red-100 hover:bg-red-200 text-[#b91c1c] rounded-md transition-colors"
                                    title="Delete product line"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Cancel + Save Action Bars */}
                      <div className="flex justify-end gap-2.5 pt-4 border-t border-[#c1c8c2]/65">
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
                          <Check className="h-4 w-4" /> Save Dispatch Changes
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

      {/* Floating Bottom Navigator matches aesthetic standard exactly */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#c1c8c2] flex justify-around py-2.5 z-40 shadow-lg">
        <button 
          onClick={() => onNavigateTo("/")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer text-center"
        >
          <LayoutDashboard className="h-5 w-5" />
          <span className="text-[9px] font-bold">Home</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/user/farmer/my-products")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer text-center"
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
          className="flex flex-col items-center gap-1 text-[#012d1d] cursor-default text-center"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-[9px] font-black">Orders</span>
        </button>
        <button 
          onClick={() => onNavigateTo("/user/farmer/profile-settings")}
          className="flex flex-col items-center gap-1 text-[#717973] hover:text-[#012d1d] cursor-pointer text-center"
        >
          <Settings className="h-5 w-5 text-[#717973]" />
          <span className="text-[9px] font-bold">Settings</span>
        </button>
      </nav>
    </div>
  );
}
