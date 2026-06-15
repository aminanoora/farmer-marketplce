import { motion } from "motion/react";
import { Coins, Clock, Sprout } from "lucide-react";

export default function Impact() {
  const points = [
    {
      title: "30% Higher Earnings",
      desc: "By cutting out middlemen, farmers keep more of what they earn for their hard work.",
      icon: Coins,
      bgClass: "bg-[#ffdcc2]",
      textClass: "text-[#3d1e00]",
    },
    {
      title: "Under 24 Hours",
      desc: "Freshness guaranteed. We deliver from the soil to your doorstep in less than a day.",
      icon: Clock,
      bgClass: "bg-[#ffdbd0]",
      textClass: "text-[#77574d]",
    },
    {
      title: "Soil Restoration",
      desc: "Every purchase funds our local initiative to help farmers transition to regenerative practices.",
      icon: Sprout,
      bgClass: "bg-[#c1ecd4]",
      textClass: "text-[#012d1d]",
    },
  ];

  return (
    <section className="py-20 bg-white font-sans border-t border-b border-outline-variant/30">
      <div className="px-4 md:px-12 max-w-7xl mx-auto text-center">
        <span className="text-xs font-bold text-[#f78a00] uppercase tracking-widest bg-[#ffdcc2]/50 px-3.5 py-1.5 rounded-full inline-block mb-3">
          Our Vision and Impact
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary mb-12">
          Why Krishi Market Matters
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="p-6 flex flex-col items-center bg-[#fbf9f4] rounded-3xl border border-outline-variant/20 hover:border-outline/40 shadow-xs hover:shadow-md transition-all duration-300"
              >
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${point.bgClass} ${point.textClass}`}
                >
                  <Icon className="h-10 w-10 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-3">
                  {point.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed font-normal max-w-sm">
                  {point.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
