import React, { useState } from 'react';
import {
  TrendingUp,
  Cpu,
  Calendar,
  Users,
  Sparkles,
  RefreshCw,
  Truck,
  AlertCircle,
  BarChart3,
  CheckCircle,
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface PredictiveForecastingProps {
  currentLang: Language;
}

export const PredictiveForecasting: React.FC<PredictiveForecastingProps> = ({ currentLang }) => {
  const t = translations[currentLang] || translations.en;

  const [ward, setWard] = useState<string>('Ward 2 - Downtown Commercial Hub');
  const [eventFilter, setEventFilter] = useState<string>('Upcoming Major Weekend Festival & Parade');
  const [popGrowth, setPopGrowth] = useState<string>('3.5% (High Urban Inflow)');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [forecastResult, setForecastResult] = useState({
    ward: "Ward 2 - Downtown Commercial Hub",
    forecastPeriod: "Next 7 Days (March 1 - March 7)",
    estimatedTotalTons: 168.4,
    baselineTons: 122.0,
    surgePercentage: 38.0,
    primaryWasteSurgeCategory: "Single-use food containers, PET bottles, commercial cardboard",
    recommendedTrucksRequired: 6,
    additionalLaborShiftsNeeded: 3,
    highRiskDays: [
      { day: "Friday", tons: 24.5, risk: "Moderate (Evening surge)" },
      { day: "Saturday (Festival Peak)", tons: 36.2, risk: "Critical (Overflow expected by 16:00)" },
      { day: "Sunday (Parade)", tons: 32.8, risk: "High (High footfall in Ward 2 central plaza)" },
      { day: "Monday", tons: 19.5, risk: "Normal (Cleanup recovery)" }
    ],
    aiStrategicAdvice:
      "Deploy 2 temporary solar-powered compactor hubs at Central Plaza before Saturday 10:00 AM. Schedule pre-emptive bin clearing at 14:00 to avert overflow alerts.",
  });

  const handleRunForecast = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/predict-accumulation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ward,
          seasonOrEvent: eventFilter,
          populationFactor: popGrowth,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setForecastResult(data);
      }
    } catch (err) {
      console.error("Forecasting failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="predictive" className="py-16 bg-slate-900 text-white border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-950 px-3 py-1 text-xs font-semibold text-indigo-400 border border-indigo-800/60 mb-3">
            <TrendingUp className="h-3.5 w-3.5 text-indigo-400" />
            <span>Time-Series &amp; Event-Driven Surge Forecasting</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            {t.predictive.title}
          </h2>
          <p className="mt-3 text-base text-slate-400">
            {t.predictive.subtitle}
          </p>
        </div>

        {/* Input Scenario Controls */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 mb-8 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1.5">
                Select Municipal Ward
              </label>
              <select
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-slate-200 focus:border-indigo-500 focus:outline-hidden"
              >
                <option>Ward 1 - Northern Harbor (Coastal Residential)</option>
                <option>Ward 2 - Downtown Commercial Hub</option>
                <option>Ward 3 - Green Valley (Suburban)</option>
                <option>Ward 4 - Metro Tech Park (Corporate/Offices)</option>
                <option>Ward 6 - Old City Historic Market</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1.5 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                <span>Upcoming City Event / Seasonal Factor</span>
              </label>
              <select
                value={eventFilter}
                onChange={(e) => setEventFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-slate-200 focus:border-indigo-500 focus:outline-hidden"
              >
                <option>Upcoming Major Weekend Festival &amp; Parade (+35% Food/Beverage)</option>
                <option>Monsoon Rain Storm Season (Heavy Wet Biomass)</option>
                <option>National Holiday Shopping Week (+45% Packaging)</option>
                <option>Standard Non-Holiday Baseline</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-1.5 flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-emerald-400" />
                <span>Demographic Density Vector</span>
              </label>
              <select
                value={popGrowth}
                onChange={(e) => setPopGrowth(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-slate-200 focus:border-indigo-500 focus:outline-hidden"
              >
                <option>3.5% (High Urban Inflow)</option>
                <option>1.2% (Steady Suburban Rate)</option>
                <option>8.0% (Special Tourism Influx Peak)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleRunForecast}
              disabled={isLoading}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-indigo-500 disabled:opacity-50 transition shadow-lg shadow-indigo-600/20 cursor-pointer"
            >
              {isLoading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Cpu className="h-4 w-4" />
              )}
              <span>{isLoading ? 'Running Neural Forecast...' : 'Run 7-Day AI Prediction'}</span>
            </button>
          </div>
        </div>

        {/* Prediction Results Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Key KPI Metrics Grid */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-bold text-indigo-400">{forecastResult.forecastPeriod}</span>
                <span className="rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2.5 py-0.5 text-xs font-bold">
                  +{forecastResult.surgePercentage}% Surge
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-400 block">{t.predictive.estTons}</span>
                <p className="text-3xl sm:text-4xl font-black text-white">
                  {forecastResult.estimatedTotalTons} <span className="text-lg font-normal text-slate-400">Tons</span>
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Baseline regular generation: {forecastResult.baselineTons} Tons
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-slate-900 p-3 border border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Truck className="h-3.5 w-3.5 text-indigo-400" />
                    <span>{t.predictive.trucksNeeded}</span>
                  </div>
                  <p className="text-xl font-bold text-white">
                    {forecastResult.recommendedTrucksRequired} Units
                  </p>
                </div>

                <div className="rounded-xl bg-slate-900 p-3 border border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Users className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Labor Shifts</span>
                  </div>
                  <p className="text-xl font-bold text-white">
                    +{forecastResult.additionalLaborShiftsNeeded} Extra Shifts
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-indigo-950/60 border border-indigo-800/60 p-4 text-xs space-y-2">
                <strong className="text-indigo-300 block flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Strategic Resource Directive:</span>
                </strong>
                <p className="text-slate-300 leading-relaxed">
                  {forecastResult.aiStrategicAdvice}
                </p>
              </div>
            </div>
          </div>

          {/* Daily Breakdown Visualizer */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-xl space-y-5">
            <h3 className="text-sm font-bold text-white flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-indigo-400" />
                <span>Daily Surge Projection &amp; Overflow Vulnerability</span>
              </span>
              <span className="text-xs text-slate-400 font-normal">Tons / 24 hr cycle</span>
            </h3>

            <div className="space-y-4">
              {forecastResult.highRiskDays.map((day, idx) => {
                const maxTons = 40;
                const fillPercent = Math.min(100, (day.tons / maxTons) * 100);
                const isCritical = day.risk.includes('Critical');
                const isHigh = day.risk.includes('High');

                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-slate-200">{day.day}</strong>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            isCritical
                              ? 'bg-rose-500/20 text-rose-300'
                              : isHigh
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {day.risk}
                        </span>
                        <span className="text-white font-bold">{day.tons} Tons</span>
                      </div>
                    </div>

                    <div className="w-full bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isCritical
                            ? 'bg-gradient-to-r from-rose-500 to-red-600'
                            : isHigh
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                            : 'bg-gradient-to-r from-indigo-500 to-sky-500'
                        }`}
                        style={{ width: `${fillPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-800 text-xs text-slate-400">
              <strong>Dominant Surge Stream:</strong> {forecastResult.primaryWasteSurgeCategory}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
