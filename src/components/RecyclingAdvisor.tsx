import React, { useState } from 'react';
import {
  Recycle,
  Building,
  Sparkles,
  Search,
  DollarSign,
  CheckCircle2,
  Clock,
  Phone,
  ArrowRight,
  ShieldCheck,
  Send,
  HelpCircle,
} from 'lucide-react';
import { SAMPLE_RECYCLING_CENTERS } from '../data/mockData';
import { Language, WasteCategory } from '../types';

interface RecyclingAdvisorProps {
  currentLang: Language;
}

const CATEGORY_TABS: Array<{ id: WasteCategory; label: string; icon: string }> = [
  { id: 'Plastic', label: 'Polymers & Plastic', icon: '🧴' },
  { id: 'Paper', label: 'Paper & Cardboard', icon: '📦' },
  { id: 'Metal', label: 'Metals & Aluminum', icon: '🥫' },
  { id: 'Glass', label: 'Glass Containers', icon: '🍾' },
  { id: 'Organic Waste', label: 'Organic Compost', icon: '🍎' },
  { id: 'E-Waste', label: 'E-Waste & Gadgets', icon: '💻' },
  { id: 'Hazardous Waste', label: 'Hazardous Chemicals', icon: '⚠️' },
];

export const RecyclingAdvisor: React.FC<RecyclingAdvisorProps> = ({ currentLang }) => {
  const [activeCategory, setActiveCategory] = useState<WasteCategory>('Plastic');
  const [userQuery, setUserQuery] = useState<string>('');
  const [isAskingAi, setIsAskingAi] = useState<boolean>(false);
  const [aiAdvice, setAiAdvice] = useState<{
    item: string;
    bestDisposalMethod: string;
    upcyclingIdeas: string[];
    industrialRecyclingProcess: string;
    ecoFact: string;
    pointsRewardSuggestion: number;
  } | null>(null);

  const handleAskAdvice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery) return;
    setIsAskingAi(true);
    try {
      const res = await fetch("/api/circular-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userQuery, language: "English" }),
      });
      if (res.ok) {
        const data = await res.json();
        setAiAdvice(data);
      }
    } catch (err) {
      console.error("Advice request failed:", err);
    } finally {
      setIsAskingAi(false);
    }
  };

  const filteredCenters = SAMPLE_RECYCLING_CENTERS.filter((c) =>
    c.materialsAccepted.includes(activeCategory)
  );

  return (
    <section id="recycling" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 mb-3">
            <Recycle className="h-3.5 w-3.5 text-teal-600" />
            <span>Circular Economy & Value Reclaim Directory</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Recycling Hub & Circular Economy Advisor
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Locate certified municipal Material Recovery Facilities (MRF), check live scrap buyback rates, and discover expert circular reuse strategies.
          </p>
        </div>

        {/* Circular Economy Prompt Bar */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-900 text-white p-6 mb-10 shadow-lg relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-xl font-bold flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              <span>PRITHVEX Resource Assistant: How do I recycle, compost, or repurpose any item?</span>
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100">
              Type any specific household product, packaging, or odd material (e.g., &quot;broken ceramic mug&quot;, &quot;bubble wrap&quot;, &quot;old denim jeans&quot;, &quot;expired medicine bottles&quot;)
            </p>

            <form onSubmit={handleAskAdvice} className="flex gap-2 max-w-xl mx-auto">
              <input
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="e.g. Broken CRT monitor, coffee grounds, old cotton t-shirt..."
                className="flex-1 rounded-xl bg-white/95 text-slate-900 px-4 py-2.5 text-xs sm:text-sm border border-emerald-300 focus:outline-hidden"
              />
              <button
                type="submit"
                disabled={isAskingAi}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-400 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 hover:bg-emerald-300 transition cursor-pointer"
              >
                {isAskingAi ? 'Searching...' : 'Get Guide'}
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

            {aiAdvice && (
              <div className="mt-6 rounded-xl bg-white text-slate-900 p-5 text-left shadow-md space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h4 className="text-sm font-bold text-emerald-900">
                    Circular Recovery Protocol for &ldquo;{aiAdvice.item}&rdquo;
                  </h4>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    +{aiAdvice.pointsRewardSuggestion} Eco-Points
                  </span>
                </div>
                <p className="text-xs text-slate-700">
                  <strong>Best Segregation Protocol:</strong> {aiAdvice.bestDisposalMethod}
                </p>
                <div className="rounded-lg bg-amber-50 p-2.5 text-xs text-amber-950 border border-amber-200">
                  <strong>Upcycling Ideas:</strong> {aiAdvice.upcyclingIdeas.join(" • ")}
                </div>
                <p className="text-xs text-slate-600">
                  <strong>Industrial Lifecycle:</strong> {aiAdvice.industrialRecyclingProcess}
                </p>
                <div className="text-[11px] text-emerald-700 font-semibold">
                  🌱 Eco-Fact: {aiAdvice.ecoFact}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto gap-2 pb-4 mb-6 scrollbar-none">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`flex shrink-0 items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Recycling Centers Directory for Selected Material */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Building className="h-4 w-4 text-emerald-600" />
              <span>Certified Drop-Off &amp; Buyback Centers for {activeCategory}</span>
            </h3>
            <span className="text-xs text-slate-500">
              {filteredCenters.length} Verified Facilities Nearby
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCenters.map((center) => (
              <div
                key={center.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md transition space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{center.name}</h4>
                      {center.isMunicipalVerified && (
                        <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{center.address}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 shrink-0">
                    {center.distanceKm} km away
                  </span>
                </div>

                {/* Buyback Rates Table */}
                <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1.5 border border-slate-100">
                  <span className="font-bold text-slate-700 flex items-center gap-1">
                    <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Scrap Buyback / Incentive Rates:</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {Object.entries(center.buybackRates).map(([mat, rate], i) => (
                      <div key={i} className="flex justify-between text-[11px]">
                        <span className="text-slate-600">{mat}:</span>
                        <strong className="text-emerald-700 font-bold">{rate}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100 gap-2">
                  <div className="flex items-center gap-1 text-[11px]">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>{center.operatingHours}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-slate-700">
                    <Phone className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{center.contactNumber}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
