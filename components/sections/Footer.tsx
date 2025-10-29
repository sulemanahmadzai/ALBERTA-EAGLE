import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative">
        {/* Main Footer Content */}
        <div className="py-12 border-b border-gray-800">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-12 items-start">
            {/* Brand */}
            <div className="space-y-4 max-w-md">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">
                    <span className="text-primary">Alberta Eagle</span>
                  </h3>
                  <p className="text-xs text-gray-400">Junk Car Removal</p>
                </div>
              </Link>
              <p className="text-gray-400 leading-relaxed">
                Top cash offers, free towing, on‑the‑spot payment.
              </p>
            </div>
            {/* Contact & Hours */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold mb-6 relative inline-block">
                Get In Touch
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-primary"></span>
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Address</p>
                    <p className="text-sm text-gray-400">
                      123 Main Street
                      <br />
                      Los Angeles, CA 90001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Phone</p>
                    <a
                      href="tel:+15874336505"
                      className="text-sm text-gray-400 hover:text-primary transition-colors"
                    >
                      587-433-6505
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Email</p>
                    <a
                      href="mailto:info@autologic.com"
                      className="text-sm text-gray-400 hover:text-primary transition-colors"
                    >
                      info@autologic.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Hours</p>
                    <p className="text-sm text-gray-400">
                      Mon-Sat: 7AM - 7PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* CTA */}
            <div className="space-y-4 lg:justify-self-end text-left lg:text-right">
              <h3 className="text-lg font-bold mb-6 relative inline-block">
                Call For A Free Quote
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-primary"></span>
              </h3>
              <a
                href="tel:+15874336505"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-black font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-md"
              >
                587-433-6505
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}

        {/* Bottom Bar */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>© 2025 Alberta Eagle Junk Car Removal. All rights reserved.</p>
            <div className="flex gap-6"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
