"use client";

import { motion } from "framer-motion";

const pests = [
  {
    emoji: "🪳",
    name: "Cockroach",
    method: "Gel Bait + Spray Treatment",
    price: "₹999",
    duration: "2–3 hours",
    description: "Kitchen, bathroom & drain treatment. Odorless gel bait technology.",
    color: "bg-amber-50 border-amber-200",
    accent: "text-amber-600",
  },
  {
    emoji: "🐛",
    name: "Termite",
    method: "Drill & Inject / Bait System",
    price: "₹3,499",
    duration: "1–2 days",
    description: "Pre- and post-construction treatment. 5-year warranty available.",
    color: "bg-orange-50 border-orange-200",
    accent: "text-orange-600",
  },
  {
    emoji: "🛏️",
    name: "Bed Bugs",
    method: "Heat + Chemical Treatment",
    price: "₹1,999",
    duration: "4–6 hours",
    description: "Full mattress & furniture treatment. 3-month follow-up included.",
    color: "bg-red-50 border-red-200",
    accent: "text-red-600",
  },
  {
    emoji: "🦟",
    name: "Mosquito",
    method: "Fogging + Larvicide",
    price: "₹799",
    duration: "1–2 hours",
    description: "Indoor fogging + outdoor larvicide. Dengue & malaria prevention.",
    color: "bg-blue-50 border-blue-200",
    accent: "text-blue-600",
  },
  {
    emoji: "🐀",
    name: "Rats & Rodents",
    method: "Bait Stations + Trapping",
    price: "₹1,299",
    duration: "3–4 hours",
    description: "Humane trapping & rodent-proofing. Entry point sealing.",
    color: "bg-gray-50 border-gray-200",
    accent: "text-gray-600",
  },
  {
    emoji: "🐜",
    name: "Ants",
    method: "Gel Bait + Perimeter Spray",
    price: "₹699",
    duration: "1–2 hours",
    description: "Colony elimination at root. Kitchen & garden treatment.",
    color: "bg-yellow-50 border-yellow-200",
    accent: "text-yellow-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function PestTypes() {
  return (
    <section id="pest-types" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#1e3a5f]">
            Pest Control for Every Problem
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We treat all common household and commercial pests using WHO-approved chemicals that are safe for your
            family.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {pests.map((pest) => (
            <motion.div
              key={pest.name}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className={`border-2 rounded-2xl p-6 cursor-default ${pest.color} hover:shadow-lg transition-shadow`}
            >
              {/* Icon */}
              <div className="text-5xl mb-4">{pest.emoji}</div>

              {/* Name */}
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-1">{pest.name} Control</h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">{pest.description}</p>

              {/* Method */}
              <div className="mb-4">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Method</span>
                <p className={`font-semibold text-sm mt-1 ${pest.accent}`}>{pest.method}</p>
              </div>

              {/* Price & Duration */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div>
                  <span className="text-xs text-gray-500">Starting from</span>
                  <p className="text-2xl font-black text-[#1e3a5f]">{pest.price}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-500">Duration</span>
                  <p className="font-semibold text-gray-700 text-sm">{pest.duration}</p>
                </div>
              </div>

              {/* Book CTA */}
              <a
                href={`https://wa.me/919876543210?text=Hi%20ShieldPest%2C%20I%20need%20${encodeURIComponent(pest.name)}%20treatment.`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block text-center bg-[#1e3a5f] hover:bg-[#162d4a] text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors"
              >
                Book {pest.name} Treatment
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
