import { MapPin, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="py-20 bg-[oklch(0.18_0.05_278)] angled-bottom">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-5xl font-bold text-white mb-8 text-center lg:text-left">
              Contact
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">
                    Serving Calgary, AB
                  </div>
                  <div className="text-gray-300">& Surrounding Areas</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-white">
                    403-473-6802
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-white mb-8 text-center lg:text-left">
              Hours
            </h2>
            <div className="grid grid-cols-2 gap-y-4 text-lg text-white/90">
              {[
                ["Sunday", "7:00 AM - 7:00 PM"],
                ["Monday", "7:00 AM - 7:00 PM"],
                ["Tuesday", "7:00 AM - 7:00 PM"],
                ["Wednesday", "7:00 AM - 7:00 PM"],
                ["Thursday", "7:00 AM - 7:00 PM"],
                ["Friday", "7:00 AM - 7:00 PM"],
                ["Saturday", "7:00 AM - 7:00 PM"],
              ].map(([day, hours]) => (
                <div key={day as string} className="contents">
                  <div className="font-semibold">{day}</div>
                  <div>{hours}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
