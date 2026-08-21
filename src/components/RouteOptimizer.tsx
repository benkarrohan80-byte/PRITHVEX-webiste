import React, { useState } from 'react';
import {
  Cpu,
  RefreshCw,
  Gauge,
  Fuel,
  Leaf,
  Clock,
  ArrowRight,
  TrendingDown,
  Navigation,
  Sliders,
} from 'lucide-react';
import { Language } from '../types';

interface RouteOptimizerProps {
  currentLang: Language;
}

export const RouteOptimizer: React.FC<RouteOptimizerProps> = ({ currentLang }) => {
  const [truckCount, setTruckCount] = useState<number>(4);
  const [stopsCount, setStopsCount] = useState<number>(24);
  const [trafficCondition, setTrafficCondition] = useState<string>('Heavy Peak Congestion');
  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
  const [optimizationData, setOptimizationData] = useState({
    optimizedDistanceKm: 62.4,
    baselineDistanceKm: 106.8,
    distanceSavedPercentage: 41.6,
    fuelSavedLiters: 43.2,
    co2AbatementKg: 114.5,
    estimatedCompletionTime: "3 hrs 15 mins",
    timeSavedMinutes: 72,
    fleetUtilizationScore: 96,
    trafficAvoidanceSummary:
      "Dynamic rerouting diverted Fleet Units #101 & #104 away from downtown peak chokepoint, reducing idle stop-and-go fuel waste.",
    recommendedDispatchSequence: [
      { truckId: "TRK-101", ward: "Ward 1 - Northern Harbor", stopsCount: 7, priority: "Critical Overflow (>85%)", estMinutes: 42 },
      { truckId: "TRK-102", ward: "Ward 2 - Downtown Core", stopsCount: 5, priority: "Standard Dry Recyclables", estMinutes: 36 },
      { truckId: "TRK-103", ward: "Ward 3 - Green Valley", stopsCount: 6, priority: "Morning Organic Biomass", estMinutes: 44 },
      { truckId: "TRK-104", ward: "Ward 6 - Old City Market", stopsCount: 6, priority: "High Density Commercial", estMinutes: 53 },
    ],
  });

  const handleRecalculate = async () => {
    setIsOptimizing(true);
    try {
      const res = await fetch("/api/optimize-routes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          truckCount,
          stops: stopsCount,
          trafficCondition,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setOptimizationData(data);
      }
    } catch (err) {
      console.error("Optimization failed:", err);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <section id="routes" className="py-16 bg-slate-900 text-white border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-800/60 mb-3">
            <Cpu className="h-3.5 w-3.5 text-emerald-400" />
            <span>TSP Routing &amp; Fleet Load Balancing</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Dynamic Route Optimization
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Eliminate wasteful fixed-calendar collection paths. Our routing algorithm dynamically reorganizes fleet routes in real-time based on live IoT bin fill thresholds, road traffic density, and vehicle payload capacity.
          </p>
        </div>

        {/* Interactive Optimization Parameters Bar */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 mb-8 shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-auto flex-1">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1 flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5 text-emerald-400" />
                  Active Fleet Size ({truckCount} Trucks)
                </label>
                <input
                  type="range"
                  min="2"
                  max="12"
                  value={truckCount}
                  onChange={(e) => setTruckCount(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">
                  Bins Requiring Pickup ({stopsCount} Smart Bins)
                </label>
                <input
                  type="range"
                  min="10"
                  max="60"
                  value={stopsCount}
                  onChange={(e) => setStopsCount(Number(e.target.value))}
                  className="w-full accent-sky-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">
                  City Traffic Grid Condition
                </label>
                <select
                  value={trafficCondition}
                  onChange={(e) => setTrafficCondition(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 focus:border-emerald-500 focus:outline-hidden"
                >
                  <option>Heavy Peak Congestion (Avoid Arterials)</option>
                  <option>Moderate Urban Flow</option>
                  <option>Night / Free Flow (Maximum Speed)</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              id="recalculate-routes-btn"
              onClick={handleRecalculate}
              disabled={isOptimizing}
              className="w-full lg:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 transition shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              {isOptimizing ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Cpu className="h-4 w-4" />
              )}
              <span>{isOptimizing ? 'Computing AI Routes...' : 'Recompute Optimal Path'}</span>
            </button>
          </div>
        </div>

        {/* Comparison Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Distance Saved</span>
              <TrendingDown className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
              {optimizationData.distanceSavedPercentage}%
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {optimizationData.optimizedDistanceKm} km vs {optimizationData.baselineDistanceKm} km baseline
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Fuel Saved</span>
              <Fuel className="h-4 w-4 text-sky-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-sky-400">
              {optimizationData.fuelSavedLiters} L
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Est. ${Math.round(optimizationData.fuelSavedLiters * 1.35)} fuel budget conserved
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>CO₂ Emissions Avoided</span>
              <Leaf className="h-4 w-4 text-teal-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-teal-400">
              {optimizationData.co2AbatementKg} kg
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Equivalent to 6 mature trees offset
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Fleet Efficiency Score</span>
              <Gauge className="h-4 w-4 text-purple-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-purple-400">
              {optimizationData.fleetUtilizationScore}%
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Saved {optimizationData.timeSavedMinutes} mins total route time
            </p>
          </div>
        </div>

        {/* Visual Route Comparison Simulation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Visual Route Map Canvas Box */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <Navigation className="h-4 w-4 text-emerald-400" />
                <span>Standard Static Route vs AI-Optimized Real-Time Path</span>
              </span>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1 text-slate-500 line-through">
                  <span className="h-2 w-2 rounded-full bg-rose-500" /> Traditional Fixed (106km)
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" /> AI Optimized (62km)
                </span>
              </div>
            </div>

            {/* Simulated Animated Path SVG */}
            <div className="relative h-64 w-full rounded-xl bg-slate-900 overflow-hidden border border-slate-800 flex items-center justify-center">
              <svg className="h-full w-full" viewBox="0 0 500 240">
                {/* Fixed traditional wasteful route (Red dashed) */}
                <path
                  d="M 40 40 L 440 40 L 440 100 L 40 100 L 40 160 L 440 160 L 440 210 L 40 210"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.4"
                />

                {/* AI Optimized Dynamic Route (Emerald Glow) */}
                <path
                  d="M 40 40 Q 120 180 220 70 T 360 140 T 460 60 L 440 200 Q 280 230 140 190 Z"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Waypoint nodes */}
                <circle cx="40" cy="40" r="6" fill="#10b981" />
                <circle cx="220" cy="70" r="5" fill="#38bdf8" />
                <circle cx="360" cy="140" r="6" fill="#10b981" />
                <circle cx="460" cy="60" r="5" fill="#f59e0b" />
                <circle cx="440" cy="200" r="6" fill="#8b5cf6" />
                <circle cx="140" cy="190" r="5" fill="#10b981" />

                {/* Legend labels */}
                <text x="45" y="35" fill="#10b981" fontSize="10" fontWeight="bold">Depot Alpha</text>
                <text x="365" y="135" fill="#38bdf8" fontSize="10">Ward 1 Hub</text>
                <text x="445" y="215" fill="#f59e0b" fontSize="10">Ward 6 Market</text>
              </svg>

              <div className="absolute bottom-2 left-3 text-[10px] text-slate-400 bg-slate-950/80 px-2 py-1 rounded border border-slate-800">
                {optimizationData.trafficAvoidanceSummary}
              </div>
            </div>
          </div>

          {/* Turn-by-Turn Dynamic Waypoint Dispatch List */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center justify-between pb-3 border-b border-slate-800">
              <span>Optimized Fleet Dispatch Queue</span>
              <span className="text-xs font-normal text-emerald-400">4 Active Sequences</span>
            </h3>

            <div className="space-y-3">
              {optimizationData.recommendedDispatchSequence.map((seq, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>{seq.truckId}</span>
                        <span className="text-slate-400 font-normal">→ {seq.ward.split(' - ')[0]}</span>
                      </h4>
                      <p className="text-[11px] text-emerald-400 font-medium">{seq.priority}</p>
                    </div>
                  </div>

                  <div className="text-right text-xs">
                    <span className="text-white font-bold block">{seq.stopsCount} Stops</span>
                    <span className="text-slate-400 text-[10px]">~{seq.estMinutes} mins</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
