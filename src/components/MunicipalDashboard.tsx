import React, { useState } from 'react';
import {
  BarChart,
  TrendingUp,
  Download,
  ShieldCheck,
  Building2,
  DollarSign,
  Fuel,
  Users,
  FileSpreadsheet,
  CheckCircle2,
  Layers,
  Sparkles,
  ArrowUpRight,
  Filter,
} from 'lucide-react';
import { Language, MunicipalStats } from '../types';
import { INITIAL_MUNICIPAL_STATS } from '../data/mockData';
import { translations } from '../data/translations';

interface MunicipalDashboardProps {
  currentLang: Language;
}

export const MunicipalDashboard: React.FC<MunicipalDashboardProps> = ({ currentLang }) => {
  const t = translations[currentLang] || translations.en;
  const [stats, setStats] = useState<MunicipalStats>(INITIAL_MUNICIPAL_STATS);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'today' | 'month' | 'year'>('month');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExportData = (format: 'CSV' | 'PDF') => {
    setExportNotice(`Exporting Municipal Waste & ESG Sustainability Report (${format}). Download initiated.`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  return (
    <section id="analytics" className="py-16 bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-800/60 mb-2">
              <Building2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Municipal Operations &amp; ESG Executive Command</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
              {t.dashboard.title}
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-2xl">
              {t.dashboard.subtitle}
            </p>
          </div>

          {/* Timeframe & Export Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex rounded-xl bg-slate-950 border border-slate-800 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSelectedTimeframe('today')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  selectedTimeframe === 'today' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setSelectedTimeframe('month')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  selectedTimeframe === 'month' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                This Month (MTD)
              </button>
              <button
                type="button"
                onClick={() => setSelectedTimeframe('year')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  selectedTimeframe === 'year' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Annual (YTD)
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleExportData('CSV')}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
              <span>{t.dashboard.exportCsv}</span>
            </button>

            <button
              type="button"
              onClick={() => handleExportData('PDF')}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/20 transition cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>{t.dashboard.exportPdf}</span>
            </button>
          </div>
        </div>

        {exportNotice && (
          <div className="mb-6 rounded-xl bg-emerald-950/80 border border-emerald-500/40 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{exportNotice}</span>
          </div>
        )}

        {/* Primary Executive Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-lg space-y-2">
            <span className="text-xs text-slate-400 block">{t.dashboard.dailyWaste}</span>
            <p className="text-3xl font-black text-white">{stats.dailyWasteCollectedTons} <span className="text-sm font-normal text-slate-400">Tons</span></p>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <ArrowUpRight className="h-3.5 w-3.5" /> +4.2% segregated collection
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-lg space-y-2">
            <span className="text-xs text-slate-400 block">{t.dashboard.recyclingRate}</span>
            <p className="text-3xl font-black text-emerald-400">{stats.recyclingRatePercent}%</p>
            <span className="text-xs text-slate-400">Target: 75.0% by 2027</span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-lg space-y-2">
            <span className="text-xs text-slate-400 block">{t.dashboard.landfillDiverted}</span>
            <p className="text-3xl font-black text-sky-400">{stats.landfillDiversionPercent}%</p>
            <span className="text-xs text-slate-400">3,420 Tons spared from landfill</span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-lg space-y-2">
            <span className="text-xs text-slate-400 block">{t.dashboard.costSavings}</span>
            <p className="text-3xl font-black text-teal-400">${(stats.costSavingsUsd / 1000).toFixed(0)}k</p>
            <span className="text-xs text-teal-300">Via dynamic fuel &amp; route optimization</span>
          </div>
        </div>

        {/* Breakdown Charts & Ward Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          {/* Material Recovery Distribution Bar */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-lg space-y-5">
            <h3 className="text-sm font-bold text-white flex items-center justify-between pb-3 border-b border-slate-800">
              <span>Waste Stream Composition (Monthly Tonnage)</span>
              <span className="text-xs text-slate-400 font-normal">Total: 4,820 Tons</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Organic Compostable Biomass</span>
                  <strong className="text-emerald-400">1,920 Tons (39.8%)</strong>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '39.8%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Paper &amp; Cardboard Materials</span>
                  <strong className="text-amber-400">1,150 Tons (23.8%)</strong>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: '23.8%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Polymers &amp; Recyclable Plastics</span>
                  <strong className="text-sky-400">960 Tons (19.9%)</strong>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2">
                  <div className="bg-sky-500 h-2 rounded-full" style={{ width: '19.9%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Metals, Aluminum &amp; Glass</span>
                  <strong className="text-teal-400">540 Tons (11.2%)</strong>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2">
                  <div className="bg-teal-500 h-2 rounded-full" style={{ width: '11.2%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">E-Waste &amp; Hazardous Battery Streams</span>
                  <strong className="text-rose-400">250 Tons (5.2%)</strong>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2">
                  <div className="bg-rose-500 h-2 rounded-full" style={{ width: '5.2%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Ward Compliance Performance Table */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center justify-between pb-3 border-b border-slate-800">
              <span>{t.dashboard.wardMatrix}</span>
              <span className="text-xs text-emerald-400 font-semibold">6 Active Municipal Sectors</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="pb-2">Sector / Ward</th>
                    <th className="pb-2">Weekly (Tons)</th>
                    <th className="pb-2">Recycling Rate</th>
                    <th className="pb-2 text-right">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {stats.wardPerformance.map((ward, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/60">
                      <td className="py-2.5 font-medium text-slate-200">{ward.ward}</td>
                      <td className="py-2.5 text-slate-400">{ward.collectedTons} T</td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-slate-900 rounded-full h-1.5">
                            <div
                              className="bg-emerald-500 h-1.5 rounded-full"
                              style={{ width: `${ward.recyclingRate}%` }}
                            />
                          </div>
                          <span className="font-bold text-white">{ward.recyclingRate}%</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`font-black text-xs px-2 py-0.5 rounded ${
                            ward.grade.startsWith('A')
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : ward.grade === 'B'
                              ? 'bg-amber-500/20 text-amber-400'
                              : 'bg-rose-500/20 text-rose-400'
                          }`}
                        >
                          {ward.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Fleet & IoT Infrastructure Status Summary */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-lg">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Active Smart-Grid Infrastructure Health</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="rounded-xl bg-slate-900 p-3.5 border border-slate-800">
              <span className="text-slate-400 block">Smart Bins Online</span>
              <strong className="text-lg font-bold text-white">{stats.totalSmartBinsDeployed} Bins</strong>
              <span className="text-[10px] text-emerald-400 block mt-0.5">99.4% IoT Sensor Uptime</span>
            </div>

            <div className="rounded-xl bg-slate-900 p-3.5 border border-slate-800">
              <span className="text-slate-400 block">Fleet Vehicles Online</span>
              <strong className="text-lg font-bold text-white">{stats.activeFleetTrucks} / 32 Trucks</strong>
              <span className="text-[10px] text-sky-400 block mt-0.5">Dynamic GPS Routed</span>
            </div>

            <div className="rounded-xl bg-slate-900 p-3.5 border border-slate-800">
              <span className="text-slate-400 block">Fleet Route Fuel Saved</span>
              <strong className="text-lg font-bold text-emerald-400">+{stats.fuelConservedLiters.toLocaleString()} L</strong>
              <span className="text-[10px] text-slate-400 block mt-0.5">Dynamic route optimization</span>
            </div>

            <div className="rounded-xl bg-slate-900 p-3.5 border border-slate-800">
              <span className="text-slate-400 block">Citizen App Adoption</span>
              <strong className="text-lg font-bold text-white">48,200 Citizens</strong>
              <span className="text-[10px] text-purple-400 block mt-0.5">Active segregators</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
