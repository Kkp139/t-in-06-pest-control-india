"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Priya Sharma",
    city: "Mumbai",
    treatment: "Cockroach Treatment",
    rating: 5,
    text: "We had a severe cockroach problem in our kitchen. ShieldPest sent a technician the very next day. The gel bait treatment was odorless and within a week the cockroaches completely disappeared. The team was professional and explained everything clearly. Highly recommended!",
    date: "2 weeks ago",
    avatar: "PS",
  },
  {
    name: "Rajesh Kumar",
    city: "Bangalore",
    treatment: "Termite Control",
    rating: 5,
    text: "Found termites in my wooden furniture and flooring. ShieldPest did a thorough inspection and treated the entire apartment. They used drill-and-inject method and gave a 5-year warranty. No more termite damage since the treatment. Great value for money!",
    date: "1 month ago",
    avatar: "RK",
  },
  {
    name: "Anitha Reddy",
    city: "Hyderabad",
    treatment: "Bed Bug Treatment",
    rating: 5,
    text: "Bed bugs are the worst! I couldn't sleep for weeks. ShieldPest did two rounds of treatment with heat and chemical, and completely eliminated the bed bugs. My 2-year-old was safe throughout — they used child-safe chemicals. Would definitely use them again.",
    date: "3 weeks ago",
    avatar: "AR",
  },
  {
    name: "Mohammed Irfan",
    city: "Mumbai",
    treatment: "Annual Plan — Standard",
    rating: 5,
    text: "Signed up for the annual plan and it's been worth every rupee. They come every 3 months and keep our 3BHK completely pest-free. The digital reports they provide are very professional. Our building society has now signed a contract with them too!",
    date: "2 months ago",
    avatar: "MI",
  },
  {
    name: "Sunita Patel",
    city: "Bangalore",
    treatment: "Mosquito Fogging",
    rating: 5,
    text: "After monsoon, the mosquito problem in our society garden was terrible. ShieldPest did fogging and larvicide treatment for the entire society. The results were visible from day 1. We now have a monthly contract with them. Professional and punctual team.",
    date: "5 weeks ago",
    avatar: "SP",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Customer Reviews</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#1e3a5f]">
            What Our Customers Say
          </h2>
          {/* Google Reviews aggregate */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <span className="font-bold text-gray-700">4.9</span>
            <span className="text-gray-500 text-sm">· 847 reviews on Google</span>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" as const }}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                    <p className="text-gray-500 text-xs">{review.city}</p>
                  </div>
                </div>
                {/* Google G */}
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              </div>

              {/* Rating */}
              <StarRating rating={review.rating} />

              {/* Treatment badge */}
              <span className="inline-block mt-2 mb-3 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                {review.treatment}
              </span>

              {/* Review text */}
              <p className="text-gray-700 text-sm leading-relaxed">{review.text}</p>

              {/* Date */}
              <p className="text-gray-400 text-xs mt-4">{review.date}</p>
            </motion.div>
          ))}
        </div>

        {/* Row 2 — 2 centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto lg:max-w-4xl lg:grid-cols-2">
          {reviews.slice(3).map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3, ease: "easeOut" as const }}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                    <p className="text-gray-500 text-xs">{review.city}</p>
                  </div>
                </div>
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
              </div>
              <StarRating rating={review.rating} />
              <span className="inline-block mt-2 mb-3 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                {review.treatment}
              </span>
              <p className="text-gray-700 text-sm leading-relaxed">{review.text}</p>
              <p className="text-gray-400 text-xs mt-4">{review.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
