import React, { useState } from "react";
import { 
  ArrowLeft, ArrowRight, Mail, HelpCircle, Globe, 
  RotateCcw, CheckCircle, RefreshCw, KeyRound
} from "lucide-react";
import { motion } from "motion/react";

interface AdminForgotPasswordPageProps {
  onNavigateTo: (path: string) => void;
  setNotification: (msg: string | null) => void;
}

export default function AdminForgotPasswordPage({
  onNavigateTo,
  setNotification,
}: AdminForgotPasswordPageProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [otpStep, setOtpStep] = useState(false);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      setOtpStep(true);
      setNotification(`Security OTP code dispatched to ${email}`);
      setTimeout(() => setNotification(null), 4000);
    }, 1500);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length < 4) {
      setNotification("Please enter a valid 6-digit security credential code.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setNotification("Verification successful! A fresh credential release link on security vault was deployed to your mailbox.");
      setTimeout(() => setNotification(null), 5000);
      onNavigateTo("/admin/login");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] flex flex-col justify-between selection:bg-[#012d1d] selection:text-white font-sans text-[#1b1c19] relative">
      
      {/* Top Professional Admin Bar */}
      <nav className="bg-white border-b border-[#c1c8c2]/50 flex justify-between items-center px-6 md:px-12 h-16 w-full max-w-7xl mx-auto">
        <div className="font-serif text-lg md:text-xl font-bold text-[#012d1d] flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-[#012d1d]" />
          Krishi Market Admin
        </div>
        <div className="flex gap-4 items-center">
          <button 
            type="button"
            onClick={() => {
              setNotification("Help Hotline: Dial regional agency hub or email ops@krishimarket.gov.in");
              setTimeout(() => setNotification(null), 5000);
            }}
            className="text-[#414844] hover:bg-[#eae8e3] transition-all p-2 rounded-full cursor-pointer flex items-center justify-center"
          >
            <HelpCircle className="h-5 w-5" />
          </button>
          <button 
            type="button"
            className="text-[#414844] hover:bg-[#eae8e3] transition-all p-2 rounded-full cursor-pointer flex items-center justify-center"
          >
            <Globe className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Main Core interactive pane */}
      <main className="flex-grow flex items-center justify-center px-4 py-12 relative z-10">
        <div className="bg-white border border-[#c1c8c2]/60 w-full max-w-[480px] p-8 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-md">
          
          {/* Header element branding */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#1b4332] text-white mb-4 shadow-sm">
              {isSent ? (
                <CheckCircle className="h-8 w-8 text-[#c1ecd4]" />
              ) : (
                <RotateCcw className="h-8 w-8 text-[#c1ecd4]" />
              )}
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-black tracking-widest text-[#717973] uppercase">
                Secure Administrative Portal
              </span>
              <h1 className="font-serif text-3xl font-black text-[#012d1d] mt-1">
                {otpStep ? "Verification Standard" : "Forgot Password?"}
              </h1>
            </div>
            
            <p className="text-xs text-[#717973] font-semibold leading-relaxed mt-4 px-4">
              {otpStep 
                ? `Enter the 6-digit verification security token sent to ${email} below to verify credentials.`
                : "Enter your secure administrator email address and we will dispatch a verification OTP to unlock your master terminal credential key."
              }
            </p>
          </div>

          {!otpStep ? (
            /* Phase A: Email verification input form */
            <form onSubmit={handleSendOTP} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-[#414844] uppercase tracking-wider block ml-1" htmlFor="admin-email">
                  Admin Master Email
                </label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#717973] group-focus-within:text-[#012d1d] transition-colors" />
                  <input 
                    className="w-full h-12 pl-12 pr-4 bg-[#fbf9f4] border-2 border-[#c1c8c2] focus:border-[#1b4332] rounded-xl focus:outline-none transition-all text-sm font-semibold placeholder:text-[#717973]/50" 
                    id="admin-email" 
                    placeholder="admin@gmail.com" 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#012d1d] hover:bg-[#1b4332] disabled:bg-[#a5d0b9] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 rounded-xl transition-all cursor-pointer shadow-xs"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Sending OTP Master Token...
                  </>
                ) : (
                  <>
                    Send OTP Token
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              {/* Navigate Link */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateTo("/admin/login")}
                  className="inline-flex items-center gap-2 text-xs font-black text-[#012d1d] hover:underline uppercase tracking-wider group cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5] group-hover:-translate-x-0.5 transition-transform" />
                  Back to Security Login
                </button>
              </div>
            </form>
          ) : (
            /* Phase B: One Time Password verification form */
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-[#414844] uppercase tracking-wider block ml-1" htmlFor="admin-otp">
                  Enter 6-Digit Token Code
                </label>
                <div className="relative group">
                  <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#717973]" />
                  <input 
                    className="w-full h-12 pl-12 pr-4 bg-[#fbf9f4] border-2 border-[#c1c8c2] focus:border-[#1b4332] rounded-xl focus:outline-none transition-all text-center tracking-widest font-bold text-base placeholder:text-[#717973]/30 uppercase" 
                    id="admin-otp" 
                    placeholder="******" 
                    maxLength={6}
                    type="text"
                    required
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center text-2xs font-bold text-[#717973] uppercase tracking-wider px-1">
                <span>Didn't receive token code?</span>
                <button
                  type="button"
                  onClick={() => {
                    setNotification("New administrative master credential token dispatched.");
                    setTimeout(() => setNotification(null), 3000);
                  }}
                  className="text-[#012d1d] hover:underline"
                >
                  Resend OTP Code
                </button>
              </div>

              <button 
                type="submit"
                disabled={isVerifying}
                className="w-full h-12 bg-emerald-800 hover:bg-emerald-900 disabled:bg-[#a5d0b9] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 rounded-xl transition-all cursor-pointer shadow-xs"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Validating Security Layer...
                  </>
                ) : (
                  <>
                    Verify & Reset Security
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              {/* Navigate Link */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setOtpStep(false)}
                  className="inline-flex items-center gap-2 text-xs font-black text-[#012d1d] hover:underline uppercase tracking-wider group cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" />
                  Verify Alternative Email
                </button>
              </div>
            </form>
          )}

        </div>
      </main>

      {/* Highly polished footer */}
      <footer className="bg-white border-t border-[#c1c8c2]/50 py-6 mt-12 w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <div>
            <span className="text-xs font-bold text-[#012d1d]">Krishi Market Administrative Services</span>
            <p className="text-[10px] text-[#717973] mt-1 font-semibold">
              © 2026 Krishi Market Admin Portal. Secure Password Keystore Subsystem.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold text-[#717973] uppercase tracking-wider">
            <span className="cursor-pointer hover:text-[#012d1d]">Privacy Policy</span>
            <span className="cursor-pointer hover:text-[#012d1d]">Terms of Service</span>
            <span className="cursor-pointer hover:text-[#012d1d]">Security Audit</span>
            <span className="cursor-pointer hover:text-[#012d1d]" onClick={() => {
              setNotification("Help Desk: tech-ops@krishimarket.gov.in");
              setTimeout(() => setNotification(null), 4000);
            }}>Help Center</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
