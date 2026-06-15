import React, { useState, useEffect } from "react";
import { 
  X, 
  Lock, 
  Mail, 
  User, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Shield, 
  ShoppingBasket, 
  Check, 
  Phone,
  Upload
} from "lucide-react";
import { motion } from "motion/react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (email: string, name: string, role?: "consumer" | "farmer") => void;
  initialModeIsSignUp?: boolean;
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, initialModeIsSignUp }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(initialModeIsSignUp ?? false);
  const [selectedRole, setSelectedRole] = useState<"consumer" | "farmer">("consumer");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Farmer specific states
  const [farmName, setFarmName] = useState("");
  const [cropCategory, setCropCategory] = useState("");
  const [farmSize, setFarmSize] = useState("");
  const [stateVal, setStateVal] = useState("");
  const [district, setDistrict] = useState("");
  const [village, setVillage] = useState("");
  const [govtId, setGovtId] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [certificateName, setCertificateName] = useState("");
  const [showFarmerPassword, setShowFarmerPassword] = useState(false);
  const [showFarmerConfirmPassword, setShowFarmerConfirmPassword] = useState(false);

  // OTP Verification States
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [resendTimer, setResendTimer] = useState(59);
  const [canResend, setCanResend] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpSuccess, setOtpSuccess] = useState<string | null>(null);
  const [isOtpSubmitting, setIsOtpSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSignUp(initialModeIsSignUp ?? false);
      setError(null);
      setSuccessMsg(null);
      setEmail("");
      setName("");
      setPhone("");
      setPassword("");
      setTermsAccepted(false);
      setFarmName("");
      setCropCategory("");
      setFarmSize("");
      setStateVal("");
      setDistrict("");
      setVillage("");
      setGovtId("");
      setConfirmPassword("");
      setCertificateName("");
      setIsVerifyingOtp(false);
      setOtp(Array(6).fill(""));
      setResendTimer(59);
      setCanResend(false);
      setOtpError(null);
      setOtpSuccess(null);
      setIsOtpSubmitting(false);
    }
  }, [isOpen, initialModeIsSignUp]);

  // Resend code timer countdown
  useEffect(() => {
    let interval: any;
    if (isVerifyingOtp && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isVerifyingOtp, resendTimer]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isSignUp) {
      if (!name) {
        setError("Please enter your full name.");
        return;
      }
      
      if (selectedRole === "farmer") {
        if (!phone) {
          setError("Please enter your phone number.");
          return;
        }
        if (!farmName) {
          setError("Please enter your farm name.");
          return;
        }
        if (!cropCategory) {
          setError("Please select a crop category.");
          return;
        }
        if (!farmSize) {
          setError("Please enter your farm size.");
          return;
        }
        if (!stateVal || !district || !village) {
          setError("Please complete all location fields.");
          return;
        }
        if (!govtId) {
          setError("Please enter your Aadhaar/KCC Govt ID Number.");
          return;
        }
        if (password.length < 6) {
          setError("Password must be at least 6 characters.");
          return;
        }
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          return;
        }
      } else {
        // Consumer checks
        if (!email) {
          setError("Please enter your email address.");
          return;
        }
        if (!phone) {
          setError("Please enter your phone number.");
          return;
        }
        if (password.length < 6) {
          setError("Password must be at least 6 characters.");
          return;
        }
      }

      if (!termsAccepted) {
        setError(selectedRole === "farmer" 
          ? "Please agree to the Farmer Terms & Conditions."
          : "Please agree to the Terms & Conditions and Privacy Policy."
        );
        return;
      }
    } else {
      // Sign in check
      if (!email) {
        setError("Please enter your email address.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
    }

    setIsSubmitting(true);
    const resolvedEmail = email || `${name.toLowerCase().replace(/\s+/g, "")}@krishimarket.com`;
    const userDisplayName = isSignUp ? name : resolvedEmail.split("@")[0];

    setTimeout(() => {
      setIsSubmitting(false);
      
      if (isSignUp) {
        setIsVerifyingOtp(true);
        setResendTimer(59);
        setCanResend(false);
        setOtp(Array(6).fill(""));
        setOtpError(null);
        setOtpSuccess(null);
      } else {
        setSuccessMsg("Logged in successfully!");
        setTimeout(() => {
          const isFarmer = resolvedEmail.toLowerCase().includes("farmer") || resolvedEmail.toLowerCase().includes("greenacres") || selectedRole === "farmer";
          onAuthSuccess(resolvedEmail, userDisplayName, isFarmer ? "farmer" : "consumer");
          setSuccessMsg(null);
          setEmail("");
          setName("");
          setPhone("");
          setPassword("");
          onClose();
        }, 1000);
      }
    }, 1200);
  };

  const handleOtpChange = (index: number, value: string) => {
    const cleanedValue = value.replace(/[^0-9]/g, "");
    if (cleanedValue.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = cleanedValue;
      setOtp(newOtp);

      if (cleanedValue && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`) as HTMLInputElement;
        if (nextInput) {
          nextInput.focus();
        }
      }
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        const prevInput = document.getElementById(`otp-${index - 1}`) as HTMLInputElement;
        if (prevInput) {
          prevInput.focus();
          const newOtp = [...otp];
          newOtp[index - 1] = "";
          setOtp(newOtp);
        }
      } else {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handleResendCode = () => {
    setCanResend(false);
    setResendTimer(59);
    setOtpSuccess("A fresh 6-digit verification code has been sent!");
    setTimeout(() => {
      setOtpSuccess(null);
    }, 4500);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError(null);
    setOtpSuccess(null);

    const enteredCode = otp.join("");
    if (enteredCode.length !== 6) {
      setOtpError("Please enter the complete 6-digit verification code.");
      return;
    }

    setIsOtpSubmitting(true);

    setTimeout(() => {
      setIsOtpSubmitting(false);
      setOtpSuccess("Email verified successfully! Activating account...");

      const resolvedEmail = email || `${name.toLowerCase().replace(/\s+/g, "")}@krishimarket.com`;
      const userDisplayName = name || resolvedEmail.split("@")[0];

      setTimeout(() => {
        setIsVerifyingOtp(false);
        setOtp(Array(6).fill(""));
        onAuthSuccess(resolvedEmail, userDisplayName, selectedRole);
        setEmail("");
        setName("");
        setPhone("");
        setPassword("");
        onClose();
      }, 1500);
    }, 1200);
  };

  const handleSocialLogin = (platform: string) => {
    setError(null);
    setEmail(`${platform.toLowerCase()}@krishimarket.com`);
    const demoName = platform === "Google" ? "Inder Singh" : "Arjun Roy";
    setName(demoName);
    setSuccessMsg(`Welcome, authenticated via ${platform}!`);

    setTimeout(() => {
      onAuthSuccess(`${platform.toLowerCase()}@krishimarket.com`, demoName, "consumer");
      setSuccessMsg(null);
      onClose();
    }, 1000);
  };

  const handleDemoFill = (role: "buyer" | "farmer") => {
    setError(null);
    if (role === "buyer") {
      setEmail("aminanoora002@gmail.com");
      setName("Amina Noora");
      setPhone("+91 98765 43210");
      setPassword("demo1234");
      setSelectedRole("consumer");
      setTermsAccepted(true);
    } else {
      setEmail("ramesh.kumar@greenacres.org");
      setName("Ramesh Kumar (Farmer)");
      setPhone("+91 99887 76655");
      setPassword("farmer1234");
      setSelectedRole("farmer");
      setTermsAccepted(true);
      setFarmName("Green Valley Estates");
      setCropCategory("organic");
      setFarmSize("15");
      setStateVal("Punjab");
      setDistrict("Ludhiana");
      setVillage("Khanna");
      setGovtId("1234-5678-9012");
      setConfirmPassword("farmer1234");
      setCertificateName("organic_certificate.pdf");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex overflow-hidden font-sans bg-white">
      {/* Immersive Layout containing left visual & right form templates */}
      <div className="flex w-full h-full relative">
        
        {/* Left Side: Visual Narrative (Interactive & responsive) */}
        <section className="hidden md:flex md:w-1/2 lg:w-3/5 bg-[#012d1d] relative overflow-hidden select-none p-12 flex-col justify-between">
          
          {/* Background Images based on Sign In or Sign Up state */}
          <div className="absolute inset-0 z-0">
            {isSignUp ? (
              <img 
                className="w-full h-full object-cover opacity-60 mix-blend-overlay transition-opacity duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwf1SCK_eQSyAdJTJ9GXOL0nI7Krnvb84mmq0coUd40Gi2L3KCE3h-piDt-xAumCgQIB93NAQ-DJKDQatG53-L0dDien5ghQG5S6ZtU4XSgXYjImNIbcPdfsY_EpNbdALlfJ_RxPyw0dRiOx3NdAEWL71YRXuq-0MLnwgpbmMH7GV0KPJhzXb_vZlXFS1h7_ng75ytlYUm2ilQ8mdKssd27Otsu-m3NEwa5IGzNbndzw7Adk3ZwisRXHj2uCXsE05H2ErX78VgDBU1" 
                alt="Krishi hills crops banner"
              />
            ) : (
              <img 
                className="w-full h-full object-cover opacity-80 mix-blend-overlay transition-opacity duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfGjp2AkM3luzwsfsq6-kCDvDF2AuhaXTMzM_vjAiPAr17627wVTHNFg83BjlYNaXEzvVFd7ZfLC9i7ZS9oU7bFqYPNq91txMLUsAm1wxnn-RjqyyCsVVyvOs8r7tXv0Le-qPlTp7BRIdKQsouNstVSS4k1zUtPhCH2nN_2LVbhcGD3ZkPPCi27Nv-GiI6HqRF_zYRxRSoKhL3pgLAz2Rn9zk52PVgt5mQpMk0uNk2yUNIWH7FGJBGPcaRHQE9Cqw0_I063t9LZDg2" 
                alt="Golden farm rows at sunrise"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/90 via-[#012d1d]/35 to-transparent" />
          </div>

          {/* Header Badge & Brand Info */}
          <div className="relative z-10 flex items-center gap-3">
            <span className="p-2 rounded-full bg-white/10 text-white backdrop-blur-md">
              <Shield className="h-6 w-6 text-emerald-100" />
            </span>
            <span className="font-serif text-2xl font-bold text-[#c1ecd4] tracking-tight">Krishi Market</span>
          </div>

          {/* Slogan narrative */}
          <div className="relative z-10 max-w-xl">
            {isSignUp ? (
              <>
                <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Rooted in Tradition, Growing with Tech.
                </h2>
                <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
                  Join a community of over 50,000 farmers and consumers building a transparent, sustainable food ecosystem. Your journey towards fresher produce and fairer prices starts here.
                </p>
              </>
            ) : (
              <>
                <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Direct Farm Harvest, Fresh and Unified.
                </h2>
                <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
                  Connecting the rural heartland with the urban kitchen. Experience a transparent, community-driven marketplace built on the earth's bounty.
                </p>
              </>
            )}
          </div>

          {/* Bottom quick stats */}
          <div className="relative z-10 flex gap-8 items-center text-[#c1ecd4]">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">100%</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-100/70 opacity-80">Verified Farmers</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              {isSignUp ? (
                <>
                  <span className="text-2xl font-bold text-white">Direct</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-100/70 opacity-80">Farm to Table</span>
                </>
              ) : (
                <>
                  <span className="text-2xl font-bold text-white">4.8 / 5</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-100/70 opacity-80">Farmer Rating</span>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Right Section: Form view (Interactive switcher) */}
        <section className="flex-1 flex flex-col bg-white px-6 sm:px-12 py-8 md:py-12 relative overflow-y-auto form-scrollbar">
          
          {/* Universal overlay close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full border border-neutral-200 hover:bg-neutral-50 text-neutral-500 hover:text-red-600 transition-all cursor-pointer z-50 active:scale-90"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="max-w-md mx-auto w-full my-auto py-4">
            
            {/* Small Mobile header shown on mobiles */}
            <div className="flex md:hidden items-center gap-2 mb-8 select-none">
              <span className="p-1.5 rounded-full bg-[#012d1d] text-white">
                <Shield className="h-5 w-5 text-emerald-200" />
              </span>
              <span className="font-serif text-lg font-bold text-[#012d1d]">Krishi Market</span>
            </div>

            {/* Main Header text depending on Sign In / Sign Up mode */}
            {!isVerifyingOtp && (
              <header className="mb-8">
                <h3 className="font-serif text-3xl font-extrabold text-[#012d1d] mb-1.5 leading-none">
                  {isSignUp ? (selectedRole === "farmer" ? "Create your Farmer Account" : "Create your account") : "Welcome Back"}
                </h3>
                <p className="text-xs text-neutral-500 font-medium font-sans">
                  {isSignUp 
                    ? "Welcome! Let's get you set up with the right tools."
                    : "Sign in to manage your harvests, basket orders, and direct links."
                  }
                </p>
              </header>
            )}

            {/* Dynamic visual feedback */}
            {successMsg ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#f0eee9] text-[#012d1d] flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="h-10 w-10 text-[#012d1d]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#012d1d]">{successMsg}</h4>
                  <p className="text-xs text-neutral-400 mt-1">Configuring regional agri platform parameters...</p>
                </div>
              </motion.div>
            ) : isVerifyingOtp ? (
              <div className="p-6 md:p-8 rounded-2xl flex flex-col items-center bg-[#fbf9f4] border border-neutral-200/60 shadow-xs relative z-10 animate-fade-in space-y-5">
                <div className="w-14 h-14 rounded-full bg-[#c1ecd4] text-[#012d1d] flex items-center justify-center shadow-xs">
                  <Mail className="h-6 w-6 stroke-[2]" />
                </div>
                <div className="text-center">
                  <h3 className="font-serif text-2xl font-extrabold text-[#012d1d] mb-1.5 leading-tight">
                    Verify Your Email
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed max-w-[320px]">
                    We've sent a 6-digit verification code to <span className="font-semibold text-[#012d1d] underline decoration-[#c1ecd4] decoration-2">{email || `${name.toLowerCase().replace(/\s+/g, "")}@krishimarket.com`}</span>. Please enter it below.
                  </p>
                </div>

                <form onSubmit={handleOtpSubmit} className="w-full space-y-5">
                  {otpError && (
                    <div className="p-3 bg-red-50 text-red-700 border border-red-100 rounded-xl text-xs font-semibold text-center">
                      {otpError}
                    </div>
                  )}
                  {otpSuccess && (
                    <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs font-semibold text-center">
                      {otpSuccess}
                    </div>
                  )}

                  {/* OTP Digit inputs */}
                  <div className="flex justify-between gap-1.5 md:gap-2">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        className="w-11 h-13 md:w-12 md:h-14 text-center text-xl font-bold bg-white border-2 border-neutral-200 focus:border-[#012d1d] rounded-xl transition-all focus:outline-none focus:ring-1 focus:ring-[#012d1d]"
                        autoFocus={index === 0}
                      />
                    ))}
                  </div>

                  <p className="text-[10px] font-semibold text-neutral-400 text-center">
                    💡 <span className="italic">Sandbox Tip: Enter any 6 digits (e.g. 123456) to verify.</span>
                  </p>

                  <button
                    type="submit"
                    disabled={isOtpSubmitting || otp.some(d => !d)}
                    className="w-full h-12 bg-[#012d1d] hover:bg-[#1b4332] text-white rounded-xl text-xs uppercase tracking-widest font-black active:scale-[0.98] transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed"
                  >
                    {isOtpSubmitting ? "Verifying..." : "Verify & Continue"}
                  </button>
                </form>

                <div className="text-center pt-2">
                  <p className="text-xs text-neutral-500 font-semibold">
                    Didn't receive the code?{" "}
                    <button
                      type="button"
                      disabled={!canResend}
                      onClick={handleResendCode}
                      className="text-[#012d1d] font-black hover:underline disabled:opacity-50 disabled:no-underline cursor-pointer"
                    >
                      {canResend ? "Resend code" : `Resend in 0:${resendTimer < 10 ? `0${resendTimer}` : resendTimer}`}
                    </button>
                  </p>
                </div>

                <div className="w-full border-t border-neutral-100 pt-4 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIsVerifyingOtp(false);
                      setOtp(Array(6).fill(""));
                    }}
                    className="text-xs font-bold text-neutral-500 hover:text-[#012d1d] transition-colors flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4 rotate-180" />
                    Back to Registration
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-3 bg-red-50 text-red-700 border border-red-100 rounded-xl text-xs font-semibold">
                    {error}
                  </div>
                )}

                {/* Role selection only on SignUp */}
                {isSignUp && (
                  <div className="space-y-2.5">
                    <label className="text-xs font-bold text-neutral-700 block">I am a...</label>
                    <div className="grid grid-cols-2 gap-3.5">
                      
                      {/* Consumer Option Card */}
                      <div 
                        onClick={() => setSelectedRole("consumer")}
                        className={`group relative border rounded-xl p-3.5 cursor-pointer transition-all duration-200 flex flex-col gap-1.5 select-none ${
                          selectedRole === "consumer"
                            ? "border-[#012d1d] bg-[#f0eee9]"
                            : "border-neutral-200 hover:border-[#012d1d] bg-white"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <ShoppingBasket className={`h-5 w-5 ${selectedRole === "consumer" ? "text-[#012d1d]" : "text-neutral-400"}`} />
                          {selectedRole === "consumer" && (
                            <Check className="h-4 w-4 text-[#012d1d]" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#012d1d]">Consumer</p>
                          <p className="text-[10px] text-neutral-500 leading-tight">Buying fresh crops</p>
                        </div>
                      </div>

                      {/* Farmer Option Card */}
                      <div 
                        onClick={() => setSelectedRole("farmer")}
                        className={`group relative border rounded-xl p-3.5 cursor-pointer transition-all duration-200 flex flex-col gap-1.5 select-none ${
                          selectedRole === "farmer"
                            ? "border-[#012d1d] bg-[#f0eee9]"
                            : "border-neutral-200 hover:border-[#012d1d] bg-white"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <User className={`h-5 w-5 ${selectedRole === "farmer" ? "text-[#012d1d]" : "text-neutral-400"}`} />
                          {selectedRole === "farmer" && (
                            <Check className="h-4 w-4 text-[#012d1d]" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#012d1d]">Farmer</p>
                          <p className="text-[10px] text-neutral-500 leading-tight">Selling farm produce</p>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* Input Fields container */}
                <div className="space-y-4">
                  {/* SIGN IN MODE */}
                  {!isSignUp && (
                    <div className="space-y-3.5">
                      {/* Email input field */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-neutral-600 mb-1 ml-0.5" htmlFor="email-signin">
                          Email or Phone Number
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Mail className="h-4.5 w-4.5 text-neutral-400" />
                          </span>
                          <input 
                            type="email" 
                            id="email-signin"
                            required
                            placeholder="name@farm.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-13 px-4 pl-11 rounded-xl border-2 border-neutral-100 bg-[#fbf9f4] text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Password input field */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-neutral-600 mb-1 ml-0.5" htmlFor="password-signin">
                          Password
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Lock className="h-4.5 w-4.5 text-neutral-400" />
                          </span>
                          <input 
                            type={showPassword ? "text" : "password"}
                            id="password-signin"
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full h-13 px-4 pl-11 pr-11 rounded-xl border-2 border-neutral-100 bg-[#fbf9f4] text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none transition-colors"
                          />
                          <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-4 flex items-center text-neutral-400 hover:text-[#012d1d] transition-colors cursor-pointer"
                          >
                            {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SIGN UP - CONSUMER ROLE */}
                  {isSignUp && selectedRole === "consumer" && (
                    <div className="space-y-3.5">
                      {/* Full Name field */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-neutral-600 mb-1 ml-0.5" htmlFor="fullname-consumer">
                          Full Name
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <User className="h-4.5 w-4.5 text-neutral-400" />
                          </span>
                          <input 
                            type="text" 
                            id="fullname-consumer"
                            required
                            placeholder="Enter your legal name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full h-13 px-4 pl-11 rounded-xl border-2 border-neutral-100 bg-[#fbf9f4] text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Email input field */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-neutral-600 mb-1 ml-0.5" htmlFor="email-consumer">
                          Email Address
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Mail className="h-4.5 w-4.5 text-neutral-400" />
                          </span>
                          <input 
                            type="email" 
                            id="email-consumer"
                            required
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-13 px-4 pl-11 rounded-xl border-2 border-neutral-100 bg-[#fbf9f4] text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Phone input field */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-neutral-600 mb-1 ml-0.5" htmlFor="phone-consumer">
                          Phone Number
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Phone className="h-4 w-4 text-neutral-400" />
                          </span>
                          <input 
                            type="text" 
                            id="phone-consumer"
                            required
                            placeholder="+91 00000 00000"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full h-13 px-4 pl-11 rounded-xl border-2 border-neutral-100 bg-[#fbf9f4] text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Password field */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-neutral-600 mb-1 ml-0.5" htmlFor="password-consumer">
                          Create Password
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Lock className="h-4.5 w-4.5 text-neutral-400" />
                          </span>
                          <input 
                            type={showPassword ? "text" : "password"}
                            id="password-consumer"
                            required
                            placeholder="Minimum 8 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full h-13 px-4 pl-11 pr-11 rounded-xl border-2 border-neutral-100 bg-[#fbf9f4] text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none transition-colors"
                          />
                          <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-4 flex items-center text-neutral-400 hover:text-[#012d1d] transition-colors cursor-pointer"
                          >
                            {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SIGN UP - FARMER ROLE */}
                  {isSignUp && selectedRole === "farmer" && (
                    <div className="space-y-6">
                      
                      {/* Step Status Indicator block */}
                      <div className="flex items-center justify-between pb-1 text-xs">
                        <span className="text-[10px] font-bold text-primary px-2.5 py-1 bg-primary-fixed rounded-full uppercase tracking-wider">
                          Farmer Account
                        </span>
                        <span className="text-xs text-outline font-medium">
                          Step 1 of 2: Basic Details
                        </span>
                      </div>

                      {/* 1. Personal Information */}
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold text-primary uppercase border-b border-outline-variant pb-1 flex items-center">
                          1. Personal Information
                        </h4>
                        
                        <div className="relative">
                          <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="fullname-farmer">
                            Full Name
                          </label>
                          <input 
                            type="text" 
                            id="fullname-farmer"
                            required
                            placeholder="Enter your full legal name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full h-11 px-3.5 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none focus:ring-0 transition-colors"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="email-farmer">
                              Email Address (Optional)
                            </label>
                            <input 
                              type="email" 
                              id="email-farmer"
                              placeholder="name@example.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full h-11 px-3.5 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none focus:ring-0 transition-colors"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="phone-farmer">
                              Phone Number
                            </label>
                            <div className="flex">
                              <span className="inline-flex items-center px-3.5 rounded-l-lg border-2 border-r-0 border-outline-variant bg-surface-container text-on-surface-variant text-xs font-semibold select-none">
                                +91
                              </span>
                              <input 
                                type="tel" 
                                id="phone-farmer"
                                required
                                placeholder="9876543210"
                                value={phone.startsWith("+91") ? phone.slice(4).trim() : phone}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setPhone(`+91 ${val}`);
                                }}
                                className="w-full h-11 px-3.5 rounded-r-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none focus:ring-0 transition-colors"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 2. Farm Details */}
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold text-primary uppercase border-b border-outline-variant pb-1">
                          2. Farm Details
                        </h4>
                        
                        <div className="relative">
                          <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="farm-name">
                            Farm Name
                          </label>
                          <input 
                            type="text" 
                            id="farm-name"
                            required
                            placeholder="e.g. Green Valley Estates"
                            value={farmName}
                            onChange={(e) => setFarmName(e.target.value)}
                            className="w-full h-11 px-3.5 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none focus:ring-0 transition-colors"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="crop-category">
                              Primary Crop Category
                            </label>
                            <select
                              id="crop-category"
                              required
                              value={cropCategory}
                              onChange={(e) => setCropCategory(e.target.value)}
                              className="w-full h-11 px-3 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-on-surface focus:border-primary focus:ring-0 transition-colors cursor-pointer"
                            >
                              <option value="" disabled>Select category</option>
                              <option value="grains">Grains</option>
                              <option value="fruits">Fruits</option>
                              <option value="vegetables">Vegetables</option>
                              <option value="dairy">Dairy</option>
                              <option value="organic">Organic Specialty</option>
                              <option value="spices">Spices & Herbs</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="farm-size">
                              Farm Size (Acres)
                            </label>
                            <input 
                              type="number" 
                              id="farm-size"
                              required
                              placeholder="Enter area in acres"
                              value={farmSize}
                              onChange={(e) => setFarmSize(e.target.value)}
                              className="w-full h-11 px-3.5 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none focus:ring-0 transition-colors"
                            />
                          </div>
                        </div>
                      </div>

                      {/* 3. Location */}
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold text-primary uppercase border-b border-outline-variant pb-1">
                          3. Location
                        </h4>
                        
                        <div className="grid grid-cols-3 gap-2.5">
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="state">
                              State
                            </label>
                            <input 
                              type="text" 
                              id="state"
                              required
                              placeholder="Punjab"
                              value={stateVal}
                              onChange={(e) => setStateVal(e.target.value)}
                              className="w-full h-10 px-2.5 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-850 placeholder:text-neutral-400 focus:border-[#012d1d]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="district">
                              District
                            </label>
                            <input 
                              type="text" 
                              id="district"
                              required
                              placeholder="Ludhiana"
                              value={district}
                              onChange={(e) => setDistrict(e.target.value)}
                              className="w-full h-10 px-2.5 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-855 placeholder:text-neutral-400 focus:border-[#012d1d]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="village">
                              Village/Tehsil
                            </label>
                            <input 
                              type="text" 
                              id="village"
                              required
                              placeholder="Khanna"
                              value={village}
                              onChange={(e) => setVillage(e.target.value)}
                              className="w-full h-10 px-2.5 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-855 placeholder:text-neutral-400 focus:border-[#012d1d]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* 4. Verification */}
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold text-primary uppercase border-b border-outline-variant pb-1">
                          4. Verification
                        </h4>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="id-number">
                              Govt ID Number (Aadhaar/KCC)
                            </label>
                            <input 
                              type="text" 
                              id="id-number"
                              required
                              placeholder="Enter 12-digit number"
                              value={govtId}
                              onChange={(e) => setGovtId(e.target.value)}
                              className="w-full h-11 px-3.5 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#012d1d] focus:outline-none focus:ring-0 transition-colors"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                              Upload Farm Certificate
                            </label>
                            <label className="flex items-center justify-center w-full h-11 px-3 border-2 border-dashed border-outline-variant hover:border-[#012d1d] rounded-lg bg-surface-bright cursor-pointer transition-colors group">
                              <Upload className="h-4 w-4 text-outline group-hover:text-[#012d1d] mr-2" />
                              <span className="text-xs text-outline group-hover:text-primary truncate max-w-[150px]">
                                {certificateName || "Choose File"}
                              </span>
                              <input 
                                type="file" 
                                className="hidden"
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    setCertificateName(e.target.files[0].name);
                                  }
                                }}
                              />
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* 5. Security */}
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold text-primary uppercase border-b border-outline-variant pb-1">
                          5. Security
                        </h4>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="password-farmer">
                              Create Password
                            </label>
                            <div className="relative">
                              <input 
                                type={showFarmerPassword ? "text" : "password"} 
                                id="password-farmer"
                                required
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full h-11 px-3.5 pr-11 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-850 focus:border-[#012d1d] focus:outline-none transition-colors"
                              />
                              <button 
                                type="button"
                                onClick={() => setShowFarmerPassword(!showFarmerPassword)}
                                className="absolute inset-y-0 right-3.5 flex items-center text-neutral-400 hover:text-[#012d1d] transition-colors cursor-pointer"
                              >
                                {showFarmerPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                              </button>
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant mb-1" htmlFor="confirm-password">
                              Confirm Password
                            </label>
                            <div className="relative">
                              <input 
                                type={showFarmerConfirmPassword ? "text" : "password"} 
                                id="confirm-password"
                                required
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full h-11 px-3.5 pr-11 rounded-lg border-2 border-outline-variant bg-surface-bright text-xs text-neutral-850 focus:border-[#012d1d] focus:outline-none transition-colors"
                              />
                              <button 
                                type="button"
                                onClick={() => setShowFarmerConfirmPassword(!showFarmerConfirmPassword)}
                                className="absolute inset-y-0 right-3.5 flex items-center text-neutral-400 hover:text-[#012d1d] transition-colors cursor-pointer"
                              >
                                {showFarmerConfirmPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  )}
                </div>

                {/* Sub-actions checklist params */}
                {isSignUp ? (
                  <div className="flex items-start gap-3 select-none">
                    <div className="pt-0.5">
                      <input 
                        type="checkbox" 
                        required
                        id="terms"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="w-4 h-4 rounded border-neutral-300 text-[#012d1d] focus:ring-[#012d1d] cursor-pointer"
                      />
                    </div>
                    {selectedRole === "farmer" ? (
                      <label htmlFor="terms" className="text-xs text-on-surface-variant leading-snug cursor-pointer">
                        I agree to the <span className="text-primary font-semibold hover:underline cursor-pointer">Farmer Terms & Conditions</span> and understand that my information will be verified before listing products.
                      </label>
                    ) : (
                      <label htmlFor="terms" className="text-xs text-on-surface-variant leading-snug cursor-pointer">
                        I agree to the <span className="text-primary font-semibold hover:underline cursor-pointer">Terms & Conditions</span> and <span className="text-primary font-semibold hover:underline cursor-pointer">Privacy Policy</span> of Krishi Market.
                      </label>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between py-1 text-xs">
                    <label className="flex items-center cursor-pointer group select-none">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded bg-[#fbf9f4] border-neutral-300 text-[#012d1d] focus:ring-[#012d1d] cursor-pointer"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <span className="ml-2 font-bold text-neutral-600 group-hover:text-[#012d1d] transition-colors">
                        Remember me
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setError("Enter a sandbox testing profile below to try out account capabilities.")}
                      className="font-bold text-[#5d4037] hover:text-[#012d1d] transition-colors underline decoration-dotted underline-offset-4 cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                {/* Submit trigger button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-13 bg-[#012d1d] hover:bg-[#1b4332] text-white rounded-xl text-xs uppercase tracking-widest font-bold active:scale-[0.98] transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:bg-neutral-300 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Processing details...</span>
                  ) : (
                    <>
                      <span>{isSignUp ? (selectedRole === "farmer" ? "Complete Registration" : "Create Account") : "Sign In"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                {/* Social Login Division (Only on Sign In page to match clean design) */}
                {!isSignUp && (
                  <>
                    <div className="relative flex items-center py-2">
                      <div className="flex-grow border-t border-neutral-100"></div>
                      <span className="flex-shrink mx-4 text-[9px] text-neutral-400 font-extrabold uppercase tracking-widest">
                        Or Continue With
                      </span>
                      <div className="flex-grow border-t border-neutral-100"></div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Google")}
                        className="flex items-center justify-center h-12 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors gap-2 text-xs font-bold text-neutral-700 cursor-pointer active:scale-95"
                      >
                        <span className="w-5 h-5 flex items-center justify-center bg-red-50 text-red-600 rounded-full text-[10px] font-bold">G</span>
                        Google
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSocialLogin("Facebook")}
                        className="flex items-center justify-center h-12 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors gap-2 text-xs font-bold text-neutral-700 cursor-pointer active:scale-95"
                      >
                        <span className="w-5 h-5 flex items-center justify-center bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold">F</span>
                        Facebook
                      </button>
                    </div>
                  </>
                )}

                {/* Co-op Demo sandbox shortcuts */}
                <div className="bg-[#f0eee9]/40 border border-neutral-200/50 p-3 rounded-xl space-y-2 text-center">
                  <p className="text-[9px] font-extrabold uppercase tracking-widest text-[#012d1d] font-mono">
                    Local Cooperative Demo Sandbox
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDemoFill("buyer")}
                      className="px-2 py-1.5 bg-white hover:bg-neutral-50 rounded-lg text-[10px] font-bold text-neutral-700 border border-neutral-200/60 cursor-pointer active:scale-95"
                    >
                      👥 Fill Buyer Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDemoFill("farmer")}
                      className="px-2 py-1.5 bg-white hover:bg-neutral-50 rounded-lg text-[10px] font-bold text-neutral-700 border border-neutral-200/60 cursor-pointer active:scale-95"
                    >
                      🚜 Fill Farmer Demo
                    </button>
                  </div>
                </div>

              </form>
            )}

            {/* Mode swapper links at footer */}
            {!isVerifyingOtp && (
              <div className="mt-8 text-center space-y-4">
                <p className="text-xs font-semibold text-neutral-600">
                  {isSignUp ? "Already have an account?" : "Don't have an account?"}
                  <button
                    type="button"
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-[#012d1d] font-black hover:underline underline-offset-4 ml-1.5 cursor-pointer"
                  >
                    {isSignUp ? "Sign In" : "Create an Account"}
                  </button>
                </p>

                {/* Secure Trust badges */}
                <footer className="pt-6 border-t border-neutral-100 flex justify-center gap-6 text-neutral-400 select-none">
                  <div className="flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-neutral-450" />
                    <span className="text-[9px] font-bold uppercase tracking-tight">Secure Data</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 text-neutral-450" />
                    <span className="text-[9px] font-bold uppercase tracking-tight">Certified Agri-Platform</span>
                  </div>
                </footer>
              </div>
            )}

          </div>
        </section>

      </div>
    </div>
  );
}
