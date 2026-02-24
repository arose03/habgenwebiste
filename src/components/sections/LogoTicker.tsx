const items = [
  'Accelerant',
  'AM Best A-',
  '50+ Universities',
  '1,200+ Properties',
  'SEC Conference',
  'Big 12',
  'IoT Connected',
];

export default function LogoTicker() {
  return (
    <section className="border-b border-gray-100 bg-white py-5 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
      <div className="flex animate-ticker whitespace-nowrap">
        {[...items, ...items].map((name, i) => (
          <span
            key={i}
            className="flex-shrink-0 mx-8 text-[13px] font-medium text-gray-300 uppercase tracking-wider"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
