"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Is the treatment safe for children and pets?",
    answer:
      "Yes, all chemicals we use are WHO-approved and CIB&RC registered, specifically formulated to be safe for children (above 6 months) and common pets like dogs, cats, and birds. We recommend keeping children and pets away from the treated area for 2–4 hours as a precaution. For aquariums, we advise covering them with a wet cloth during treatment. Our technician will brief you on all safety precautions before starting.",
  },
  {
    question: "How long does the treatment take?",
    answer:
      "Treatment duration depends on the type of pest and size of your property. Cockroach gel bait treatment: 1–2 hours. Mosquito fogging: 1–2 hours. Bed bug treatment: 4–6 hours. Termite drill & inject: 1–2 days. Rat control: 3–4 hours. Our technician will give you an accurate time estimate after the free inspection.",
  },
  {
    question: "Do I need to leave my home during treatment?",
    answer:
      "For most treatments (cockroach gel, ant bait, termite), you do NOT need to vacate your home. You only need to stay in another room. For mosquito fogging or chemical spray treatments, we recommend stepping out for 2 hours. Bed bug heat treatment may require you to be outside for 4–6 hours. We will always inform you in advance about any requirements.",
  },
  {
    question: "What if pests come back after treatment?",
    answer:
      "All our treatments come with a re-treatment warranty. If pests return within the warranty period (30 days for one-time treatments, 60 days for annual plans), we will retreat at no additional cost. For termite treatment, we offer a 5-year warranty. Annual plan subscribers get unlimited re-treatments throughout the year. Just call us or WhatsApp and we will schedule a revisit promptly.",
  },
  {
    question: "How often should pest control be done?",
    answer:
      "For general prevention: every 3–4 months. For active infestations: immediate treatment followed by a follow-up in 30 days. For commercial kitchens and restaurants: monthly treatment is recommended. In monsoon season (June–September), monthly mosquito treatment is highly recommended. Our Annual Plans are designed around these optimal frequencies to keep your property year-round pest-free.",
  },
  {
    question: "Do you treat termites with chemical or bait system?",
    answer:
      "We offer both methods based on your situation. Chemical drill-and-inject is ideal for active infestations — it creates a chemical barrier in the soil and walls. Bait system (Termidor or similar) is preferred for eco-sensitive properties or when drilling is not feasible — termites carry the bait back to the colony and eliminate it at the source. During the free inspection, our technician will recommend the most effective method for your property.",
  },
  {
    question: "What is included in the annual contract?",
    answer:
      "Annual contracts include: scheduled treatment visits (2, 4, or 12 per year depending on plan), free inspection before each visit, re-treatment warranty, digital service reports after each visit, priority scheduling, and dedicated customer support. Premium plan subscribers also get 24/7 emergency response, annual pest audit report, and HACCP compliance certificate (for commercial properties).",
  },
  {
    question: "Do you provide commercial pest control?",
    answer:
      "Yes! We specialize in commercial pest control for restaurants, hotels, offices, warehouses, hospitals, and schools. We provide HACCP-compliant treatments with full documentation required for food safety audits. Our commercial plans include monthly or bi-monthly visits, digital service records, pest trend analysis, and staff training on pest prevention. Contact us for a customized commercial quote.",
  },
];

function FAQItem({ faq, index }: { faq: { question: string; answer: string }; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" as const }}
      className="border border-gray-200 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 bg-white hover:bg-gray-50 text-left transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-[#1e3a5f] text-sm sm:text-base">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 w-6 h-6 bg-[#1e3a5f] rounded-full flex items-center justify-center"
        >
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
          >
            <div className="px-6 pb-5 bg-gray-50 border-t border-gray-100">
              <p className="text-gray-700 text-sm leading-relaxed pt-4">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Common Questions</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#1e3a5f]">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600">
            Everything you need to know about our pest control services.
          </p>
        </motion.div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mt-12 text-center bg-green-50 border border-green-200 rounded-2xl p-8"
        >
          <p className="text-gray-700 font-medium mb-4">Still have questions? Chat with us instantly.</p>
          <a
            href="https://wa.me/919876543210?text=Hi%20ShieldPest%2C%20I%20have%20a%20question%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-full transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Ask on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
