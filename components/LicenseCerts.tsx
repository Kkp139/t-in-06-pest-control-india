"use client";

import { motion } from "framer-motion";

const licenses = [
  {
    icon: "🏛️",
    title: "PCO License",
    number: "MH-PCO-2019-04872",
    issuer: "Maharashtra Government",
    description: "Pest Control Operator License issued by the Department of Agriculture, Maharashtra.",
    color: "bg-blue-50 border-blue-200",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    icon: "🇮🇳",
    title: "Ministry Certification",
    number: "CIB-REG-2020-1143",
    issuer: "Ministry of Agriculture, GOI",
    description: "Registered with Central Insecticides Board & Registration Committee, Government of India.",
    color: "bg-orange-50 border-orange-200",
    badgeColor: "bg-orange-100 text-orange-700",
  },
  {
    icon: "✅",
    title: "HACCP Compliance",
    number: "HACCP-2022-0089",
    issuer: "BIS / FSSAI",
    description: "Hazard Analysis Critical Control Point certification for commercial food industry pest control.",
    color: "bg-green-50 border-green-200",
    badgeColor: "bg-green-100 text-green-700",
  },
];

const trustBadges = [
  { icon: "🌍", label: "WHO Approved Chemicals" },
  { icon: "🔬", label: "Lab Tested Formulations" },
  { icon: "👨‍🔬", label: "Trained Technicians" },
  { icon: "📄", label: "MSDS Available" },
  { icon: "🏆", label: "10+ Years Experience" },
  { icon: "🔒", label: "Insured & Bonded" },
];

export default function LicenseCerts() {
  return (
    <section id="license" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Verified & Licensed</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#1e3a5f]">
            Government Licensed & Certified
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            ShieldPest holds all mandatory licenses and certifications required to operate as a professional pest
            control company in India.
          </p>
        </motion.div>

        {/* License cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {licenses.map((lic, index) => (
            <motion.div
              key={lic.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" as const }}
              className={`border-2 rounded-2xl p-6 ${lic.color}`}
            >
              <div className="text-4xl mb-3">{lic.icon}</div>
              <h3 className="font-bold text-[#1e3a5f] text-lg mb-1">{lic.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{lic.description}</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">License No:</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${lic.badgeColor}`}>
                    {lic.number}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Issued by:</span>
                  <span className="text-xs font-medium text-gray-700">{lic.issuer}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="bg-[#1e3a5f] rounded-3xl p-8"
        >
          <h3 className="text-center text-white font-bold text-xl mb-8">Why Trust ShieldPest?</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex flex-col items-center gap-2 text-center">
                <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-2xl">
                  {badge.icon}
                </div>
                <span className="text-gray-300 text-xs font-medium">{badge.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
