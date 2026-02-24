const metrics = [
  { value: '38–50%', label: 'Property Savings vs. Captive Programs' },
  { value: '$25K', label: 'AOP Deductible vs $100K+ Standard' },
  { value: '25 yrs', label: 'Habitational Expertise' },
  { value: '250+', label: 'Universities in GL Risk Database' },
];

export default function Metrics() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {metrics.map((metric, i) => (
            <div
              key={i}
              className={`text-center py-6 ${
                i < metrics.length - 1 ? 'md:border-r md:border-gray-100' : ''
              }`}
            >
              <p className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                {metric.value}
              </p>
              <p className="text-[13px] text-gray-400 mt-2 leading-relaxed max-w-[180px] mx-auto">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
