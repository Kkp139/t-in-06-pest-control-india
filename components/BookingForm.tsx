"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const pestOptions = [
  "Cockroach",
  "Termite",
  "Bed Bugs",
  "Mosquito",
  "Rats / Rodents",
  "Ants",
  "Other",
];

const cities = ["Mumbai", "Bangalore", "Hyderabad", "Pune", "Chennai", "Other"];

interface FormData {
  name: string;
  phone: string;
  city: string;
  pests: string[];
  propertyType: string;
  date: string;
}

export default function BookingForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    city: "",
    pests: [],
    propertyType: "",
    date: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const togglePest = (pest: string) => {
    setForm((prev) => ({
      ...prev,
      pests: prev.pests.includes(pest)
        ? prev.pests.filter((p) => p !== pest)
        : [...prev.pests, pest],
    }));
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      `Hi ShieldPest! I'd like to book a pest control service.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `City: ${form.city}`,
      `Pest(s): ${form.pests.join(", ") || "Not specified"}`,
      `Property: ${form.propertyType}`,
      `Preferred Date: ${form.date || "Flexible"}`,
    ];
    return encodeURIComponent(lines.join("\n"));
  };

  const handleWhatsApp = () => {
    const msg = buildWhatsAppMessage();
    window.open(`https://wa.me/919876543210?text=${msg}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="booking" className="py-20 bg-[#1e3a5f]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-3xl font-black text-white mb-4">Booking Request Received!</h2>
            <p className="text-gray-300 mb-8">
              Our team will call you within 2 hours to confirm your appointment.
              For faster response, WhatsApp us directly.
            </p>
            <a
              href="https://wa.me/919876543210?text=Hi%20ShieldPest%2C%20I%20just%20submitted%20a%20booking%20request."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-full transition-colors"
            >
              Follow up on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-20 bg-[#1e3a5f]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-10"
        >
          <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">Book Now</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
            Get a Free Inspection
          </h2>
          <p className="mt-4 text-gray-300">
            Fill in the details below. Our team will call you within 2 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
          className="bg-white rounded-3xl p-8 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Rahul Sharma"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 transition-all"
                />
              </div>
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                City <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 transition-all bg-white"
              >
                <option value="">Select your city</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Pest types */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pest Type(s) <span className="text-gray-400 font-normal">(select all that apply)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {pestOptions.map((pest) => (
                  <button
                    key={pest}
                    type="button"
                    onClick={() => togglePest(pest)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                      form.pests.includes(pest)
                        ? "bg-[#1e3a5f] border-[#1e3a5f] text-white"
                        : "border-gray-200 text-gray-600 hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                    }`}
                  >
                    {pest}
                  </button>
                ))}
              </div>
            </div>

            {/* Property type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Property Type <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-3">
                {["Home / Flat", "Office", "Restaurant", "Warehouse", "Other"].map((type) => (
                  <label
                    key={type}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 cursor-pointer transition-all text-sm font-medium ${
                      form.propertyType === type
                        ? "bg-[#1e3a5f] border-[#1e3a5f] text-white"
                        : "border-gray-200 text-gray-600 hover:border-[#1e3a5f]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="propertyType"
                      value={type}
                      checked={form.propertyType === type}
                      onChange={() => setForm({ ...form, propertyType: type })}
                      className="sr-only"
                    />
                    {type}
                  </label>
                ))}
              </div>
            </div>

            {/* Preferred date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Preferred Date
              </label>
              <input
                type="date"
                value={form.date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 transition-all"
              />
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold text-sm py-3.5 px-6 rounded-2xl transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Book via WhatsApp (Faster)
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-bold text-sm py-3.5 px-6 rounded-2xl transition-colors"
              >
                Submit Request
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
