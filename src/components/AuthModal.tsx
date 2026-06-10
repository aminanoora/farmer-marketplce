import React, { useState } from "react";
import { X, LogIn, UserPlus, Mail, Lock, User, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (email: string, name: string) => void;
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [coopMember, setCoopMember] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (isSignUp && !name) {
      setError("Please enter your name.");
      return;
    }

    // Simulate successful signup/signin
    const userDisplayName = isSignUp ? name : email.split("@")[0];
    
    setSuccessMsg(isSignUp ? "Account created successfully!" : "Logged in successfully!");
    
    setTimeout(() => {
      onAuthSuccess(email, userDisplayName);
      setSuccessMsg(null);
      setEmail("");
      setName("");
      setPassword("");
      onClose();
    }, 1200);
  };

  const loadDemoAccount = (role: "buyer" | "farmer") => {
    if (role === "buyer") {
      setEmail("aminanoora002@gmail.com");
      setName("Amina Noora");
      setPassword("demo1234");
    } else {
      setEmail("ramesh.kumar@greenacres.org");
      setName("Ramesh Kumar");
      setPassword("farmer1234");
      setCoopMember(true);
    }
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 overflow-y-auto font-sans bg-black">
      {/* Immersive Deep Black Canvas */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black cursor-default"
      />

      {/* Futuristic Minimalist Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 15 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-md bg-black rounded-none sm:rounded-3xl p-6 sm:p-8 overflow-hidden z-10 border border-neutral-900 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
      >
        {/* Glow Accents */}
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-neutral-800 hover:border-neutral-700 bg-neutral-950 text-neutral-400 hover:text-white cursor-pointer transition-all active:scale-95 z-50"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Content Header */}
        <div className="space-y-2 mt-6 mb-8">
          <div className="flex items-center gap-2 text-emerald-500 font-mono text-[10px] tracking-widest uppercase font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Secure Agricultural Cooperative</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-white tracking-tight">
            {isSignUp ? "Create Growing Account" : "Access Krishi Portal"}
          </h2>
          <p className="text-xs text-neutral-400 leading-relaxed">
            {isSignUp 
              ? "Join your regional farmer-to-consumer ecosystem today." 
              : "Sign in to manage logistics, purchase baskets, and check disbursals."
            }
          </p>
        </div>

        {/* Content body */}
        <div className="space-y-6">
          {successMsg ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400 animate-pulse">
                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-white">{successMsg}</h4>
                <p className="text-xs text-neutral-400">Syncing credentials to marketplace...</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3.5 text-xs bg-red-950/40 text-red-400 border border-red-900/50 rounded-xl font-medium">
                  {error}
                </div>
              )}

              {/* Seamless Tab Sliders */}
              <div className="flex bg-neutral-950 p-1 rounded-xl border border-neutral-900">
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(false);
                    setError(null);
                  }}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    !isSignUp
                      ? "bg-neutral-900 text-white font-bold border border-neutral-800"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(true);
                    setError(null);
                  }}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    isSignUp
                      ? "bg-neutral-900 text-white font-bold border border-neutral-800"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Name for signup only */}
              {isSignUp && (
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">
                    Your Name
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-3.5 h-4 w-4 text-neutral-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-neutral-950 border border-neutral-900 rounded-xl text-xs text-white focus:border-emerald-500/50 focus:outline-none placeholder:text-neutral-600 transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 h-4 w-4 text-neutral-500" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-neutral-950 border border-neutral-900 rounded-xl text-xs text-white focus:border-emerald-500/50 focus:outline-none placeholder:text-neutral-600 transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 h-4 w-4 text-neutral-500" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-neutral-950 border border-neutral-900 rounded-xl text-xs text-white focus:border-emerald-500/50 focus:outline-none placeholder:text-neutral-600 transition-colors"
                  />
                </div>
              </div>

              {/* Bottom switches */}
              <div className="flex items-center justify-between pt-1 text-xs">
                {isSignUp ? (
                  <label className="flex items-center gap-2 cursor-pointer text-neutral-400 font-medium hover:text-white select-none">
                    <input
                      type="checkbox"
                      checked={coopMember}
                      onChange={(e) => setCoopMember(e.target.checked)}
                      className="h-4 w-4 bg-neutral-950 border border-neutral-900 rounded text-emerald-500 focus:ring-emerald-500 focus:ring-offset-black"
                    />
                    <span>Verify as Coop Supplier</span>
                  </label>
                ) : (
                  <label className="flex items-center gap-2 cursor-pointer text-neutral-400 font-medium hover:text-white select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 bg-neutral-950 border border-neutral-900 rounded text-emerald-500 focus:ring-emerald-500 focus:ring-offset-black"
                    />
                    <span>Keep me logged in</span>
                  </label>
                )}
                {!isSignUp && (
                  <button
                    type="button"
                    onClick={() => setError("Password reset link simulated and sent!")}
                    className="text-neutral-400 hover:text-emerald-400 hover:underline font-bold cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>

              {/* Main submit buttons */}
              <button
                type="submit"
                className="w-full py-4 bg-white hover:bg-neutral-150 text-black font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-lg active:scale-98"
              >
                {isSignUp ? "Register Supplier Profile" : "Authenticate Account"}
              </button>

              {/* Interactive Quick Demo Section */}
              <div className="border-t border-neutral-900 pt-5 space-y-3">
                <span className="block text-[9px] font-extrabold uppercase tracking-widest text-center text-neutral-500 font-mono">
                  Sandbox Testing Profiles
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => loadDemoAccount("buyer")}
                    className="px-3 py-2.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 rounded-xl text-[10px] font-bold text-white cursor-pointer text-center hover:border-neutral-800 transition-colors"
                  >
                    👥 Buyer Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => loadDemoAccount("farmer")}
                    className="px-3 py-2.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 rounded-xl text-[10px] font-bold text-white cursor-pointer text-center hover:border-neutral-800 transition-colors"
                  >
                    🚜 Farmer Coop
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
