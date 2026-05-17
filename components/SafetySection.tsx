"use client";

import { motion } from "framer-motion";

const safetyPoints = [
  {
    icon: "👶",
    title: "Child Safe",
    description: "All chemicals are tested and certified safe for children above 6 months old.",
  },
  {
    icon: "🐾",
    title: "Pet Safe",
    description: "Formulations safe for dogs, cats, birds, and fish tanks when used as directed.",
  },
  {
    icon: "🌿",
    title: "Eco-Friendly Options",
    description: "We offer organic and botanical treatment options on request.",
  },
  {
    icon: "🏠",
    title: "No Evacuation Needed",
    description: "Most treatments don't require you to leave home. Re-entry in just 2 hours.",
  },
  {
    icon: "🧪",
    title: "WHO-Approved Chemicals",
    description: "Only chemicals approved by World Health Organization and CIB&RC India.",
  },
  {
    icon: "📋",
    title: "MSDS Provided",
    description: "Material Safety Data Sheet provided for every chemical used on your property.",
  },
];

const certifications = [
  { label: "PCO Licensed", icon: "🛡️" },
  { label: "WHO Approved", icon: "🌍" },
  { label: "HACCP Compliant", icon: "✅" },
  { label: "CIB&RC Registered", icon: "🏛️" },
];

export default function SafetySection() {
  return (
    <section id="safety" className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Safety First</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#1e3a5f]">
            Child & Pet Safe Chemicals
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Your family&apos;s safety is our top priority. We use only government-approved, non-toxic formulations
            that eliminate pests without harming your loved ones.
          </p>
        </motion.div>

        {/* Certifications bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="flex flex-wrap justify-center gap-4 mb-14"
        >
          {certifications.map((cert) => (
            <div
              key={cert.label}
              className="flex items-center gap-2 bg-white border-2 border-green-200 text-green-700 font-bold text-sm px-5 py-3 rounded-full shadow-sm"
            >
              <span className="text-lg">{cert.icon}</span>
              {cert.label}
            </div>
          ))}
        </motion.div>

        {/* Safety points grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {safetyPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" as const }}
              className="bg-white border border-green-100 rounded-2xl p-6 flex gap-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl shrink-0">{point.icon}</div>
              <div>
                <h3 className="font-bold text-[#1e3a5f] text-lg mb-1">{point.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{point.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Before/After info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
            <h3 className="font-bold text-orange-700 text-lg mb-3 flex items-center gap-2">
              <span>⏳</span> Before Treatment
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-0.5">→</span>
                Cover or remove food items from countertops
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-0.5">→</span>
                Move aquariums away or cover with wet cloth
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-0.5">→</span>
                Keep children and pets in another room during treatment
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-0.5">→</span>
                Clear access to infested areas (kitchen cabinets, etc.)
              </li>
            </ul>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
            <h3 className="font-bold text-green-700 text-lg mb-3 flex items-center gap-2">
              <span>✅</span> After Treatment
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">→</span>
                Wait 2 hours before re-entering treated areas
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">→</span>
                Avoid mopping treated surfaces for 48 hours
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">→</span>
                Keep children away from sprayed areas for 4 hours
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">→</span>
                Dead pests may appear for 3–5 days — this is normal
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
