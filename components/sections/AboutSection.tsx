"use client";

import { Button } from "@/components/ui/button";
import { Check, Award, Users, ThumbsUp } from "lucide-react";
import Image from "next/image";

export default function AboutSection() {
  const achievements = [
    { icon: Award, value: "25+", label: "Years in Business" },
    { icon: Users, value: "50,000+", label: "Happy Customers" },
    { icon: ThumbsUp, value: "98%", label: "Satisfaction Rate" },
  ];

  const benefits = [
    "Honest, upfront cash offers",
    "We buy any make, model, or condition",
    "Fast pickup – usually within 24–48 hours",
    "Free towing included",
    "No title? No problem in most cases",
    "Local, friendly Calgary team",
  ];

  return (
    <section className="py-24 bg-[oklch(0.18_0.05_278)] relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Real Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main Image */}
              <div className="col-span-2 relative h-80 rounded-2xl overflow-hidden neon-card">
                <Image
                  src="/junkcar1.jpeg"
                  alt="Junk car"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

                {/* Floating Badge */}
                <div className="absolute bottom-6 right-6 bg-[oklch(0.2_0.05_278)] text-white rounded-2xl neon-card p-6 z-20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <ThumbsUp className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">4.9/5</div>
                      <div className="text-sm text-white/70">
                        Customer Rating
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Images */}
              <div className="relative h-48 rounded-2xl overflow-hidden neon-card">
                <Image
                  src="/getPaidCash.jpg"
                  alt="Get paid cash"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-48 rounded-2xl overflow-hidden neon-card">
                <Image
                  src="/oldcar1.jpeg"
                  alt="Hand over keys"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <div>
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-semibold rounded-full mb-4">
                About Alberta Eagle
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Calgary’s Most Trusted Junk Car Removal Company
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-4">
                We pay cash for junk, scrap, broken, or unwanted vehicles
                anywhere in Calgary and the surrounding areas. Our process is
                quick, transparent and hassle‑free.
              </p>
              <p className="text-lg text-white/80 leading-relaxed">
                Call us and you’ll get a fair offer, free towing, and payment on
                the spot. No matter the make, model, or condition – we always
                pay.
              </p>
            </div>

            {/* Benefits List */}
            <div className="grid sm:grid-cols-2 gap-4 py-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-white/80 font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-3 gap-6 py-6 border-t border-b border-white/10">
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <achievement.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {achievement.value}
                  </div>
                  <div className="text-sm text-white/70 mt-1">
                    {achievement.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary text-black px-8 btn-sheen"
                onClick={() => (window.location.href = "tel:+15874336505")}
              >
                Call Now: 587‑433‑6505
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/20 hover:border-primary text-white"
                onClick={() => (window.location.href = "/#quote-form")}
              >
                Get A Free Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
