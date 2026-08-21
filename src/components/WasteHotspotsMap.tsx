import React, { useState } from 'react';
import {
  Map,
  Flame,
  Layers,
  ShieldAlert,
  BarChart,
  CheckCircle2,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { HotspotZone, Language } from '../types';
import { INITIAL_HOTSPOTS } from '../data/mockData';

interface WasteHotspotsMapProps {
  currentLang: Language;
}

export const WasteHotspotsMap: React.FC<WasteHotspotsMapProps> = ({ currentLang }) => {
  const [hotspots, setHotspots] = useState<HotspotZone[]>(INITIAL_HOTSPOTS);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotZone | null>(INITIAL_HOTSPOTS[0]);
  const [activeLayer, setActiveLayer] = useState<'all' | 'critical' | 'recycling'>('all');

  const filteredHotspots = hotspots.filter((h) => {
    if (activeLayer === 'critical') return h.intensity === 'critical';
    if (activeLayer === 'recycling') return h.recyclingEfficiencyPercent >= 85;
    return true;
  });

  return (
    <section id="hotspots" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800 mb-2">
              <Flame className="h-3.5 w-3.5 text-rose-600" />
              <span>Spatial Waste Heatmap &amp; High-Risk Density</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
              Citywide Waste Hotspot Mapping
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Visualizing high waste generation clusters, chronic overflow locations, illegal dumping vectors, and ward-by-ward recycling performance scores.
            </p>
          </div>

          {/* Layer Filter Buttons */}
          <div className="flex rounded-xl bg-white border border-slate-200 p-1 text-xs font-semibold shadow-xs">
            <button
              type="button"
              onClick={() => setActiveLayer('all')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeLayer === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Zones
            </button>
            <button
              type="button"
              onClick={() => setActiveLayer('critical')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeLayer === 'critical' ? 'bg-rose-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              High-Risk Hotspots
            </button>
            <button
              type="button"
              onClick={() => setActiveLayer('recycling')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeLayer === 'recycling' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Grade A Recycling Zones
            </button>
          </div>
        </div>

        {/* Interactive Heatmap Canvas & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* SVG City Heatmap Graphic */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-slate-950 p-5 shadow-lg relative overflow-hidden h-[460px]">
            {/* SVG Base map grid & contours */}
            <svg className="absolute inset-0 h-full w-full opacity-35" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hotspot-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#475569" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hotspot-grid)" />
              {/* Coastline / River curve */}
              <path d="M 0 60 Q 200 120 280 460" fill="none" stroke="#0ea5e9" strokeWidth="3" opacity="0.6" />
            </svg>

            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-lg bg-slate-900/90 px-3 py-1.5 text-xs text-slate-200 border border-slate-700 backdrop-blur-md">
              <Layers className="h-3.5 w-3.5 text-emerald-400" />
              <span className="font-semibold">Density Layer: Waste Generation / km²</span>
            </div>

            {/* Render Heatmap Radius Blobs */}
            {filteredHotspots.map((zone) => {
              const isSelected = selectedHotspot?.id === zone.id;
              const colorBg =
                zone.intensity === 'critical'
                  ? 'bg-rose-500/40 border-rose-500 text-rose-300'
                  : zone.intensity === 'high'
                  ? 'bg-amber-500/35 border-amber-500 text-amber-300'
                  : 'bg-emerald-500/30 border-emerald-500 text-emerald-300';

              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedHotspot(zone)}
                  style={{
                    left: `${zone.xPercent}%`,
                    top: `${zone.yPercent}%`,
                    width: `${zone.radius * 2}px`,
                    height: `${zone.radius * 2}px`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${colorBg} flex items-center justify-center cursor-pointer transition-all hover:scale-110 ${
                    isSelected ? 'ring-4 ring-white/60 scale-110 z-20' : ''
                  }`}
                >
                  <span className="text-[11px] font-black text-white drop-shadow-md">
                    {zone.grade}
                  </span>
                </button>
              );
            })}

            {/* Bottom Heatmap Gradient Bar */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between rounded-xl bg-slate-900/90 p-2.5 text-xs text-slate-300 border border-slate-700 backdrop-blur-md">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="text-slate-400">Heatmap Intensity:</span>
                <span className="h-2.5 w-16 rounded bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500" />
                <span className="text-emerald-400">Low</span>
                <span className="text-slate-400">→</span>
                <span className="text-rose-400 font-bold">Critical Overload</span>
              </div>
              <span className="text-[10px] text-slate-400">Click circle to inspect ward</span>
            </div>
          </div>

          {/* Right Side Ward Profile Card */}
          <div className="lg:col-span-4">
            {selectedHotspot ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
                <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-bold text-slate-500">{selectedHotspot.ward}</span>
                    <h3 className="text-lg font-bold text-slate-900">{selectedHotspot.name}</h3>
                  </div>
                  <span
                    className={`h-9 w-9 rounded-xl flex items-center justify-center text-sm font-black text-white ${
                      selectedHotspot.grade.startsWith('A')
                        ? 'bg-emerald-600'
                        : selectedHotspot.grade === 'B'
                        ? 'bg-amber-500'
                        : 'bg-rose-600'
                    }`}
                  >
                    {selectedHotspot.grade}
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-500">Primary Waste Stream:</span>
                    <strong className="text-slate-900">{selectedHotspot.wasteType}</strong>
                  </div>

                  <div className="flex justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-500">Weekly Generation:</span>
                    <strong className="text-slate-900">{selectedHotspot.weeklyGenerationTons} Tons/week</strong>
                  </div>

                  <div className="flex justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-500">Recycling Recovery Rate:</span>
                    <strong className="text-emerald-700 font-bold">
                      {selectedHotspot.recyclingEfficiencyPercent}%
                    </strong>
                  </div>

                  <div className="flex justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-500">Risk Intensity:</span>
                    <span
                      className={`font-bold capitalize ${
                        selectedHotspot.intensity === 'critical'
                          ? 'text-rose-600'
                          : selectedHotspot.intensity === 'high'
                          ? 'text-amber-600'
                          : 'text-emerald-600'
                      }`}
                    >
                      {selectedHotspot.intensity}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-950">
                  <strong className="block mb-1 font-bold">AI Prevention Action:</strong>
                  {selectedHotspot.intensity === 'critical'
                    ? 'Recommended 2 additional afternoon collection rounds and enforcement of organic commercial composting rules.'
                    : 'Maintain current smart collection cadence and reward local ward citizens for high separation compliance.'}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};
