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
  Edit2,
  AlertTriangle,
  Lock,
  Leaf,
  Check,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  ShieldCheck,
  Info,
  Smartphone
} from "lucide-react";

interface CardPayment {
  id: string;
  type: "visa" | "mastercard" | "rupay" | "amex";
  last4: string;
  expiry: string;
  holder: string;
  isDefault: boolean;
}

interface UpiPayment {
  id: string;
  upiId: string;
  bankName: string;
}

interface PaymentMethodsPageProps {
  userEmail?: string;
  userName?: string;
  userAvatar?: string;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

const DEFAULT_CARDS: CardPayment[] = [
  {
    id: "1",
    type: "visa",
    last4: "4242",
    expiry: "12/26",
    holder: "ANJALI SHARMA",
    isDefault: true
  },
  {
    id: "2",
    type: "mastercard",
    last4: "8888",
    expiry: "08/25",
    holder: "ANJALI SHARMA",
    isDefault: false
  }
];

const DEFAULT_UPIS: UpiPayment[] = [
  {
    id: "1",
    upiId: "anjali@okaxis",
    bankName: "Axis Bank"
  }
];

export default function PaymentMethodsPage({
  userEmail,
  userName,
  userAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
}: PaymentMethodsPageProps) {
  // Load state from local storage or fallbacks
  const [cards, setCards] = useState<CardPayment[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_saved_cards");
      return saved ? JSON.parse(saved) : DEFAULT_CARDS;
    } catch {
      return DEFAULT_CARDS;
    }
  });

  const [upis, setUpis] = useState<UpiPayment[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_saved_upis");
      return saved ? JSON.parse(saved) : DEFAULT_UPIS;
    } catch {
      return DEFAULT_UPIS;
    }
  });

  // Sync back to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("krishi_saved_cards", JSON.stringify(cards));
    } catch (e) {
      console.warn("Storage write error for cards:", e);
    }
  }, [cards]);

  useEffect(() => {
    try {
      localStorage.setItem("krishi_saved_upis", JSON.stringify(upis));
    } catch (e) {
      console.warn("Storage write error for upis:", e);
    }
  }, [upis]);

  // Modal / overlay form state
  const [isCardFormOpen, setIsCardFormOpen] = useState(false);
  const [isUpiFormOpen, setIsUpiFormOpen] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [deleteCardTarget, setDeleteCardTarget] = useState<CardPayment | null>(null);
  const [deleteUpiTarget, setDeleteUpiTarget] = useState<UpiPayment | null>(null);

  // Card form fields
  const [cardType, setCardType] = useState<"visa" | "mastercard" | "rupay" | "amex">("visa");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardIsDefault, setCardIsDefault] = useState(false);
  const [cardCvv, setCardCvv] = useState("");

  // UPI form fields
  const [upiAddress, setUpiAddress] = useState("");
  const [upiBank, setUpiBank] = useState("");

  // Card logo icons lookup helper
  const getCardLogo = (type: "visa" | "mastercard" | "rupay" | "amex") => {
    switch (type) {
      case "visa":
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuCkZjJfMjkYcauTGy1DyWbEbV0GP1wL3NAD4A-OfesK3xyF6Hb4JyLwmMH5zBSa2vMNIcHGl5pARP_84PSu2lurYX5DbiERnPOzfF54aP5EDRa67CJtasow7ZDSzVLgTiRBUYReEo5Nta3zb6aDjhC4zzlIskWkye_4GGAY2kc150jN386gV4YuHuyQ_sqH7UT8aR3lZZqMokm8Pnh9W-1BmiOboQ7IL3wHW_ZhYyPXw0zNYWvmZc3EEmj-MYyoKJ_y8Y2s9pPkNtf4";
      case "mastercard":
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuCwgh5o0PF2b0xQvO2kWxRLD1h2eLx3N-y5r7mbc6QQdBw-O-J0GpbhL-0mGo0a8IObCn3SpUjLLFd91-a-X4EFGQp3OUW6y1vppG1-5FOKfQtY_0iI56c-YpBxJc_kfyuFsUbhs-OcZFGgMdDMIdo6inhiGfImK8PP40-WbU0QU1R-wxKzaEWIgDOUx7R0gtaynfHZilzTgCblkdabr-xmDmLOPGDII9VTCK8XKYaL98D26PsOFUVujrn6kLJBdLp8NoFmVhj9b71q";
      case "rupay":
        // Fallback robust logo / text visual
        return "";
      default:
        return "";
    }
  };

  // Card Form resets
  const handleOpenAddCard = () => {
    setEditingCardId(null);
    setCardType("visa");
    setCardNumber("");
    setCardExpiry("");
    setCardHolder(userName?.toUpperCase() || "ANJALI SHARMA");
    setCardIsDefault(cards.length === 0);
    setCardCvv("");
    setIsCardFormOpen(true);
  };

  const handleOpenEditCard = (card: CardPayment) => {
    setEditingCardId(card.id);
    setCardType(card.type);
    setCardNumber(`•••• •••• •••• ${card.last4}`);
    setCardExpiry(card.expiry);
    setCardHolder(card.holder);
    setCardIsDefault(card.isDefault);
    setCardCvv("•••");
    setIsCardFormOpen(true);
  };

  // Save/Update Card Handler
  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();

    if (!cardHolder.trim() || !cardExpiry.trim() || !cardNumber.trim()) {
      setNotification("Please complete all card details.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Format card input to extract last 4 digits
    let last4 = "4242";
    const cleanedDigits = cardNumber.replace(/\s+/g, "");
    if (cleanedDigits.length >= 4) {
      last4 = cleanedDigits.slice(-4);
    }

    let updatedCards: CardPayment[] = [];

    if (editingCardId) {
      updatedCards = cards.map((c) => {
        if (c.id === editingCardId) {
          return {
            ...c,
            type: cardType,
            expiry: cardExpiry,
            holder: cardHolder.toUpperCase().trim(),
            isDefault: cardIsDefault
          };
        }
        return c;
      });
    } else {
      const newCard: CardPayment = {
        id: Date.now().toString(),
        type: cardType,
        last4: last4,
        expiry: cardExpiry,
        holder: cardHolder.toUpperCase().trim(),
        isDefault: cardIsDefault || cards.length === 0
      };
      updatedCards = [...cards, newCard];
    }

    // If marked as default, adjust others
    if (cardIsDefault) {
      updatedCards = updatedCards.map((c) => ({
        ...c,
        isDefault: editingCardId ? c.id === editingCardId : c.id === updatedCards[updatedCards.length - 1].id
      }));
    }

    setCards(updatedCards);
    setIsCardFormOpen(false);
    setNotification(editingCardId ? "Saved card updated." : "New card saved securely.");
    setTimeout(() => setNotification(null), 3000);
  };

  // Delete Card Handler
  const confirmDeleteCard = () => {
    if (!deleteCardTarget) return;
    const { id } = deleteCardTarget;
    const updated = cards.filter((c) => c.id !== id);

    if (updated.length > 0 && deleteCardTarget.isDefault) {
      updated[0].isDefault = true;
    }

    setCards(updated);
    setDeleteCardTarget(null);
    setNotification("Payment method removed successfully.");
    setTimeout(() => setNotification(null), 3000);
  };

  // Set default Card helper
  const handleSetDefaultCard = (id: string) => {
    const updated = cards.map((c) => ({
      ...c,
      isDefault: c.id === id
    }));
    setCards(updated);
    setNotification("Default payment card updated.");
    setTimeout(() => setNotification(null), 3000);
  };

  // Save UPI Handler
  const handleSaveUpi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!upiAddress.trim()) {
      setNotification("Please enter a valid UPI address.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    const newUpi: UpiPayment = {
      id: Date.now().toString(),
      upiId: upiAddress.trim().toLowerCase(),
      bankName: upiBank.trim() || "Connected Bank"
    };

    setUpis([...upis, newUpi]);
    setIsUpiFormOpen(false);
    setUpiAddress("");
    setUpiBank("");
    setNotification("UPI ID linked successfully!");
    setTimeout(() => setNotification(null), 3000);
  };

  // Delete UPI Handler
  const confirmDeleteUpi = () => {
    if (!deleteUpiTarget) return;
    const { id } = deleteUpiTarget;
    const updated = upis.filter((u) => u.id !== id);

    setUpis(updated);
    setDeleteUpiTarget(null);
    setNotification("UPI ID unlinked.");
    setTimeout(() => setNotification(null), 3000);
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
            className="text-on-surface-variant hover:bg-cream-high/50 px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left"
          >
            <MapPin className="h-4.5 w-4.5 shrink-0 text-primary" /> Saved Addresses
          </button>

          <button 
            onClick={() => onNavigateTo("/user/payment-methods")}
            className="bg-primary text-cream-lowest shadow-xs px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-3 cursor-pointer text-left"
          >
            <CreditCard className="h-4.5 w-4.5 shrink-0 text-cream-lowest" /> Payment Methods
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
        <div className="max-w-4xl mx-auto space-y-10 animate-fade-in">
          
          {/* Header Action Row */}
          <div>
            <nav className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2.5">
              <button 
                onClick={() => onNavigateTo("/user/profile")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Account Settings
              </button>
              <ChevronRight className="h-3 w-3 text-outline" />
              <span className="text-primary font-black">Payment Methods</span>
            </nav>
            <h1 className="font-serif text-2xl md:text-4xl font-extrabold text-primary">Payment Methods</h1>
            <p className="text-xs md:text-sm text-on-surface-variant font-medium mt-1.5 max-w-2xl leading-relaxed">
              Manage your payment settings and saved cards for a seamless farm-to-table experience. All your transactions are secured with industry-standard encryption.
            </p>
          </div>

          {/* Cards Section */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#c1c8c2]/35 pb-4">
              <h2 className="font-serif text-lg font-extrabold text-primary flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" /> Saved Card Details
              </h2>
              <button
                onClick={handleOpenAddCard}
                className="bg-primary text-cream-lowest font-serif text-[11px] font-black uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-primary-container transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95 duration-100"
              >
                <Plus className="h-4 w-4" /> Add New Card
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
              {cards.map((card) => {
                const logoUrl = getCardLogo(card.type);
                return (
                  <div 
                    key={card.id}
                    className={`bg-cream-lowest border rounded-2xl p-6 h-48 flex flex-col justify-between relative overflow-hidden group shadow-2xs transition-all ${
                      card.isDefault 
                        ? "border-primary ring-2 ring-primary/5" 
                        : "border-outline-variant/35 hover:border-primary/50"
                    }`}
                  >
                    {/* Badge for default card */}
                    <div className="absolute top-4 right-4 flex items-center gap-1.5">
                      {card.isDefault && (
                        <span className="bg-[#fed3c7] text-[#795950] text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full">
                          Default
                        </span>
                      )}
                      
                      {/* Actions on hover */}
                      <div className="flex gap-1 opacity-85 md:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleOpenEditCard(card)}
                          className="p-1 hover:bg-cream-high/50 text-primary rounded-lg transition-colors cursor-pointer border border-transparent hover:border-outline-variant/30"
                          title="Edit card details"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button 
                          onClick={() => setDeleteCardTarget(card)}
                          className="p-1 hover:bg-red-50 text-red-600 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-red-100"
                          title="Delete card details"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Top bank type brand logo header layout */}
                    <div className="flex justify-between items-start">
                      <div className="h-8 flex items-center bg-cream-low/30 rounded px-2">
                        {logoUrl ? (
                          <img 
                            alt={`${card.type} brand logo icon`} 
                            className="h-4 md:h-5 object-contain" 
                            src={logoUrl} 
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <span className="text-[10px] font-black uppercase text-primary tracking-wide">
                            {card.type}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Masked Card Number */}
                    <p className="font-serif tracking-widest text-[#012d1d] font-bold text-base md:text-lg">
                      •••• •••• •••• {card.last4}
                    </p>

                    {/* Expiry Details */}
                    <div className="flex justify-between items-end">
                      <div className="space-y-0.5">
                        <p className="text-[9px] font-black uppercase text-outline tracking-wider">Expiry Date</p>
                        <p className="text-xs font-bold text-primary">{card.expiry}</p>
                      </div>
                      
                      <div className="text-right space-y-0.5">
                        <p className="text-xs font-bold font-serif text-primary uppercase text-right tracking-tight">{card.holder}</p>
                        
                        {!card.isDefault && (
                          <button 
                            type="button"
                            onClick={() => handleSetDefaultCard(card.id)}
                            className="text-primary hover:text-[#795950] text-[10px] font-bold block bg-transparent hover:underline cursor-pointer border-none text-right"
                          >
                            Set as Default
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* UPI Address Methods */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#c1c8c2]/35 pb-4">
              <h2 className="font-serif text-lg font-extrabold text-primary flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-primary" /> Saved UPI IDs
              </h2>
              <button
                onClick={() => setIsUpiFormOpen(true)}
                className="text-primary border border-primary hover:bg-primary/5 font-serif text-[11px] font-black uppercase tracking-wider px-4 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 duration-100"
              >
                <Plus className="h-4 w-4" /> Link UPI ID
              </button>
            </div>

            <div className="bg-cream-lowest border border-outline-variant/35 rounded-2xl overflow-hidden divide-y divide-outline-variant/30 select-none shadow-3xs">
              {upis.length > 0 ? (
                upis.map((upi) => (
                  <div 
                    key={upi.id}
                    className="flex justify-between items-center p-5 hover:bg-cream-low/20 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Smartphone className="h-5 w-5 text-primary" />
                      </div>
                      <div className="text-left">
                        <span className="font-bold text-primary text-xs leading-none">{upi.upiId}</span>
                        <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{upi.bankName}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setDeleteUpiTarget(upi)}
                      className="p-2 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl border border-transparent hover:border-red-100 transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="h-3.5 w-3.5 shrink-0" /> Unlink
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-xs text-on-surface-variant font-medium">
                  No UPI Address currently linked. Feel free to link your secure UPI.
                </div>
              )}
            </div>
          </section>

          {/* Trust Compliance Badge Signals */}
          <section className="bg-cream-low/25 border border-[#c1c8c2]/40 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center shrink-0 shadow-xs text-cream-lowest">
                <Lock className="h-5 w-5 text-cream-lowest" />
              </div>
              <div className="text-left">
                <p className="font-serif text-sm font-extrabold text-primary">PCI-DSS Encrypted Secured Payments</p>
                <p className="text-[11px] text-on-surface-variant font-medium max-w-xl leading-relaxed mt-0.5">
                  Your billing credentials are saved using robust industry-standard token cryptographies. We never store raw debit codes or security CVVs on local cloud container systems.
                </p>
              </div>
            </div>
          </section>

          {/* Asymmetric Marketing Promo Bento Segment */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 select-none">
            
            {/* Promo 1 Box: Subscriptions Option */}
            <div className="md:col-span-2 relative h-60 rounded-2xl overflow-hidden group shadow-2xs border border-[#c1c8c2]/35">
              <img 
                alt="Organic vegetable crop fields" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdGKaxewRek-Yh_8mQMn5v1hykwdoFfE1rZyT2vSX-N3WBBva-Ql8pHJYemEKsY5oCQH568p7v59aPZAtgyXyVI3l5VcltXVRFZcJysnezWK_RBkbnLWoXcYEawh2u8Lm5W2iWO5YXcm0jqCcQPyciCd2H4_mNDuApfwcX1AgfFSd0BMf4tvPjwydfCx3q5-UHiQygoMXfvuwpYuO_sURJHHClw-cMYXPFV9KC2A5qhyeLoOzVBgZTiTnQZA1zFW2z33V43EoQvfH7"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 space-y-2">
                <h4 className="font-serif text-lg font-bold text-white">Save 5% on Regional Subscriptions</h4>
                <p className="text-xs text-white/80 max-w-md font-medium leading-relaxed">
                  Activate auto-pay default credentials on weekly organic harvest crates. Safe, steady, and supports rural co-op farms.
                </p>
                <button 
                  onClick={() => {
                    setNotification("Subscription info sent! Weekly recurring crates set up available under Checkout.");
                    setTimeout(() => setNotification(null), 3000);
                  }}
                  className="mt-2 bg-cream-lowest text-primary hover:bg-[#c1ecd4]/80 px-4 py-2 rounded-lg font-serif text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap"
                >
                  Activate Auto-Deliver
                </button>
              </div>
            </div>

            {/* Promo 2 Box: Ecological Zero emissions */}
            <div className="bg-[#c1ecd4]/40 border border-emerald-800/10 rounded-2xl p-6 flex flex-col justify-center items-center text-center shadow-2xs space-y-3.5">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-primary">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-serif text-sm font-extrabold text-[#012d1d]">Carbon-Neutral Payments</h4>
              <p className="text-[11px] text-on-surface-variant font-semibold leading-relaxed max-w-xs">
                To minimize agricultural freight logistics footprints, we invest a fraction of transaction routing costs into soil carbon-sinking ecosystems.
              </p>
            </div>

          </section>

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

      {/* Overlay modal for card adding / editing */}
      {isCardFormOpen && (
        <div className="fixed inset-0 bg-[#012d1d]/45 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-cream-lowest max-w-md w-full rounded-2xl border border-outline-variant/65 p-6 md:p-8 shadow-2xl animate-fade-in space-y-5">
            <h3 className="font-serif text-lg font-extrabold text-primary text-left">
              {editingCardId ? "Edit Secured Card" : "Add New Card details"}
            </h3>

            <form onSubmit={handleSaveCard} className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                
                {/* Network label select buttons */}
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-outline tracking-wider block text-left">
                    Card Type / Network
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {(["visa", "mastercard", "rupay", "amex"] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setCardType(type)}
                        className={`py-1.5 px-2 rounded-xl border font-bold text-[10px] flex items-center justify-center gap-1 transition-all capitalize cursor-pointer ${
                          cardType === type 
                            ? "bg-primary text-cream-lowest border-primary scale-[1.02] shadow-xs" 
                            : "bg-cream-low/15 text-on-surface-variant border-outline-variant/40 hover:bg-cream-high/40"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Number field */}
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-outline tracking-wider block text-left" htmlFor="modalCardNum">
                    Card Number *
                  </label>
                  <input 
                    className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    id="modalCardNum" 
                    placeholder="•••• •••• •••• 4242" 
                    type="text"
                    value={cardNumber}
                    onChange={(e) => {
                      // Apply standard formatting with space dividers
                      const val = e.target.value.replace(/\D/g, "").slice(0, 16);
                      const formatted = val.match(/.{1,4}/g)?.join(" ") || val;
                      setCardNumber(formatted);
                    }}
                    required
                    disabled={!!editingCardId}
                  />
                </div>

                {/* Expiry Details & CVV */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-outline tracking-wider block text-left" htmlFor="modalCardExp">
                      Expiry Date *
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      id="modalCardExp" 
                      placeholder="MM/YY" 
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "").slice(0, 4);
                        const formatted = val.length >= 2 ? `${val.slice(0, 2)}/${val.slice(2)}` : val;
                        setCardExpiry(formatted);
                      }}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-outline tracking-wider block text-left" htmlFor="modalCardCvv">
                      Security CVV *
                    </label>
                    <input 
                      className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                      id="modalCardCvv" 
                      placeholder="•••" 
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                      required
                    />
                  </div>
                </div>

                {/* Card holder Name */}
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-outline tracking-wider block text-left" htmlFor="modalCardHolder">
                    Card Holder Full Name *
                  </label>
                  <input 
                    className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    id="modalCardHolder" 
                    placeholder="e.g. ANJALI SHARMA" 
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    required
                  />
                </div>

                {/* Set as Default Switch option */}
                <div className="flex items-center gap-2.5 pt-2 select-none">
                  <label className="relative flex items-center justify-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={cardIsDefault}
                      onChange={(e) => setCardIsDefault(e.target.checked)}
                      disabled={cards.length === 0}
                      className="sr-only peer"
                    />
                    <div className="w-4.5 h-4.5 bg-cream-low/40 rounded border border-outline-variant/50 peer-checked:bg-primary peer-checked:border-primary transition-all flex items-center justify-center">
                      <Check className="h-3 w-3 text-cream-lowest scale-0 peer-checked:scale-100 transition-transform" />
                    </div>
                  </label>
                  <span className="text-[11px] font-bold text-primary">Set as Default Payment Card</span>
                </div>

              </div>

              {/* Action Rows */}
              <div className="pt-4 border-t border-outline-variant/20 flex justify-end gap-2 text-left">
                <button
                  type="button"
                  onClick={() => setIsCardFormOpen(false)}
                  className="px-5 py-2 border border-outline-variant/45 text-secondary hover:text-primary rounded-xl font-serif text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary text-cream-lowest hover:bg-primary-container rounded-xl font-serif text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  {editingCardId ? "Save Changes" : "Save Card"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Overlay modal for linking UPI */}
      {isUpiFormOpen && (
        <div className="fixed inset-0 bg-[#012d1d]/45 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-cream-lowest max-w-sm w-full rounded-2xl border border-outline-variant/65 p-6 md:p-8 shadow-2xl animate-fade-in space-y-4">
            <h3 className="font-serif text-base font-extrabold text-primary text-left">
              Link New UPI ID account
            </h3>

            <form onSubmit={handleSaveUpi} className="space-y-4">
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-outline tracking-wider block text-left" htmlFor="modalUpiId">
                    UPI Address / ID *
                  </label>
                  <input 
                    className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    id="modalUpiId" 
                    placeholder="e.g. name@okaxis, mobile@paytm" 
                    type="text"
                    value={upiAddress}
                    onChange={(e) => setUpiAddress(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-outline tracking-wider block text-left" htmlFor="modalUpiBank">
                    Associated Bank (Optional)
                  </label>
                  <input 
                    className="w-full h-11 bg-cream-low/20 px-4 border border-outline-variant/45 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    id="modalUpiBank" 
                    placeholder="e.g. State Bank of India, Axis Bank" 
                    type="text"
                    value={upiBank}
                    onChange={(e) => setUpiBank(e.target.value)}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-outline-variant/20 flex justify-end gap-2 text-left">
                <button
                  type="button"
                  onClick={() => setIsUpiFormOpen(false)}
                  className="px-5 py-2 border border-outline-variant/45 text-secondary hover:text-primary rounded-xl font-serif text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary text-cream-lowest hover:bg-primary-container rounded-xl font-serif text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95 animate-fade-in"
                >
                  Link Payment ID
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Elegant Card Deletion Confirmation Modal Dialog */}
      {deleteCardTarget && (
        <div className="fixed inset-0 bg-[#012d1d]/45 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-cream-lowest max-w-sm w-full rounded-2xl border border-outline-variant/50 p-6 md:p-8 shadow-xl animate-fade-in space-y-5">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <h3 className="font-serif text-base font-extrabold text-primary">Unlink Saved Card</h3>
            </div>
            
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed animate-fade-in text-left">
              Are you sure you want to remove your saved <span className="font-bold text-primary">{deleteCardTarget.type.toUpperCase()} card (ending in {deleteCardTarget.last4})</span>? You will need to re-key security coordinates to use this payment route during future DTC crop updates.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteCardTarget(null)}
                className="flex-1 py-2.5 border border-outline-variant/45 text-secondary hover:text-primary rounded-xl font-serif text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer hover:bg-cream-low/20"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteCard}
                className="flex-1 py-2.5 bg-red-600 text-cream-lowest hover:bg-red-700 rounded-xl font-serif text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95 text-center"
              >
                Delete Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Elegant UPI Deletion Confirmation Modal Dialog */}
      {deleteUpiTarget && (
        <div className="fixed inset-0 bg-[#012d1d]/45 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-cream-lowest max-w-sm w-full rounded-2xl border border-outline-variant/50 p-6 md:p-8 shadow-xl animate-fade-in space-y-5">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <h3 className="font-serif text-base font-extrabold text-primary">Unlink UPI ID</h3>
            </div>
            
            <p className="text-xs text-on-surface-variant font-medium leading-relaxed animate-fade-in text-left">
              Are you sure you want to unlink the address <span className="font-bold text-primary">"{deleteUpiTarget.upiId}"</span>? This will deactivate quick checkout associated with this bank name.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteUpiTarget(null)}
                className="flex-1 py-2.5 border border-outline-variant/45 text-secondary hover:text-primary rounded-xl font-serif text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer hover:bg-cream-low/20"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteUpi}
                className="flex-1 py-2.5 bg-red-600 text-cream-lowest hover:bg-red-700 rounded-xl font-serif text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95 text-center"
              >
                Unlink Address
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
