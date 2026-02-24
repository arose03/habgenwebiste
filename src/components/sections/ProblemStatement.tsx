import { ArrowRight } from 'lucide-react';

export default function ProblemStatement() {
  return (
    <section className="py-20 md:py-28 bg-white" id="coverage">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Photo */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80&auto=format&fit=crop"
              alt="Modern apartment building"
              className="w-full h-full object-cover"
            />
            {/* Overlay card */}
            <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Annual Work Orders</p>
                  <p className="text-2xl font-bold text-gray-900 mt-0.5">$2.3M</p>
                </div>
                <div className="h-10 w-px bg-gray-200" />
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">IoT Readings</p>
                  <p className="text-2xl font-bold text-gray-900 mt-0.5">847</p>
                </div>
                <div className="h-10 w-px bg-gray-200" />
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Risk Factors</p>
                  <p className="text-2xl font-bold text-gray-900 mt-0.5">12</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Text */}
          <div>
            <p className="text-[13px] font-semibold text-blue-600 uppercase tracking-wider mb-3">
              The Problem
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-5">
              Traditional insurers see buildings. We see the data inside them.
            </h2>
            <p className="text-gray-500 text-[16px] leading-relaxed mb-8">
              Legacy underwriting relies on static spreadsheets and annual reviews.
              HABGEN ingests real-time work orders, IoT sensor data, and predictive
              risk factors to underwrite with precision no one else can match.
            </p>

            <div className="space-y-4">
              {[
                'Real-time work order analytics across every property',
                'IoT sensors monitoring freeze risk, leaks, and humidity',
                'Predictive scoring across 12+ risk dimensions',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <p className="text-[15px] text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
