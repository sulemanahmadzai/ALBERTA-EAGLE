import { Settings } from "lucide-react";
import Image from "next/image";

export default function WorkProcessSection() {
  const steps = [
    { step: "1", title: "Call Us", src: "/call.png" },
    { step: "2", title: "Hand Over Keys", src: "/car&key.jpeg" },
    { step: "3", title: "Get Paid Cash", src: "/getPaidCash.jpg" },
  ];

  return (
    <section className="py-20 bg-[oklch(0.18_0.05_278)] angled-top">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-lg">
            Sell Your Car In 3 Simple Steps
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">How It Works</h2>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <div
              key={index}
              className="text-center bg-white/5 rounded-xl p-6 border border-white/10"
            >
              <div className="mb-6">
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                  <Image
                    src={item.src}
                    alt="Step visual"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/30 to-black/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Settings className="w-16 h-16 text-primary drop-shadow" />
                  </div>
                </div>
              </div>
              <div>
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary text-black rounded-full flex items-center justify-center text-xl font-extrabold mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="text-lg font-semibold text-white">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
