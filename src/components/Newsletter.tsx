import React, { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-12 mb-20 font-sans">
      <div className="bg-primary-container rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative shadow-xl">
        {/* Background ambient lighting element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-950/40 rounded-full blur-3xl -mr-32 -mt-32" />

        <div className="z-10 flex-1 text-center md:text-left">
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-widest text-on-primary-container bg-primary-container/20 px-3 py-1 rounded-full mb-4">
            <Mail className="h-3 w-3" /> Community Newsletter
          </span>

          <h3 className="font-serif text-2xl md:text-4xl text-emerald-100 font-bold mb-4 leading-tight">
            Direct From Our Fields To Your Table
          </h3>
          <p className="text-on-primary-container text-sm md:text-base mb-8 max-w-lg leading-relaxed">
            Get weekly updates on seasonal harvests and meet your local farmers. Join 10,000+ conscious consumers.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-4 bg-primary/20 backdrop-blur-sm border border-emerald-500/30 rounded-xl max-w-md inline-flex items-center gap-3 text-emerald-200 font-semibold text-sm"
            >
              <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0" />
              <span>We've added your email. Welcome to Krishi Market!</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto md:mx-0">
              <input
                className="flex-1 px-5 py-3.5 rounded-xl bg-cream-lowest/15 border border-primary-fixed/30 text-cream-lowest placeholder:text-on-primary-container/60 focus:ring-2 focus:ring-emerald-400 outline-none text-sm"
                placeholder="Your email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-secondary-fixed text-on-secondary-fixed font-bold rounded-xl whitespace-nowrap active:scale-95 transition-transform hover:bg-secondary-container text-xs uppercase tracking-wider cursor-pointer shadow-md"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Decorative graphic photo from design */}
        <div className="flex-1 hidden lg:block z-10">
          <img
            className="w-full rounded-2xl shadow-2xl object-cover aspect-[4/3] rotate-1 hover:rotate-0 transition-transform duration-500"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOo2595kWyf7iSobIuAxId5ous1ZEj-Fht6o2A0oe6EZKi-Hxtw6uId-xqv9WXQbDlZ8eIfGXRejgeq0zL4C2TmiVf3RwctqxiFW6yGRsf7ei_9opV1u-F1SSv4V9GjfiQxt51V49C8cvX5yutFph7UbpSg5JDXLenGBEZrItWmlu5EtpVCppnqKvSA3F1XQyx_fbNYPTrdNaoAl0FGwGRF6d4J3DbTX1hM8izZtjirNiO8agYvtuUYGl7Q5qoVg1YMhcmD0STDeZt"
            alt="Artistic healthy organic agricultural vegetable table"
          />
        </div>
      </div>
    </section>
  );
}
