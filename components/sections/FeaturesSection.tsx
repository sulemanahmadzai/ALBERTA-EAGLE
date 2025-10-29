"use client";

import {
  Clock,
  Shield,
  DollarSign,
  Award,
  Wrench,
  HeartHandshake,
} from "lucide-react";
import { motion } from "framer-motion";
import CarBadge from "@/components/svg/CarBadge";
import MoneyBill from "@/components/svg/MoneyBill";
import Image from "next/image";

export default function FeaturesSection() {
  const features = [
    {
      icon: DollarSign,
      title: "Instant Offers",
      description:
        "Tell us about your vehicle and get a cash offer within minutes.",
      color: "bg-primary",
      bgColor: "bg-orange-50",
    },
    {
      icon: Clock,
      title: "Fast Pick‑Up",
      description:
        "We arrange pick‑up within 24–48 hours – at your convenience.",
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: Shield,
      title: "Free Towing",
      description:
        "No hidden fees. We handle the tow and the paperwork – free.",
      color: "bg-green-500",
      bgColor: "bg-green-50",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 checkered"></div>
      <motion.div
        aria-hidden
        className="absolute -left-24 -top-12 opacity-60"
        initial={{ x: -60, rotate: -6 }}
        animate={{ x: [-60, -20, -60], rotate: [-6, -2, -6] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <CarBadge className="w-72 h-36 text-primary" />
      </motion.div>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          aria-hidden
          className="absolute text-secondary/90"
          style={{ right: `${10 + i * 8}%`, top: `${20 + (i % 3) * 14}%` }}
          initial={{ y: 8, rotate: 0, opacity: 0.0 }}
          animate={{
            y: [-8, 8, -8],
            rotate: [0, 8, -8, 0],
            opacity: [0.25, 0.7, 0.25],
          }}
          transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          <MoneyBill className="w-12 h-6" />
        </motion.div>
      ))}
      <div className="relative">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-semibold rounded-full mb-4">
              Why Choose Alberta Eagle?
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Cash For Cars, The Easy Way
            </h2>
            <p className="text-lg text-white/80">
              Simple process, great prices, friendly team.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="group relative rounded-2xl p-8 neon-card hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden bg-[oklch(0.2_0.05_278)] text-white/90"
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
              >
                {/* Hover Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative">
                  {/* Icon */}
                  <div
                    className={`inline-flex w-16 h-16 rounded-xl items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon
                      className="w-8 h-8"
                      style={{
                        color:
                          feature.color === "bg-primary"
                            ? "hsl(var(--primary))"
                            : feature.color === "bg-blue-500"
                            ? "#3b82f6"
                            : feature.color === "bg-green-500"
                            ? "#22c55e"
                            : feature.color === "bg-purple-500"
                            ? "#a855f7"
                            : feature.color === "bg-indigo-500"
                            ? "#6366f1"
                            : "#ec4899",
                      }}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Real photos strip */}
          <div className="mt-16 relative overflow-hidden rounded-xl ring-1 ring-white/10">
            <div className="marquee flex gap-6 py-3 px-6 bg-white/5">
              {[
                "/junkcar.jpeg",
                "/junkcar1.jpeg",
                "/oldcar1.jpeg",
                "/oldcar2.jpeg",
                "/car&key.jpeg",
              ].map((src, i) => (
                <div key={i} className="shrink-0 rounded-lg overflow-hidden">
                  <Image
                    src={src}
                    alt="Gallery"
                    width={280}
                    height={160}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <p className="text-gray-600 mb-4">
              Still have questions? Our team is here to help!
            </p>
            <a
              href="/contact"
              className="inline-flex items-center text-primary font-semibold hover:underline"
            >
              Contact Us Today
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
