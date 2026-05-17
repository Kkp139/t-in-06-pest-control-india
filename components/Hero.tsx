"use client";

import { motion } from "framer-motion";

const WHATSAPP_URL =
  "https://wa.me/919876543210?text=Hi%20ShieldPest%2C%20I%20want%20to%20book%20a%20pest%20control%20service.";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const pestIcons = [
  { emoji: "🪳", label: "Cockroach", x: 10, y: 15 },
  { emoji: "🐀", label: "Rat", x: 80, y: 20 },
  { emoji: "🦟", label: "Mosquito", x: 20, y: 70 },
  { emoji: "🐜", label: "Ant", x: 75, y: 65 },
];

const stats = [
  { value: "10,000+", label: "Treatments Done" },
  { value: "Govt.", label: "Licensed" },
  { value: "Child &", label: "Pet Safe" },
  { value: "₹999", label: "Onwards" },
];

export default function Hero() {
  return (
    <section className="relative bg-[#1e3a5f] min-h-screen flex items-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Animated pest icons flying in and getting eliminated */}
      {pestIcons.map((pest, i) => (
        <motion.div
          key={pest.label}
          className="absolute text-3xl select-none pointer-events-none"
          style={{ left: `${pest.x}%`, top: `${pest.y}%` }}
          initial={{ opacity: 0, scale: 2, rotate: 0 }}
          animate={{
            opacity: [0, 0.3, 0.3, 0],
            scale: [2, 1, 1, 0],
            rotate: [0, -15, -15, -180],
          }}
          transition={{
            duration: 4,
            delay: i * 0.8,
            repeat: Infinity,
            repeatDelay: 6,
            ease: "easeOut" as const,
          }}
          aria-label={pest.label}
        >
          {pest.emoji}
        </motion.div>
      ))}

      {/* Elimination X marks */}
      {pestIcons.map((pest, i) => (
        <motion.div
          key={`x-${pest.label}`}
          className="absolute text-red-500 text-2xl font-black select-none pointer-events-none"
          style={{ left: `${pest.x}%`, top: `${pest.y}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0, 0, 1, 0],
            scale: [0, 0, 0, 1.5, 0],
          }}
          transition={{
            duration: 4,
            delay: i * 0.8 + 2.5,
            repeat: Infinity,
            repeatDelay: 6,
          }}
        >
          ✕
        </motion.div>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/40 text-green-400 text-sm font-semibold px-4 py-2 rounded-full">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
              Government Licensed Pest Control
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
          >
            Pest-Free Home{" "}
            <span className="text-green-400">Guaranteed</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl"
          >
            Professional cockroach, termite, bed bug & mosquito treatments for homes and offices in Mumbai,
            Bangalore & Hyderabad. Child-safe chemicals. Same-day service available.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg shadow-green-500/30"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Book Now on WhatsApp
            </a>
            <a
              href="#booking"
              className="flex items-center justify-center gap-2 border-2 border-white/30 text-white hover:border-white/70 hover:bg-white/10 font-bold text-lg px-8 py-4 rounded-full transition-all"
            >
              Get Free Inspection
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-green-400">{stat.value}</div>
                <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 0 960 0 720 40C480 80 240 80 0 40L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
