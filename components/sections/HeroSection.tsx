"use client";

import { Button } from "@/components/ui/button";
import { Calendar, Phone, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import CarBadge from "@/components/svg/CarBadge";
import MoneyBill from "@/components/svg/MoneyBill";
import Image from "next/image";

export default function HeroSection() {
  const [confettiKey, setConfettiKey] = useState(0);
  return (
    <section className="relative overflow-hidden min-h-[90vh] asphalt-bg">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/junkcar.jpeg')] bg-cover bg-center bg-no-repeat opacity-15 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>

      {/* Neon Accents */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/25 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative container mx-auto px-4 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Decorative Animated Car & Money */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute bottom-8 left-[-10%] opacity-70"
            initial={{ x: -200, y: 0 }}
            animate={{ x: [-200, 1200], y: [0, -6, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            {/* Neon underglow trail */}
            <div className="absolute left-10 -bottom-1 h-2 w-64 bg-gradient-to-r from-primary/70 to-transparent rounded-full blur-xl" />
            <CarBadge className="w-56 h-28 text-primary drop-shadow-[0_0_12px_theme(colors.primary.DEFAULT)]" />
          </motion.div>

          {/* Second car, opposite direction for depth */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute bottom-24 right-[-10%] opacity-50"
            initial={{ x: 200, y: 0 }}
            animate={{ x: [200, -1200], y: [0, -4, 0] }}
            transition={{
              duration: 32,
              repeat: Infinity,
              ease: "linear",
              delay: 4,
            }}
          >
            <div className="absolute right-10 -bottom-1 h-1.5 w-56 bg-gradient-to-l from-secondary/60 to-transparent rounded-full blur-lg" />
            <CarBadge className="w-48 h-24 text-secondary drop-shadow-[0_0_10px_theme(colors.secondary.DEFAULT)]" />
          </motion.div>

          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              aria-hidden
              key={i}
              className="pointer-events-none absolute text-secondary/90"
              style={{ left: `${10 + i * 12}%`, top: `${10 + (i % 3) * 12}%` }}
              initial={{ y: 10, rotate: 0, opacity: 0.0 }}
              animate={{
                y: [-10, 10, -10],
                rotate: [0, 10, -10, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 6 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
            >
              <MoneyBill className="w-10 h-6" />
            </motion.div>
          ))}

          {/* Real photos accents */}
          <motion.div
            className="absolute right-6 top-10 hidden lg:block rounded-xl overflow-hidden ring-1 ring-white/10"
            initial={{ rotate: 6, opacity: 0 }}
            animate={{ rotate: 6, opacity: 0.9 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Image
              src="/car&key.jpeg"
              alt="Cash for cars"
              width={220}
              height={140}
              priority
            />
          </motion.div>
          {/* Removed left overlay photo per request */}
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-primary border-2 border-gray-900 flex items-center justify-center"
                  >
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>
                ))}
              </div>
              <span className="text-sm text-gray-300 font-medium">
                Trusted by 5,000+ Happy Customers
              </span>
            </div>

            <div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
                Cash For Cars. Fast. Loud. Fair.
              </h1>
              <p className="text-xl text-gray-200 mt-6 leading-relaxed">
                We buy junk cars in Calgary & area. Instant quotes, free towing,
                cash on the spot. Built for car people, by car people.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Phone, text: "Get a Quote in Minutes" },
                { icon: MapPin, text: "Serving Calgary & Area" },
                { icon: Star, text: "Top Rated On Google" },
                { icon: Calendar, text: "7 Days A Week, 7AM - 7PM" },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-gray-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary neon-button btn-sheen text-black px-8 py-6 text-lg font-extrabold tracking-wide hover:opacity-90 transition-all"
                onClick={() => (window.location.href = "tel:+15874336505")}
              >
                <Phone className="w-5 h-5 mr-2" />
                587-433-6505
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary/50 text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold backdrop-blur-sm"
                onClick={() => (window.location.href = "/#quote-form")}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Free Quote
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-8 pt-6 border-t border-gray-700">
              {[
                { value: "25+", label: "Years Experience" },
                { value: "50K+", label: "Cars Serviced" },
                { value: "4.9★", label: "Customer Rating" },
              ].map((stat, idx) => (
                <div key={idx}>
                  <div className="text-3xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Quote Form Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Floating Card */}
              <div
                id="quote-form"
                className="rounded-2xl neon-card p-8 space-y-6 bg-[oklch(0.2_0.05_278)] text-white/90"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white">
                    Get A Free Quote
                  </h3>
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <select className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                      <option>Year</option>
                    </select>
                    <div className="relative">
                      <input
                        placeholder="Make & Model..."
                        className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/60 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60">
                        🔍
                      </span>
                    </div>
                  </div>
                  <select className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                    <option>Does The Engine Run?</option>
                  </select>
                  <select className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                    <option>Is There Any Body Damage?</option>
                  </select>
                  <Button
                    className="w-full bg-gradient-to-r from-primary to-secondary text-black py-6 text-lg font-extrabold btn-sheen"
                    onClick={() => setConfettiKey((k) => k + 1)}
                  >
                    Let’s Go →
                  </Button>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -z-10 -right-4 -bottom-4 w-full h-full bg-primary/20 rounded-2xl"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave - match next section background */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-16 fill-[oklch(0.18_0.05_278)]"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
        >
          <path d="M0,24 C240,48 480,48 720,24 C960,0 1200,0 1440,24 L1440,48 L0,48 Z"></path>
        </svg>
      </div>
      {/* Confetti Overlay */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 36 }).map((_, i) => {
          const delay = (i % 12) * 0.035;
          const left = (i * 17) % 100;
          const hue = 170 + ((i * 37) % 180);
          return (
            <motion.span
              key={`${confettiKey}-${i}`}
              initial={{ y: -20, opacity: 0, rotate: 0 }}
              animate={{ y: [0, 600], opacity: [1, 0], rotate: [0, 360] }}
              transition={{ duration: 1.15, ease: "easeIn", delay }}
              style={{
                position: "absolute",
                top: 0,
                left: `${left}%`,
                width: 8,
                height: 12,
                backgroundColor: `oklch(0.8 0.18 ${hue})`,
                borderRadius: 2,
                boxShadow: "0 0 8px rgba(0,0,0,0.25)",
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
