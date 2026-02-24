const ratingItems = [
  { label: 'Base Rate', value: '$0.23', detail: '/ $100 TIV' },
  { label: 'Construction', value: '× 0.92', detail: 'Non-Combustible' },
  { label: 'DSCR Factor', value: '× 0.95', detail: '1.40x Coverage' },
  { label: 'CAT Loading', value: '× 1.12', detail: 'TX Hail Zone' },
];

const sensors = [
  { name: 'Pipe Temp', value: '47°F', status: 'Normal', ok: true },
  { name: 'Water Flow', value: '0.3 GPM', status: 'Normal', ok: true },
  { name: 'Humidity', value: '62%', status: 'Watch', ok: false },
];

export default function DataVisualization() {
  return (
    <section className="py-20 md:py-28 bg-[#0B1120] text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[13px] font-semibold text-blue-400 uppercase tracking-wider mb-3">
            Under the Hood
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            See how we price
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rating Engine */}
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <span className="text-[11px] text-white/30 font-mono ml-2">rating-engine.ts</span>
            </div>
            <div className="p-5 font-mono text-sm space-y-0">
              {ratingItems.map((item) => (
                <div key={item.label} className="flex justify-between items-center py-2.5 border-b border-white/[0.04] last:border-b-0">
                  <span className="text-white/40">{item.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-white font-medium">{item.value}</span>
                    <span className="text-white/20 text-xs">{item.detail}</span>
                  </div>
                </div>
              ))}
              <div className="pt-3 mt-1 border-t border-white/10 flex justify-between items-center">
                <span className="text-white/60 font-medium">Final Rate</span>
                <span className="text-blue-400 font-bold text-base">$0.226 / $100 TIV</span>
              </div>
            </div>
          </div>

          {/* IoT Monitor */}
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl overflow-hidden">
            <div className="px-5 py-3 border-b border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                </div>
                <span className="text-[11px] text-white/30 font-mono ml-2">sensor-feed</span>
              </div>
              <span className="text-[11px] text-green-400 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                LIVE
              </span>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {sensors.map((s) => (
                <div key={s.name} className="px-5 py-5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-white/30 font-mono uppercase tracking-wider">{s.name}</p>
                    <p className="text-2xl font-bold text-white font-mono mt-1">{s.value}</p>
                  </div>
                  <span className={`text-[12px] font-mono px-2.5 py-1 rounded-full ${
                    s.ok
                      ? 'bg-green-500/10 text-green-400'
                      : 'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
