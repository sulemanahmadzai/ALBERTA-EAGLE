"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Clock,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Search,
  MessageCircle,
  PhoneCall,
} from "lucide-react";

export default function Header() {
  return (
    <div className="relative">
      {/* Header Middle + Navigation - Combined Sticky */}
      <div className="sticky top-0 z-50 bg-[oklch(0.14_0.05_278)]/90 backdrop-blur supports-[backdrop-filter]:bg-[oklch(0.14_0.05_278)/0.75] shadow-sm">
        {/* Header Middle */}
        <div className="py-5 border-b">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white leading-tight">
                    <span className="text-primary">ALBERTA EAGLE</span>
                    <p className="text-xs text-gray-400">Junk Car Removal</p>
                  </h1>
                </div>
              </Link>

              {/* Contact Info & CTA */}
              <div className="hidden lg:flex items-center gap-6">
                {/* Phone */}
                <div className="flex items-center gap-3 group">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <PhoneCall className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Call Us</p>
                    <a
                      href="tel:+15874336505"
                      className="text-lg font-bold text-white hover:text-primary transition-colors"
                    >
                      587-433-6505
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3 group">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">
                      Email Us
                    </p>
                    <a
                      href="mailto:info@autologic.com"
                      className="text-lg font-bold text-gray-900 hover:text-primary transition-colors"
                    >
                      info@autologic.com
                    </a>
                  </div>
                </div>

                {/* Book Now Button */}
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary neon-button btn-sheen text-black px-8 py-6 font-extrabold tracking-wide hover:opacity-90 transition-all hover:scale-105"
                  onClick={() => (window.location.href = "tel:+15874336505")}
                >
                  <PhoneCall className="w-5 h-5 mr-2" />
                  587-433-6505
                </Button>

                {/* Portfolio: no user auth/menu */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
