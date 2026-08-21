import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldAlert,
  BarChart3,
  Truck,
  Recycle,
  Building2,
  Users,
  CheckCircle2,
  Cpu,
  RefreshCw,
  Zap,
  TrendingUp,
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface HeroSectionProps {
  currentLang: Language;
  onGetStarted?: () => void;
  onReportWaste?: () => void;
  onViewDashboard?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentLang,
  onGetStarted,
  onReportWaste,
  onViewDashboard,
}) => {
  const t = translations[currentLang] || translations.en;
  const [activeStep, setActiveStep] = useState<number>(2);

  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted();
    } else {
      const el = document.getElementById('classifier');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReportWaste = () => {
    if (onReportWaste) {
      onReportWaste();
    } else {
      const el = document.getElementById('tracking');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleViewDashboard = () => {
    if (onViewDashboard) {
      onViewDashboard();
    } else {
      const el = document.getElementById('dashboard') || document.getElementById('analytics');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const pipelineSteps = [
    {
      id: 1,
      title: "1. Citizen",
      subtitle: "App & Scan",
      icon: Users,
      color: "from-blue-500 to-indigo-500",
      desc: "Citizen snaps waste photo with app; automated catalog provides instant separation advice and logs Eco-Points.",
    },
    {
      id: 2,
      title: "2. Segregation",
      subtitle: "Smart IoT Bins",
      icon: Recycle,
      color: "from-emerald-500 to-teal-500",
      desc: "Color-coded smart bins monitor ultrasonic fill level, odor index, and sorting compliance.",
    },
    {
      id: 3,
      title: "3. Collection",
      subtitle: "Smart Telematics",
      icon: Truck,
      color: "from-amber-500 to-orange-500",
      desc: "Compaction fleet receives dynamic pickup schedules only when bins reach threshold (>75%).",
    },
    {
      id: 4,
      title: "4. Dynamic Routing",
      subtitle: "Traffic Avoidance",
      icon: Cpu,
      color: "from-purple-500 to-pink-500",
      desc: "Graph routing algorithm solves collection waypoints, saving 40% fuel & cutting greenhouse emissions.",
    },
    {
      id: 5,
      title: "5. Processing",
      subtitle: "MRF Recovery",
      icon: Building2,
      color: "from-cyan-500 to-blue-600",
      desc: "Automated optical sorting and granulation at Materials Recovery Facilities (MRF).",
    },
    {
      id: 6,
      title: "6. Recycling",
      subtitle: "Circular Value",
      icon: RefreshCw,
      color: "from-green-500 to-emerald-600",
      desc: "Reclaimed polymers, metals, compost, and e-waste remanufactured back into the economy.",
    },
    {
      id: 7,
      title: "7. Dashboard",
      subtitle: "Municipal Audit",
      icon: BarChart3,
      color: "from-slate-700 to-slate-900",
      desc: "City administrators audit ward performance, diversion rates, and environmental offsets live.",
    },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
      {/* Background Animated Futuristic Grid Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        {/* Headline & Subheadline */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/60 px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-300 backdrop-blur-md shadow-inner">
            <Sparkles className="h-4 w-4 text-emerald-400 animate-spin-slow" />
            <span>{t.hero.badge}</span>
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Transforming Cities{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
              Through Smart Waste Management
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {t.hero.subheadline}
          </p>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              id="hero-cta-get-started"
              onClick={handleGetStarted}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 hover:from-emerald-400 hover:to-teal-400 hover:scale-[1.02] transition cursor-pointer"
            >
              <span>{t.hero.ctaGetStarted}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              id="hero-cta-report"
              onClick={handleReportWaste}
              className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 px-6 py-3.5 text-sm sm:text-base font-semibold text-rose-300 hover:bg-rose-900/60 hover:text-white transition cursor-pointer"
            >
              <ShieldAlert className="h-4 w-4 text-rose-400" />
              <span>{t.hero.ctaReport}</span>
            </button>

            <button
              type="button"
              id="hero-cta-dashboard"
              onClick={handleViewDashboard}
              className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition cursor-pointer"
            >
              <BarChart3 className="h-4 w-4 text-sky-400" />
              <span>{t.hero.ctaDashboard}</span>
            </button>
          </div>

          {/* Quick Telemetry Bar */}
          <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-left">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{t.hero.statsLiveTons}</span>
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
              </div>
              <p className="mt-1 text-xl sm:text-2xl font-bold text-white">10,480 Tons</p>
              <p className="text-[11px] text-emerald-400">+14.2% this month</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-left">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{t.hero.statsDiversion}</span>
                <Recycle className="h-3.5 w-3.5 text-teal-400" />
              </div>
              <p className="mt-1 text-xl sm:text-2xl font-bold text-teal-300">85.4%</p>
              <p className="text-[11px] text-slate-400">Zero-landfill goal: 90%</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-left">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{t.hero.statsActiveTrucks}</span>
                <Truck className="h-3.5 w-3.5 text-sky-400" />
              </div>
              <p className="mt-1 text-xl sm:text-2xl font-bold text-sky-300">548 Units</p>
              <p className="text-[11px] text-sky-400">41.2% Fuel Saved</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-left">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{t.hero.statsCitizens}</span>
                <Users className="h-3.5 w-3.5 text-purple-400" />
              </div>
              <p className="mt-1 text-xl sm:text-2xl font-bold text-purple-300">52,390+</p>
              <p className="text-[11px] text-purple-400">Rewarded Eco-Points</p>
            </div>
          </div>
        </div>

        {/* HERO INTERACTIVE ILLUSTRATION: Smart-City Waste Pipeline */}
        <div className="mt-14 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-5 sm:p-8 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-6 border-b border-slate-800">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-400 flex items-center gap-1.5">
                <Zap className="h-4 w-4" /> End-to-End Smart City Closed Loop Architecture
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                Citizen → Segregation → Collection → Dynamic Route Optimization → Processing → Recycling → Municipal Dashboard
              </h3>
            </div>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300 border border-slate-700">
              Interactive Pipeline — Click any step to inspect
            </span>
          </div>

          {/* Stepper Node Visualizer */}
          <div className="py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {pipelineSteps.map((step) => {
                const Icon = step.icon;
                const isSelected = activeStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className={`relative flex flex-col items-center text-center p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-400 bg-emerald-950/50 shadow-lg shadow-emerald-500/20 scale-[1.03]'
                        : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-800/40'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr ${step.color} text-white shadow-md mb-2`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold text-white">{step.title}</span>
                    <span className="text-[10px] text-slate-400">{step.subtitle}</span>

                    {isSelected && (
                      <div className="absolute -bottom-2 h-1.5 w-8 rounded-full bg-emerald-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Step Detailed Showcase Box */}
            {activeStep && (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-emerald-300">
                      Step {activeStep}: {pipelineSteps[activeStep - 1].title} ({pipelineSteps[activeStep - 1].subtitle})
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                      {pipelineSteps[activeStep - 1].desc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGetStarted}
                  className="shrink-0 text-xs font-semibold px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition cursor-pointer"
                >
                  Test This In Live Simulator &rarr;
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
