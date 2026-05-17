"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    icon: "🔍",
    title: "Free Inspection",
    description:
      "Our certified technician visits your property, identifies pest hotspots, and assesses the level of infestation — completely free of charge.",
    duration: "30–45 minutes",
    color: "bg-blue-500",
  },
  {
    number: "02",
    icon: "📋",
    title: "Treatment Plan",
    description:
      "We create a customized treatment plan based on your property type, pest severity, and your preferences (chemical vs. eco-friendly).",
    duration: "Same day",
    color: "bg-indigo-500",
  },
  {
    number: "03",
    icon: "⚗️",
    title: "Professional Treatment",
    description:
      "Our licensed technicians apply WHO-approved, child & pet safe chemicals using professional equipment. Most treatments take 2–4 hours.",
    duration: "2–6 hours",
    color: "bg-green-500",
  },
  {
    number: "04",
    icon: "✅",
    title: "Follow-up Visit",
    description:
      "We return within 30 days to verify the treatment was effective and provide additional treatment if any pests remain — covered under warranty.",
    duration: "Within 30 days",
    color: "bg-emerald-600",
  },
];

export default function TreatmentProcess() {
  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#1e3a5f]">
            Our 4-Step Treatment Process
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            From inspection to follow-up — we ensure complete pest elimination with a transparent, hassle-free
            process.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: "easeOut" as const,
                }}
                className="flex flex-col items-center text-center"
              >
                {/* Icon circle */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15 + 0.2,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center text-3xl shadow-lg mb-4 bg-white border-4 border-gray-100`}
                >
                  <span className="text-3xl">{step.icon}</span>
                </motion.div>

                {/* Step number */}
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Step {step.number}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">{step.title}</h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{step.description}</p>

                {/* Duration badge */}
                <span className="inline-flex items-center gap-1 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {step.duration}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mt-14 text-center"
        >
          <a
            href="https://wa.me/919876543210?text=Hi%20ShieldPest%2C%20I%27d%20like%20to%20book%20a%20free%20inspection."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg shadow-green-500/30"
          >
            Book Free Inspection Now
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
