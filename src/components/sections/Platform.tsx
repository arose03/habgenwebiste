import { BarChart3, Shield, Wifi } from 'lucide-react';

const features = [
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: 'Predictive Property Scoring',
    description:
      'Proprietary rating engine analyzing construction type, DSCR, work order patterns, and catastrophe exposure.',
    image: 'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'Data analytics dashboard',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'University Risk Scoring',
    description:
      '250+ universities scored across 7 weighted risk dimensions for precise general liability pricing.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'University campus',
  },
  {
    icon: <Wifi className="w-5 h-5" />,
    title: 'Connected Risk Prevention',
    description:
      'Real-time freeze prevention, water leak detection, and environmental monitoring across every property.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80&auto=format&fit=crop',
    imageAlt: 'IoT sensor technology',
  },
];

export default function Platform() {
  return (
    <section className="py-20 md:py-28 bg-gray-50" id="platform">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[13px] font-semibold text-blue-600 uppercase tracking-wider mb-3">
            The Platform
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Intelligence at every layer
          </h2>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:shadow-gray-100/80 transition-shadow duration-300"
            >
              {/* Image */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-[17px] font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-[14px] text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
