import React, { useState } from "react";
import { 
  ShieldCheck, Mail, Lock, ArrowRight, ArrowLeft, 
  Settings, HelpCircle, CheckCircle, Info, LockKeyhole
} from "lucide-react";
import { motion } from "motion/react";

interface AdminLoginPageProps {
  onNavigateTo: (path: string) => void;
  onLoginSuccess: (email: string, name: string, role: "admin" | "consumer" | "farmer") => void;
  setNotification: (msg: string | null) => void;
}

export default function AdminLoginPage({
  onNavigateTo,
  onLoginSuccess,
  setNotification,
}: AdminLoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);
    setIsLoading(true);

    setTimeout(() => {
      // Validate credentials
      if (email.trim() === "admin@gmail.com" && password === "admin#123") {
        setIsLoading(false);
        setNotification("Admin login successful! Welcome back, Administrator.");
        setTimeout(() => setNotification(null), 3500);
        
        // Log in as role: admin
        onLoginSuccess("admin@gmail.com", "System Admin", "admin");
        onNavigateTo("/admin/dashboard");
      } else {
        setIsLoading(false);
        setErrorText("Invalid admin credentials. Please double check.");
        setNotification("Authentication failed. Access denied.");
        setTimeout(() => setNotification(null), 3000);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] flex flex-col justify-between selection:bg-[#012d1d] selection:text-white font-sans text-[#1b1c19]">
      
      {/* Upper Navigation Return Row */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-6">
        <button
          onClick={() => onNavigateTo("/")}
          className="flex items-center gap-2 text-[#012d1d] hover:text-[#1b4332] text-xs font-black uppercase tracking-wider cursor-pointer transition-all hover:-translate-x-1"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" /> Back To Marketplace
        </button>
      </div>

      {/* Main Form content */}
      <main className="flex-grow flex items-center justify-center px-4 md:px-12 py-12 relative overflow-hidden">
        
        <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-sm border border-[#E0DCD0] relative z-10 transition-all duration-300 hover:shadow-md">
          
          {/* Logo Headers */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#1b4332] rounded-full flex items-center justify-center shadow-xs">
                <ShieldCheck className="h-9 w-9 text-[#c1ecd4]" />
              </div>
            </div>
            <h1 className="font-serif text-3xl font-black text-[#012d1d] mb-1">Krishi Market</h1>
            <p className="text-xs font-black text-[#717973] uppercase tracking-wider">
              Secure Admin Portal
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Show local error if present */}
            {errorText && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-semibold flex items-center gap-2">
                <Info className="h-4 w-4 shrink-0 text-red-500" />
                <span>{errorText}</span>
              </div>
            )}

            {/* Note instructions helper */}
            <div className="p-3.5 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs text-[#1b4332] leading-relaxed font-medium">
              <span className="font-bold">Admin Notice:</span> Access restricted to authorized agency stakeholders. Log in with regional credential profile.
            </div>

            {/* Admin Email */}
            <div>
              <label className="block text-xs font-bold text-[#414844] mb-2 uppercase tracking-wider" htmlFor="email">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#717973]" />
                <input 
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gmail.com"
                  required
                  className="w-full h-12 pl-12 pr-4 rounded-xl bg-[#fbf9f4] border-2 border-[#c1c8c2] focus:border-[#1b4332] focus:ring-0 transition-all outline-none text-sm font-semibold"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-[#414844] mb-2 uppercase tracking-wider" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#717973]" />
                <input 
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin#123"
                  required
                  className="w-full h-12 pl-12 pr-4 rounded-xl bg-[#fbf9f4] border-2 border-[#c1c8c2] focus:border-[#1b4332] focus:ring-0 transition-all outline-none text-sm font-semibold"
                />
              </div>
            </div>

            {/* Remember & forgot */}
            <div className="flex items-center justify-between text-xs font-semibold text-[#414844]">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input 
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4.5 w-4.5 rounded border-2 border-[#c1c8c2] text-[#1b4332] focus:ring-[#012d1d]"
                />
                <span>Remember Me</span>
              </label>

              <button 
                type="button" 
                onClick={() => onNavigateTo("/admin/forgot-password")}
                className="font-bold text-[#012d1d] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-[#012d1d] hover:bg-[#1b4332] disabled:bg-[#a5d0b9] text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.98] transition-all shadow-xs cursor-pointer"
            >
              {isLoading ? "Authenticating Admin..." : "Sign In to Admin Console"}
              <ArrowRight className="h-4 w-4" />
            </button>

          </form>

          {/* Secure indicator */}
          <div className="mt-6 pt-6 border-t border-[#c1c8c2]/50 flex items-center justify-center gap-2">
            <LockKeyhole className="h-4 w-4 text-[#012d1d]" />
            <span className="text-[10px] text-[#717973] font-bold uppercase tracking-wider">
              Secure SSL 256-bit Encrypted Session
            </span>
          </div>

        </div>

        {/* Big ambient side icon backdrop */}
        <div className="hidden lg:block absolute -bottom-16 -right-16 opacity-[0.03] pointer-events-none select-none">
          <ShieldCheck className="h-100 w-100 text-[#012d1d]" />
        </div>

      </main>

      {/* Auth Portal Custom Footer */}
      <footer className="bg-white border-t border-[#c1c8c2]/50 py-6 mt-12 w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <div>
            <span className="text-xs font-bold text-[#012d1d]">Krishi Market Administrative Services</span>
            <p className="text-[10px] text-[#717973] mt-1 font-semibold">
              © 2026 Krishi Market Admin Portal. Secured Agency Subsystem.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold text-[#717973] uppercase tracking-wider">
            <span className="cursor-pointer hover:text-[#012d1d]">Privacy Directive</span>
            <span className="cursor-pointer hover:text-[#012d1d]">Usage Terms</span>
            <span className="cursor-pointer hover:text-[#012d1d]">Audit Certificate</span>
            <span className="cursor-pointer hover:text-[#012d1d]" onClick={() => {
              setNotification("Support: admin-sys@krishimarket.gov.in");
              setTimeout(() => setNotification(null), 4000);
            }}>Help Center</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
