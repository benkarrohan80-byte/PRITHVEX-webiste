import React, { useState, useEffect } from 'react';
import {
  Truck,
  MapPin,
  Clock,
  Radio,
  Compass,
  BatteryCharging,
  Thermometer,
  Wind,
  AlertTriangle,
  Calendar,
  CheckCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SmartBin, CollectionTruck, Language } from '../types';
import { INITIAL_SMART_BINS, INITIAL_COLLECTION_TRUCKS } from '../data/mockData';
import { translations } from '../data/translations';

interface LiveTrackingMapProps {
  currentLang: Language;
  onReportMissed: (location: string) => void;
}

export const LiveTrackingMap: React.FC<LiveTrackingMapProps> = ({
  currentLang,
  onReportMissed,
}) => {
  const t = translations[currentLang] || translations.en;

  const [bins, setBins] = useState<SmartBin[]>(INITIAL_SMART_BINS);
  const [trucks, setTrucks] = useState<CollectionTruck[]>(INITIAL_COLLECTION_TRUCKS);
  const [selectedBin, setSelectedBin] = useState<SmartBin | null>(INITIAL_SMART_BINS[0]);
  const [selectedTruck, setSelectedTruck] = useState<CollectionTruck | null>(INITIAL_COLLECTION_TRUCKS[0]);
  const [activeTab, setActiveTab] = useState<'map' | 'schedule' | 'missed'>('map');

  // Missed pickup form state
  const [missedAddress, setMissedAddress] = useState('');
  const [missedWard, setMissedWard] = useState('Ward 1 - Northern Harbor');
  const [missedSubmitted, setMissedSubmitted] = useState(false);

  // Live truck subtle jitter simulation to show live real-time GPS movement
  useEffect(() => {
    const interval = setInterval(() => {
      setTrucks((prev) =>
        prev.map((trk) => {
          const deltaX = (Math.random() - 0.48) * 1.2;
          const deltaY = (Math.random() - 0.5) * 1.2;
          const newX = Math.min(88, Math.max(12, trk.xPercent + deltaX));
          const newY = Math.min(88, Math.max(12, trk.yPercent + deltaY));
          return {
            ...trk,
            xPercent: newX,
            yPercent: newY,
            speedKmh: Math.max(14, Math.min(50, trk.speedKmh + Math.floor((Math.random() - 0.5) * 4))),
          };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMissedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!missedAddress) return;
    setMissedSubmitted(true);
    onReportMissed(`${missedWard}: ${missedAddress}`);
    setTimeout(() => {
      setMissedSubmitted(false);
      setMissedAddress('');
    }, 4000);
  };

  return (
    <section id="tracking" className="py-16 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 mb-2">
              <Radio className="h-3.5 w-3.5 text-sky-600 animate-pulse" />
              <span>Real-Time Fleet & Bin Telemetry</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
              {t.tracking.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              {t.tracking.subtitle}
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('map')}
              className={`px-3.5 py-1.5 rounded-lg transition ${
                activeTab === 'map' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Live Fleet Map
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className={`px-3.5 py-1.5 rounded-lg transition ${
                activeTab === 'schedule' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ward Schedules & ETA
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('missed')}
              className={`px-3.5 py-1.5 rounded-lg transition ${
                activeTab === 'missed' ? 'bg-white text-rose-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Report Missed Pickup
            </button>
          </div>
        </div>

        {activeTab === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Interactive Map Stage */}
            <div className="lg:col-span-8 space-y-4">
              <div className="relative h-[480px] w-full rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-xl">
                {/* SVG City Street Grid Map Background */}
                <svg className="absolute inset-0 h-full w-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" strokeWidth="0.8" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  {/* City Major Arterial Roads */}
                  <path d="M 0 140 Q 250 180 500 130 T 900 200" fill="none" stroke="#0ea5e9" strokeWidth="2.5" opacity="0.6" />
                  <path d="M 120 0 Q 180 240 160 500" fill="none" stroke="#10b981" strokeWidth="2" opacity="0.5" />
                  <path d="M 460 0 Q 420 220 540 500" fill="none" stroke="#8b5cf6" strokeWidth="2" opacity="0.5" />
                  <path d="M 0 380 Q 300 320 600 400 T 900 360" fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.5" />
                </svg>

                {/* Map Overlay Badges */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-lg bg-slate-900/90 px-3 py-1.5 text-xs text-slate-200 border border-slate-700 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-semibold">Live GPS Telemetry: 4 Trucks Active</span>
                </div>

                <div className="absolute top-4 right-4 z-10 flex gap-2">
                  <span className="rounded-lg bg-slate-900/90 px-2.5 py-1 text-[11px] font-medium text-slate-300 border border-slate-700">
                    Wards: 1, 2, 3, 4, 6
                  </span>
                </div>

                {/* Render Smart Bins */}
                {bins.map((bin) => {
                  const isSelected = selectedBin?.id === bin.id;
                  const isOverflow = bin.fillLevel > 80;
                  const isWarning = bin.fillLevel > 65 && bin.fillLevel <= 80;
                  const colorClass = isOverflow
                    ? 'bg-rose-500 ring-rose-400'
                    : isWarning
                    ? 'bg-amber-500 ring-amber-400'
                    : 'bg-emerald-500 ring-emerald-400';

                  return (
                    <button
                      key={bin.id}
                      type="button"
                      onClick={() => {
                        setSelectedBin(bin);
                        setSelectedTruck(null);
                      }}
                      style={{ left: `${bin.xPercent}%`, top: `${bin.yPercent}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer transition-transform hover:scale-125 ${
                        isSelected ? 'scale-125 z-30' : ''
                      }`}
                    >
                      <div
                        className={`relative flex h-7 w-7 items-center justify-center rounded-lg ${colorClass} text-white shadow-md ring-2`}
                      >
                        <TrashIcon className="h-4 w-4" />
                        {isOverflow && (
                          <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-rose-700 text-[8px] font-black animate-bounce">
                            !
                          </span>
                        )}
                      </div>
                      <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 hidden group-hover:block whitespace-nowrap rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-medium text-white shadow-md">
                        {bin.id} ({bin.fillLevel}%)
                      </span>
                    </button>
                  );
                })}

                {/* Render Collection Trucks */}
                {trucks.map((trk) => {
                  const isSelected = selectedTruck?.id === trk.id;
                  return (
                    <button
                      key={trk.id}
                      type="button"
                      onClick={() => {
                        setSelectedTruck(trk);
                        setSelectedBin(null);
                      }}
                      style={{ left: `${trk.xPercent}%`, top: `${trk.yPercent}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer transition-all duration-1000 ${
                        isSelected ? 'scale-125 z-30' : ''
                      }`}
                    >
                      <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-sky-500 text-slate-950 shadow-lg ring-3 ring-sky-300">
                        <Truck className="h-4 w-4 text-white" />
                        <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[8px] font-bold text-white">
                          ✓
                        </span>
                      </div>
                      <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 rounded bg-sky-950 px-1.5 py-0.5 text-[10px] font-bold text-sky-200 shadow-md whitespace-nowrap">
                        {trk.code}
                      </span>
                    </button>
                  );
                })}

                {/* Bottom Map Legend */}
                <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900/90 p-2.5 text-xs text-slate-300 border border-slate-700 backdrop-blur-md">
                  <div className="flex items-center gap-4 text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Bin &lt;65% (Normal)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Bin 65-80% (Warning)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Bin &gt;80% (Overflow)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-sky-500" /> Smart Truck
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400">Click any marker for IoT diagnostics</span>
                </div>
              </div>
            </div>

            {/* Right Column: Selected Entity Inspector */}
            <div className="lg:col-span-4 space-y-4">
              {selectedTruck && (
                <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-5 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-sky-200">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white">
                        <Truck className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{selectedTruck.code}</h4>
                        <span className="text-[11px] text-sky-800 font-semibold">{selectedTruck.status}</span>
                      </div>
                    </div>
                    <span className="rounded-full bg-sky-200 px-2.5 py-0.5 text-xs font-bold text-sky-900">
                      {selectedTruck.wardAssigned.split(' - ')[0]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-lg bg-white p-2.5 border border-sky-100">
                      <span className="text-slate-500 block">Driver:</span>
                      <strong className="text-slate-900 font-semibold">{selectedTruck.driverName}</strong>
                      <div className="flex items-center gap-1 text-[10px] text-slate-500 mt-1">
                        <Phone className="h-3 w-3" />
                        <span>{selectedTruck.phone}</span>
                      </div>
                    </div>

                    <div className="rounded-lg bg-white p-2.5 border border-sky-100">
                      <span className="text-slate-500 block">Current Capacity:</span>
                      <strong className="text-slate-900 font-semibold">
                        {selectedTruck.currentLoadPercent}% Full ({selectedTruck.capacityTons}T)
                      </strong>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
                        <div
                          className="bg-sky-600 h-1.5 rounded-full"
                          style={{ width: `${selectedTruck.currentLoadPercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="rounded-lg bg-white p-2.5 border border-sky-100">
                      <span className="text-slate-500 block">GPS Speed:</span>
                      <strong className="text-slate-900 font-semibold">{selectedTruck.speedKmh} km/h</strong>
                    </div>

                    <div className="rounded-lg bg-white p-2.5 border border-sky-100">
                      <span className="text-slate-500 block">CO₂ Saved:</span>
                      <strong className="text-emerald-700 font-semibold">+{selectedTruck.co2SavedTodayKg} kg</strong>
                    </div>
                  </div>

                  <div className="rounded-lg bg-white p-3 border border-sky-100 text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-slate-600 font-medium">Route Progress:</span>
                      <span className="font-bold text-sky-800">
                        {selectedTruck.routeStopsCompleted} / {selectedTruck.totalRouteStops} Stops Done
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{
                          width: `${(selectedTruck.routeStopsCompleted / selectedTruck.totalRouteStops) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {selectedBin && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{selectedBin.name}</span>
                        <span className="text-[10px] font-mono rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">
                          {selectedBin.id}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">{selectedBin.locationName}</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        selectedBin.fillLevel > 80
                          ? 'bg-rose-100 text-rose-800'
                          : selectedBin.fillLevel > 65
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {selectedBin.fillLevel}% Fill
                    </span>
                  </div>

                  {/* Bin fill visualizer */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-600 font-medium">
                      <span>Ultrasonic Fill Level</span>
                      <span>{selectedBin.fillLevel}% / 100%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5">
                      <div
                        className={`h-2.5 rounded-full ${
                          selectedBin.fillLevel > 80
                            ? 'bg-rose-600'
                            : selectedBin.fillLevel > 65
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${selectedBin.fillLevel}%` }}
                      />
                    </div>
                  </div>

                  {/* IoT Telemetry Metrics */}
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-lg bg-slate-50 p-2 border border-slate-100">
                      <Thermometer className="h-4 w-4 text-rose-500 mx-auto mb-1" />
                      <span className="text-[10px] text-slate-400 block">Temperature</span>
                      <strong className="text-slate-800">{selectedBin.temperatureC}°C</strong>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-2 border border-slate-100">
                      <BatteryCharging className="h-4 w-4 text-emerald-500 mx-auto mb-1" />
                      <span className="text-[10px] text-slate-400 block">IoT Battery</span>
                      <strong className="text-slate-800">{selectedBin.batteryLevel}%</strong>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-2 border border-slate-100">
                      <Wind className="h-4 w-4 text-sky-500 mx-auto mb-1" />
                      <span className="text-[10px] text-slate-400 block">Odor Index</span>
                      <strong className="text-slate-800">{selectedBin.odorIndex}</strong>
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-50 p-3 text-xs space-y-1.5 border border-slate-100">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Waste Type:</span>
                      <strong className="text-slate-900">{selectedBin.type}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Last Emptied:</span>
                      <span className="text-slate-700">{selectedBin.lastEmptied}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Est. Overflow in:</span>
                      <strong className="text-rose-600">{selectedBin.estimatedFullHours} hours</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-emerald-600" />
              <span>Ward-Wise Scheduled Pickup Windows & Real-Time ETA</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold rounded bg-emerald-100 text-emerald-800 px-2 py-0.5">
                    Ward 1 - Northern Harbor
                  </span>
                  <span className="text-xs font-bold text-emerald-600">On Schedule</span>
                </div>
                <p className="text-xs text-slate-600">
                  <strong>Daily Pickup Window:</strong> 06:30 AM - 08:30 AM &amp; 05:00 PM
                </p>
                <div className="rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span>Next Collection ETA:</span>
                    <strong className="text-slate-900">Today, 05:15 PM (in 28 mins)</strong>
                  </div>
                  <div className="flex justify-between mt-1 text-[11px] text-slate-500">
                    <span>Assigned Vehicle:</span>
                    <span>ECO-ALPHA-01 (Vikram R.)</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold rounded bg-sky-100 text-sky-800 px-2 py-0.5">
                    Ward 2 - Downtown Core
                  </span>
                  <span className="text-xs font-bold text-sky-600">Active Now</span>
                </div>
                <p className="text-xs text-slate-600">
                  <strong>Daily Pickup Window:</strong> 08:00 AM - 11:00 AM
                </p>
                <div className="rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span>Next Collection ETA:</span>
                    <strong className="text-slate-900">Arriving on 5th Ave in 12 mins</strong>
                  </div>
                  <div className="flex justify-between mt-1 text-[11px] text-slate-500">
                    <span>Assigned Vehicle:</span>
                    <span>ECO-BETA-02 (Sanjay D.)</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold rounded bg-amber-100 text-amber-800 px-2 py-0.5">
                    Ward 3 - Green Valley
                  </span>
                  <span className="text-xs font-bold text-amber-600">Heavy Organic Route</span>
                </div>
                <p className="text-xs text-slate-600">
                  <strong>Daily Pickup Window:</strong> 07:00 AM - 09:30 AM
                </p>
                <div className="rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span>Next Collection ETA:</span>
                    <strong className="text-slate-900">Tomorrow, 07:00 AM</strong>
                  </div>
                  <div className="flex justify-between mt-1 text-[11px] text-slate-500">
                    <span>Assigned Vehicle:</span>
                    <span>ECO-GAMMA-03 (Ananya M.)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'missed' && (
          <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-rose-500" />
              <span>Report a Missed Municipal Waste Pickup</span>
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              If your neighborhood or doorstep was skipped during the scheduled morning collection window, submit an instant alert. Our AI route dispatcher will route the closest backup compaction unit.
            </p>

            {missedSubmitted ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-2">
                <CheckCircle className="h-8 w-8 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-bold text-emerald-900">Missed Pickup Ticket Logged!</h4>
                <p className="text-xs text-emerald-800">
                  Ticket #MIS-4890 has been created. Backup Unit ECO-DELTA-04 rerouted to your sector with an estimated arrival in 35 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleMissedSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Select Your Municipal Ward
                  </label>
                  <select
                    value={missedWard}
                    onChange={(e) => setMissedWard(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden"
                  >
                    <option>Ward 1 - Northern Harbor</option>
                    <option>Ward 2 - Downtown Core</option>
                    <option>Ward 3 - Green Valley</option>
                    <option>Ward 4 - Metro Tech Park</option>
                    <option>Ward 5 - Health District</option>
                    <option>Ward 6 - Old City Market</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Street Address &amp; House / Apartment Landmark
                  </label>
                  <input
                    type="text"
                    required
                    value={missedAddress}
                    onChange={(e) => setMissedAddress(e.target.value)}
                    placeholder="e.g. Flat 402, Sea Breeze Heights, Marine Drive Pier 4"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-500 shadow-md shadow-rose-600/20 transition cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Dispatch Pickup Request</span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

function TrashIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}
