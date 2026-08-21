import React, { useState } from 'react';
import {
  Leaf,
  TreePine,
  Droplet,
  Zap,
  Trash2,
  Sliders,
  Sparkles,
  Download,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

interface ImpactCalculatorProps {
  currentLang: Language;
}

export const ImpactCalculator: React.FC<ImpactCalculatorProps> = ({ currentLang }) => {
  const t = translations[currentLang] || translations.en;

  const [householdMembers, setHouseholdMembers] = useState<number>(4);
  const [plasticKg, setPlasticKg] = useState<number>(12);
  const [paperKg, setPaperKg] = useState<number>(18);
  const [organicKg, setOrganicKg] = useState<number>(35);
  const [metalGlassKg, setMetalGlassKg] = useState<number>(8);
  const [eWasteKg, setEWasteKg] = useState<number>(2);
  const [generatedCert, setGeneratedCert] = useState<boolean>(false);

  // Math Calculations (Per Year basis)
  const totalMonthlyKg = plasticKg + paperKg + organicKg + metalGlassKg + eWasteKg;
  const yearlyKgDiverted = totalMonthlyKg * 12;

  // Conversion coefficients
  // 1kg plastic = 1.8 kg CO2e; 1kg organic = 0.9 kg CO2e (methane avoided); 1kg paper = 1.2 kg CO2e; 1kg metal = 4.2 kg CO2e
  const monthlyCo2Saved =
    plasticKg * 1.8 +
    organicKg * 0.9 +
    paperKg * 1.2 +
    metalGlassKg * 2.5 +
    eWasteKg * 4.5;
  const yearlyCo2Kg = Math.round(monthlyCo2Saved * 12);

  // 1 tree absorbs ~22 kg CO2 per year
  const treesEquiv = Math.max(1, Math.round(yearlyCo2Kg / 22));

  // Water saved (liters): 1kg paper saves 26L; 1kg plastic saves 18L; 1kg metal saves 40L
  const yearlyWaterLiters = Math.round((paperKg * 26 + plasticKg * 18 + metalGlassKg * 35) * 12);

  // Energy saved (kWh): 1kg plastic = 5.7 kWh; 1kg aluminum = 14 kWh; 1kg paper = 4 kWh
  const yearlyEnergyKwh = Math.round((plasticKg * 5.7 + paperKg * 4.1 + metalGlassKg * 8.5) * 12);

  const handleGenerateCertificate = () => {
    setGeneratedCert(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <section id="calculator" className="py-16 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 mb-3">
            <Leaf className="h-3.5 w-3.5 text-emerald-600" />
            <span>Ecological Footprint &amp; Carbon Abatement</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            {t.impact.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {t.impact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sliders Input Controls */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-emerald-600" />
                <span>Household / Building Parameters</span>
              </span>
              <span className="text-xs text-emerald-700 font-bold">Monthly Segregation</span>
            </h3>

            {/* Household Size */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>Household Residents</span>
                <strong className="text-slate-900">{householdMembers} Persons</strong>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                value={householdMembers}
                onChange={(e) => setHouseholdMembers(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            {/* Plastic Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>🧴 Plastic Polymers (PET / HDPE)</span>
                <strong className="text-slate-900">{plasticKg} kg / month</strong>
              </div>
              <input
                type="range"
                min="1"
                max="80"
                value={plasticKg}
                onChange={(e) => setPlasticKg(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            {/* Paper Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>📦 Paper &amp; Cardboard Packaging</span>
                <strong className="text-slate-900">{paperKg} kg / month</strong>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={paperKg}
                onChange={(e) => setPaperKg(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>

            {/* Organic Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>🍎 Kitchen Scraps &amp; Wet Compost</span>
                <strong className="text-slate-900">{organicKg} kg / month</strong>
              </div>
              <input
                type="range"
                min="5"
                max="200"
                value={organicKg}
                onChange={(e) => setOrganicKg(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            {/* Metal & Glass Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>🥫 Metal Cans &amp; Glass Bottles</span>
                <strong className="text-slate-900">{metalGlassKg} kg / month</strong>
              </div>
              <input
                type="range"
                min="1"
                max="60"
                value={metalGlassKg}
                onChange={(e) => setMetalGlassKg(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
            </div>

            {/* E-Waste Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>💻 E-Waste &amp; Used Batteries</span>
                <strong className="text-slate-900">{eWasteKg} kg / month</strong>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={eWasteKg}
                onChange={(e) => setEWasteKg(Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={handleGenerateCertificate}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-emerald-600 transition cursor-pointer"
            >
              <Award className="h-4 w-4 text-emerald-400" />
              <span>Generate Official Sustainability Certificate</span>
            </button>
          </div>

          {/* Environmental Calculations Display */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Landfill Diverted */}
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-5">
                <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                  <span>{t.impact.landfillDiverted}</span>
                  <Trash2 className="h-5 w-5 text-emerald-600" />
                </div>
                <p className="text-3xl font-black text-emerald-800">{yearlyKgDiverted.toLocaleString()} kg</p>
                <p className="text-xs text-emerald-700 font-medium mt-1">
                  ~{(yearlyKgDiverted / 1000).toFixed(2)} Metric Tons/year zero to landfill
                </p>
              </div>

              {/* Carbon Emissions Avoided */}
              <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-500/10 to-blue-500/10 p-5">
                <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                  <span>{t.impact.co2Saved}</span>
                  <Leaf className="h-5 w-5 text-sky-600" />
                </div>
                <p className="text-3xl font-black text-sky-800">{yearlyCo2Kg.toLocaleString()} kg</p>
                <p className="text-xs text-sky-700 font-medium mt-1">
                  Net greenhouse carbon footprint abated
                </p>
              </div>

              {/* Trees Equivalent */}
              <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-500/10 to-emerald-500/10 p-5">
                <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                  <span>{t.impact.treesPlanted}</span>
                  <TreePine className="h-5 w-5 text-teal-600" />
                </div>
                <p className="text-3xl font-black text-teal-800">{treesEquiv} Mature Trees</p>
                <p className="text-xs text-teal-700 font-medium mt-1">
                  Annual carbon sequestration absorption equivalent
                </p>
              </div>

              {/* Water Conserved */}
              <div className="rounded-2xl border border-cyan-200 bg-gradient-to-br from-cyan-500/10 to-sky-500/10 p-5">
                <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                  <span>{t.impact.waterSaved}</span>
                  <Droplet className="h-5 w-5 text-cyan-600" />
                </div>
                <p className="text-3xl font-black text-cyan-800">{yearlyWaterLiters.toLocaleString()} Liters</p>
                <p className="text-xs text-cyan-700 font-medium mt-1">
                  Industrial water conserved via virgin material displacement
                </p>
              </div>
            </div>

            {/* Clean Energy Metric */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-white">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-amber-900">{t.impact.energySaved}</span>
                  <p className="text-2xl font-extrabold text-amber-950">
                    {yearlyEnergyKwh.toLocaleString()} kWh Electricity
                  </p>
                </div>
              </div>
              <span className="text-xs text-amber-800 font-medium hidden sm:block">
                Powers an average EV for ~{(yearlyEnergyKwh * 5.2).toFixed(0)} km
              </span>
            </div>

            {/* Certificate Modal / Embed */}
            {generatedCert && (
              <div className="rounded-2xl border-2 border-dashed border-emerald-500 bg-emerald-950 text-white p-6 shadow-xl relative animate-fadeIn">
                <div className="flex items-center justify-between pb-4 border-b border-emerald-800">
                  <div className="flex items-center gap-2">
                    <Award className="h-6 w-6 text-amber-400" />
                    <div>
                      <h4 className="text-base font-bold text-white">
                        Official Municipal Green Citizen Certificate
                      </h4>
                      <span className="text-[11px] text-emerald-300">
                        Certificate #ECP-2026-{(yearlyKgDiverted * 7).toString().padStart(6, '0')}
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-800 px-3 py-1 text-xs font-bold text-emerald-200">
                    Grade A+ Diverter
                  </span>
                </div>

                <div className="py-4 space-y-2 text-xs sm:text-sm text-emerald-100">
                  <p>
                    This is to certify that this citizen household is officially diverting{' '}
                    <strong className="text-white">{yearlyKgDiverted.toLocaleString()} kg</strong> of municipal waste per year, eliminating{' '}
                    <strong className="text-white">{yearlyCo2Kg} kg of CO₂e</strong> emissions and conserving{' '}
                    <strong className="text-white">{yearlyWaterLiters.toLocaleString()} L</strong> of water.
                  </p>
                </div>

                <div className="pt-3 border-t border-emerald-800 flex items-center justify-between text-xs text-emerald-400">
                  <span>Authorized by Municipal Smart Grid Authority</span>
                  <button
                    type="button"
                    onClick={() => alert("Certificate ready for high-resolution print or PDF export!")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
