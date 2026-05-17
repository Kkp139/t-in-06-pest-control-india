"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "₹1,499",
    period: "/year",
    tagline: "Perfect for small homes",
    visits: "2 Visits/Year",
    pests: ["Cockroach", "Ants", "Mosquito"],
    coverage: "Up to 1,000 sq ft",
    warranty: "30-day re-treatment",
    extras: ["Phone support", "Digital reports"],
    popular: false,
    ctaColor: "bg-[#1e3a5f] hover:bg-[#162d4a]",
    borderColor: "border-gray-200",
  },
  {
    name: "Standard",
    price: "₹2,999",
    period: "/year",
    tagline: "Most popular for families",
    visits: "4 Visits/Year",
    pests: ["Cockroach", "Ants", "Mosquito", "Bed Bugs", "Rats"],
    coverage: "Up to 2,000 sq ft",
    warranty: "60-day re-treatment",
    extras: ["Priority support", "Digital reports", "Free inspection anytime"],
    popular: true,
    ctaColor: "bg-green-500 hover:bg-green-600",
    borderColor: "border-green-400",
  },
  {
    name: "Premium",
    price: "₹4,999",
    period: "/year",
    tagline: "Complete protection",
    visits: "Monthly Visits (12/yr)",
    pests: ["All Pests", "Termite", "Bed Bugs", "Rats", "Cockroach", "Mosquito"],
    coverage: "Up to 5,000 sq ft",
    warranty: "Unlimited re-treatments",
    extras: ["24/7 emergency call", "Digital reports", "Annual health audit", "HACCP certificate"],
    popular: false,
    ctaColor: "bg-[#1e3a5f] hover:bg-[#162d4a]",
    borderColor: "border-gray-200",
  },
];

export default function AnnualPlans() {
  return (
    <section id="plans" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Annual Contracts</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#1e3a5f]">
            Protect Your Home All Year
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Annual pest control plans save you money and keep your home pest-free year-round. All plans include
            re-treatment warranty.
          </p>
        </motion.div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" as const }}
              className={`relative rounded-3xl border-2 ${plan.borderColor} p-8 ${
                plan.popular ? "shadow-xl shadow-green-100 bg-white ring-2 ring-green-400" : "bg-gray-50"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-green-500 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                    ⭐ Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-1">{plan.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{plan.tagline}</p>

              {/* Price */}
              <div className="flex items-end gap-1 mb-6">
                <span className="text-4xl font-black text-[#1e3a5f]">{plan.price}</span>
                <span className="text-gray-500 text-sm pb-1">{plan.period}</span>
              </div>

              {/* Visits & Coverage */}
              <div className="flex gap-3 mb-6">
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {plan.visits}
                </span>
                <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {plan.coverage}
                </span>
              </div>

              {/* Pests covered */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Pests Covered</p>
                <div className="flex flex-wrap gap-2">
                  {plan.pests.map((pest) => (
                    <span key={pest} className="flex items-center gap-1 text-xs text-gray-700">
                      <svg className="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      {pest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Extras */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Includes</p>
                <ul className="space-y-1.5">
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {plan.warranty}
                  </li>
                  {plan.extras.map((extra) => (
                    <li key={extra} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {extra}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <a
                href={`https://wa.me/919876543210?text=Hi%20ShieldPest%2C%20I%27m%20interested%20in%20the%20${plan.name}%20annual%20plan.`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center text-white font-bold text-sm py-3.5 px-6 rounded-2xl transition-colors ${plan.ctaColor}`}
              >
                Get {plan.name} Plan
              </a>
            </motion.div>
          ))}
        </div>

        {/* Custom plan note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          Need a custom plan for a large property or restaurant?{" "}
          <a
            href="https://wa.me/919876543210?text=Hi%20ShieldPest%2C%20I%20need%20a%20custom%20pest%20control%20plan."
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 font-semibold hover:underline"
          >
            Contact us for a custom quote →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
