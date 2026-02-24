const testimonials = [
  {
    quote:
      "HABGEN's data-driven approach saved us 42% on our student housing portfolio across 6 SEC campuses.",
    author: 'VP of Risk',
    company: 'National Student Housing Operator',
  },
  {
    quote:
      'Finally, an insurer that understands work order data is the real indicator of property health.',
    author: 'Director of Operations',
    company: 'Multifamily REIT',
  },
  {
    quote:
      'The IoT integration for freeze prevention alone prevented $2M in potential claims last winter.',
    author: 'Asset Manager',
    company: 'Texas Portfolio Owner',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-gray-50" id="about">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[13px] font-semibold text-blue-600 uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Trusted by operators who demand more
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 border border-gray-100"
            >
              <p className="text-[15px] text-gray-600 leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-5 border-t border-gray-50">
                <p className="text-[14px] font-semibold text-gray-900">
                  {t.author}
                </p>
                <p className="text-[13px] text-gray-400 mt-0.5">
                  {t.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
