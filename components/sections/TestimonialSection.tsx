"use client";

import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function TestimonialSection() {
  const testimonials = [
    {
      name: "Michael Rodriguez",
      role: "Tesla Model 3 Owner",
      rating: 5,
      text: "I've been bringing my Tesla here for the past year, and I couldn't be happier with the service. They're one of the few shops that truly understands electric vehicles. The technicians are knowledgeable, the prices are fair, and they always explain what needs to be done.",
      image: "MR",
      location: "San Francisco, CA",
    },
    {
      name: "Sarah Johnson",
      role: "Honda Accord Owner",
      rating: 5,
      text: "After a bad experience at another shop, I was skeptical about finding honest mechanics. This place changed my mind completely! They only recommended what was actually needed, saved me money, and had my car ready when promised. Highly recommend!",
      image: "SJ",
      location: "Austin, TX",
    },
    {
      name: "David Chen",
      role: "BMW 5 Series Owner",
      rating: 5,
      text: "Best auto shop in the area, hands down. They diagnosed an issue that two other shops missed, fixed it promptly, and charged a fair price. The waiting area is comfortable, and they kept me updated throughout the entire process. Will never go anywhere else.",
      image: "DC",
      location: "Seattle, WA",
    },
    {
      name: "Jennifer Martinez",
      role: "Toyota Camry Owner",
      rating: 5,
      text: "I'm not mechanically inclined, so I always worried about being taken advantage of. The team here takes time to explain everything in terms I can understand. They're patient, professional, and genuinely care about customer satisfaction. Thank you!",
      image: "JM",
      location: "Denver, CO",
    },
    {
      name: "Robert Thompson",
      role: "Ford F-150 Owner",
      rating: 5,
      text: "I've been a customer for over 10 years, and they've never let me down. From routine maintenance to major repairs, they handle everything with expertise. The staff is friendly, the shop is clean, and they stand behind their work. A+ service every time!",
      image: "RT",
      location: "Dallas, TX",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 checkered"></div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-semibold rounded-full mb-4">
            Top Rated On Google!
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Here's A Few Of Our Favorite Google Reviews…
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((t, index) => (
            <div
              key={index}
              className="rounded-2xl neon-card p-8 bg-[oklch(0.2_0.05_278)] text-white/90"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-black font-bold">
                  {t.image}
                </div>
                <div>
                  <div className="font-bold text-white">{t.name}</div>
                  <div className="text-sm text-white/70">{t.location}</div>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed">{t.text}</p>
              <a
                href="#"
                className="text-primary font-semibold mt-4 inline-block"
              >
                Read Review On Google
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
