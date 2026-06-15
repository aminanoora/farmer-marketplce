import React, { useState, useEffect } from "react";
import { 
  User, 
  MapPin, 
  CreditCard, 
  History, 
  LogOut, 
  ShieldCheck, 
  Lock, 
  ChevronRight, 
  CheckCircle2, 
  Home, 
  ShoppingBag, 
  Receipt, 
  Eye, 
  EyeOff, 
  Shield, 
  KeyRound,
  ArrowLeft
} from "lucide-react";
import { motion } from "motion/react";

interface ChangePasswordPageProps {
  userEmail?: string;
  userName?: string;
  userAvatar?: string;
  onNavigateTo: (path: string) => void;
  onSignOut: () => void;
  setNotification: (msg: string | null) => void;
}

export default function ChangePasswordPage({
  userEmail,
  userName,
  userAvatar,
  onNavigateTo,
  onSignOut,
  setNotification,
}: ChangePasswordPageProps) {
  // Passwords state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Visible password toggles
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Live validator metrics
  const hasMinLength = newPassword.length >= 8;
  const hasDigit = /\d/.test(newPassword);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword);
  const passwordsMatch = newPassword === confirmPassword && newPassword !== "";

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword) {
      setNotification("Please enter your current password.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    if (!hasMinLength || !hasDigit || !hasSpecialChar || !passwordsMatch) {
      setNotification("Please satisfy all password security requirements.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    // Success response
    setNotification("Password updated successfully!");
    setTimeout(() => {
      setNotification(null);
      onNavigateTo("/user/profile");
    }, 2000);
  };

  return (
    <div className="flex max-w-7xl mx-auto min-h-[calc(100vh-88px)] font-sans pb-16 md:pb-0">
      {/* Sidebar Navigation - Desktop */}
      <aside className="bg-cream-low/40 w-64 hidden md:flex flex-col border-r border-outline-variant/40 py-8 shrink-0 sticky top-20 self-start h-[calc(100vh-80px)] select-none">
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
        <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
          
          {/* Breadcrumbs & Header */}
          <div className="border-b border-outline-variant/30 pb-6">
            <nav className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2.5">
              <button 
                onClick={() => onNavigateTo("/user/profile")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Account Settings
              </button>
              <ChevronRight className="h-3 w-3 text-outline" />
              <span className="text-primary font-black">Security &amp; Password</span>
            </nav>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => onNavigateTo("/user/profile")}
                className="p-1.5 rounded-lg border border-outline-variant/35 hover:bg-cream-low/50 text-primary transition-colors cursor-pointer"
                title="Back to profile"
              >
                <ArrowLeft className="h-4.5 w-4.5" />
              </button>
              <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-primary">Change Password</h1>
            </div>
            <p className="text-xs text-on-surface-variant font-medium mt-2 leading-relaxed">
              Ensure your account stays secure with a strong password that you do not use elsewhere.
            </p>
          </div>

          {/* Form Card Grid */}
          <div className="bg-cream-lowest border border-outline-variant/30 rounded-2xl p-6 md:p-8 shadow-xs">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Current Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="current_password">
                  Current Password
                </label>
                <div className="relative">
                  <input 
                    className="w-full h-12 bg-cream-low/20 px-4 pr-11 border border-outline-variant/40 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                    id="current_password" 
                    name="current_password" 
                    placeholder="Enter current password" 
                    type={showCurrent ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                  <button 
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors cursor-pointer" 
                    onClick={() => setShowCurrent(!showCurrent)} 
                    type="button"
                  >
                    {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <hr className="border-outline-variant/30" />

              {/* New Password & Confirmation Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="new_password">
                      New Password
                    </label>
                    <div className="relative">
                      <input 
                        className="w-full h-12 bg-cream-low/20 px-4 pr-11 border border-outline-variant/40 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                        id="new_password" 
                        name="new_password" 
                        placeholder="Enter new password" 
                        type={showNew ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                      <button 
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors cursor-pointer" 
                        onClick={() => setShowNew(!showNew)} 
                        type="button"
                      >
                        {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-outline tracking-wider block" htmlFor="confirm_password">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input 
                        className="w-full h-12 bg-cream-low/20 px-4 pr-11 border border-outline-variant/40 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary font-medium text-xs transition-all outline-none" 
                        id="confirm_password" 
                        name="confirm_password" 
                        placeholder="Confirm new password" 
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                      <button 
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors cursor-pointer" 
                        onClick={() => setShowConfirm(!showConfirm)} 
                        type="button"
                      >
                        {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Live Requirements Checklist */}
                <div className="bg-cream-low/40 p-5 rounded-2xl border border-outline-variant/30 select-none space-y-3.5">
                  <h4 className="font-serif text-xs font-bold text-primary flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-primary" /> Password Requirements
                  </h4>
                  <ul className="space-y-2.5">
                    <li className={`flex items-center gap-2.5 text-[11px] font-medium transition-colors duration-200 ${
                      hasMinLength ? "text-primary font-bold" : "text-outline"
                    }`}>
                      <CheckCircle2 className={`h-4 w-4 shrink-0 ${
                        hasMinLength ? "text-emerald-500 fill-emerald-100" : "text-outline-variant"
                      }`} />
                      At least 8 characters
                    </li>
                    <li className={`flex items-center gap-2.5 text-[11px] font-medium transition-colors duration-200 ${
                      hasDigit ? "text-primary font-bold" : "text-outline"
                    }`}>
                      <CheckCircle2 className={`h-4 w-4 shrink-0 ${
                        hasDigit ? "text-emerald-500 fill-emerald-100" : "text-outline-variant"
                      }`} />
                      At least one number
                    </li>
                    <li className={`flex items-center gap-2.5 text-[11px] font-medium transition-colors duration-200 ${
                      hasSpecialChar ? "text-primary font-bold" : "text-outline"
                    }`}>
                      <CheckCircle2 className={`h-4 w-4 shrink-0 ${
                        hasSpecialChar ? "text-emerald-500 fill-emerald-100" : "text-outline-variant"
                      }`} />
                      At least one special character
                    </li>
                    <li className={`flex items-center gap-2.5 text-[11px] font-medium transition-colors duration-200 ${
                      passwordsMatch ? "text-primary font-bold" : "text-outline"
                    }`}>
                      <CheckCircle2 className={`h-4 w-4 shrink-0 ${
                        passwordsMatch ? "text-emerald-500 fill-emerald-100" : "text-outline-variant"
                      }`} />
                      Passwords must match
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row items-center justify-end gap-3 pt-4 border-t border-outline-variant/20 select-none">
                <button 
                  onClick={() => onNavigateTo("/user/profile")}
                  className="w-full md:w-auto px-6 py-3 border border-outline-variant/40 hover:bg-cream-low/30 text-secondary hover:text-primary rounded-xl font-serif text-xs font-black uppercase tracking-wider transition-all cursor-pointer text-center" 
                  type="button"
                >
                  Cancel
                </button>
                <button 
                  className={`w-full md:w-auto px-8 py-3 rounded-xl font-serif text-xs font-black uppercase tracking-wider transition-all shadow-xs text-center ${
                    hasMinLength && hasDigit && hasSpecialChar && passwordsMatch && currentPassword
                      ? "bg-primary text-cream-lowest hover:bg-primary-container cursor-pointer active:scale-95"
                      : "bg-cream-high/50 text-outline cursor-not-allowed border border-outline-variant/30"
                  }`} 
                  type="submit"
                  disabled={!(hasMinLength && hasDigit && hasSpecialChar && passwordsMatch && currentPassword)}
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>

          {/* Security Tip Banner */}
          <div className="p-5 bg-[#c1ecd4]/20 border-l-4 border-primary rounded-r-2xl flex gap-3.5 items-start select-none">
            <Shield className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h4 className="font-serif text-xs font-bold text-primary">Security Tip</h4>
              <p className="text-[11px] text-on-surface-variant font-medium mt-1 leading-relaxed">
                Avoid using personal information like your birthdate or phone number in your password. For the best security, use a unique phrase known only to you.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* Bottom Navigation - Mobile Platform Pivot matching regular bottom menu */}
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
          onClick={() => onNavigateTo("/user/profile")}
          className="flex flex-col items-center justify-center bg-[#c1ecd4] text-primary rounded-full px-5 py-1.5 cursor-pointer shadow-xs"
        >
          <User className="h-5 w-5 text-primary" />
          <span className="text-[10px] font-extrabold mt-0.5">Profile</span>
        </button>
      </nav>

    </div>
  );
}
