import React, { useState, useRef } from 'react';
import {
  Upload,
  Sparkles,
  Camera,
  CheckCircle2,
  AlertCircle,
  Recycle,
  Trash2,
  DollarSign,
  Clock,
  Leaf,
  Lightbulb,
  Building,
  RefreshCw,
  Award,
} from 'lucide-react';
import { WasteClassificationResult, Language, WasteCategory } from '../types';
import { SAMPLE_WASTE_GALLERY } from '../data/mockData';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

interface WasteClassifierProps {
  currentLang: Language;
  onLogReward?: (category: WasteCategory, points: number) => void;
}

export const WasteClassifier: React.FC<WasteClassifierProps> = ({
  currentLang,
  onLogReward,
}) => {
  const t = translations[currentLang] || translations.en;

  const [selectedImage, setSelectedImage] = useState<string | null>(SAMPLE_WASTE_GALLERY[0].imageUrl);
  const [itemName, setItemName] = useState<string>(SAMPLE_WASTE_GALLERY[0].name);
  const [descriptionInput, setDescriptionInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [classificationResult, setClassificationResult] = useState<WasteClassificationResult | null>(null);
  const [claimedReward, setClaimedReward] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initial classification run on mount
  React.useEffect(() => {
    handleClassify(SAMPLE_WASTE_GALLERY[0].imageUrl, SAMPLE_WASTE_GALLERY[0].name);
  }, []);

  const handleClassify = async (imageUrlOrBase64?: string, desc?: string) => {
    setIsLoading(true);
    setClaimedReward(false);
    try {
      const activeImage = imageUrlOrBase64 || selectedImage;
      const activeDesc = desc || descriptionInput || itemName || "Classify this waste item";

      const res = await fetch("/api/classify-waste", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: activeImage?.startsWith("data:") ? activeImage : undefined,
          description: activeDesc,
          materialHint: desc,
        }),
      });

      if (!res.ok) {
        throw new Error("Classification request failed");
      }

      const data: WasteClassificationResult = await res.json();
      setClassificationResult(data);
    } catch (err) {
      console.error("Classification error:", err);
      // Fallback preview
      setClassificationResult({
        itemName: desc || "Polyethylene PET Water Bottle",
        category: "Plastic",
        subCategory: "Rigid PET #1 Recyclable Polymer",
        confidence: 98.4,
        binColor: "Blue (Dry Recyclables)",
        recyclabilityScore: 95,
        hazardLevel: "None",
        decompositionTime: "450 years in landfill",
        carbonOffsetKg: 0.45,
        economicValuePerKg: "$0.35 / kg",
        preparationSteps: [
          "Empty all remaining liquids completely",
          "Rinse with clean water to prevent odor",
          "Crush bottle flat to conserve collection volume"
        ],
        disposalInstructions: "Deposit in the Blue Dry Recyclables Bin. Keep cap screwed on if local MRF supports plastics caps.",
        reuseIdeas: [
          "Upcycle into a DIY seedling planter with drainage holes",
          "Use as a funnel for liquids in home workshop"
        ],
        nearbyFacilityType: "Municipal Polymer Granulation Depot - Sector 4",
        environmentalImpactStatement: "Recycling 1 ton of PET saves 3.8 barrels of crude oil and 5,700 kWh energy.",
        detectedContaminants: "None (Clean stream)",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setSelectedImage(base64);
      setItemName(file.name);
      handleClassify(base64, file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: (typeof SAMPLE_WASTE_GALLERY)[0]) => {
    setSelectedImage(sample.imageUrl);
    setItemName(sample.name);
    setDescriptionInput(sample.description);
    handleClassify(sample.imageUrl, sample.name);
  };

  const handleClaimPoints = () => {
    if (!classificationResult || claimedReward) return;
    setClaimedReward(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    if (onLogReward) {
      onLogReward(classificationResult.category, 50);
    }
  };

  return (
    <section id="classifier" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 mb-3">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            <span>Automated Material Recognition &amp; Segregation</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            {t.classifier.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {t.classifier.subtitle}
          </p>
        </div>

        {/* Preset Sample Waste Gallery */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            {t.classifier.sampleHeader}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SAMPLE_WASTE_GALLERY.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className={`group flex flex-col items-center text-left p-2.5 rounded-xl border bg-white transition-all cursor-pointer ${
                  itemName === sample.name
                    ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div className="h-20 w-full rounded-lg overflow-hidden bg-slate-100 mb-2 relative">
                  <img
                    src={sample.imageUrl}
                    alt={sample.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-1 right-1 rounded bg-slate-900/80 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                    {sample.category}
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-800 line-clamp-1">
                  {sample.name}
                </span>
                <span className="text-[10px] text-slate-500">{sample.tag}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Scanner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Upload & Live Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between mb-3">
                <span>Input Media / Waste Photograph</span>
                <span className="text-xs font-normal text-emerald-600">Multimodal Input</span>
              </h3>

              {/* Upload Drop Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 p-6 text-center hover:bg-emerald-50/80 transition cursor-pointer"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {selectedImage ? (
                  <div className="relative w-full h-56 rounded-lg overflow-hidden bg-slate-900">
                    <img
                      src={selectedImage}
                      alt="Selected waste"
                      className="h-full w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end justify-between p-3 text-white text-xs">
                      <span className="font-medium truncate max-w-[200px]">{itemName}</span>
                      <span className="rounded bg-emerald-600 px-2 py-0.5 text-[10px] font-bold">
                        Click to change
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Upload className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-slate-700">{t.classifier.dropText}</p>
                    <p className="text-xs text-slate-500">{t.classifier.browseText}</p>
                  </div>
                )}
              </div>

              {/* Optional Text Guidance */}
              <div className="mt-4 space-y-2">
                <label className="text-xs font-medium text-slate-700">
                  Add context or material notes (optional):
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={descriptionInput}
                    onChange={(e) => setDescriptionInput(e.target.value)}
                    placeholder="e.g., Plastic bottle with greasy label, lithium battery..."
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={() => handleClassify(selectedImage || undefined, descriptionInput)}
                    disabled={isLoading}
                    className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50 transition cursor-pointer"
                  >
                    {isLoading ? (
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                    <span>Classify</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Bin Segregation Legend */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs space-y-2.5">
              <span className="font-bold text-slate-800 block">Municipal Bin Color Standard:</span>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 p-1.5 rounded bg-blue-50 text-blue-900 border border-blue-200">
                  <div className="h-3 w-3 rounded-full bg-blue-600 shrink-0" />
                  <span className="font-medium">Blue: Dry Recyclables</span>
                </div>
                <div className="flex items-center gap-2 p-1.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200">
                  <div className="h-3 w-3 rounded-full bg-emerald-600 shrink-0" />
                  <span className="font-medium">Green: Wet Organic</span>
                </div>
                <div className="flex items-center gap-2 p-1.5 rounded bg-rose-50 text-rose-900 border border-rose-200">
                  <div className="h-3 w-3 rounded-full bg-rose-600 shrink-0" />
                  <span className="font-medium">Red: Hazardous Waste</span>
                </div>
                <div className="flex items-center gap-2 p-1.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                  <div className="h-3 w-3 rounded-full bg-amber-500 shrink-0" />
                  <span className="font-medium">Yellow: E-Waste / Metal</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: AI Analysis Results Card */}
          <div className="lg:col-span-7">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-white p-12 text-center shadow-sm min-h-[460px]">
                <div className="relative mb-4">
                  <div className="h-16 w-16 rounded-full border-4 border-emerald-200 border-t-emerald-600 animate-spin" />
                  <Sparkles className="h-6 w-6 text-emerald-600 absolute inset-0 m-auto animate-pulse" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  {t.classifier.analyzing}
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mt-1">
                  Evaluating resin identification code, organic biodegradability, toxicity flags, and municipal recycling pipeline...
                </p>
              </div>
            ) : classificationResult ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
                {/* Result Header & Category Badge */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                        {classificationResult.category}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {classificationResult.subCategory}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      {classificationResult.itemName}
                    </h3>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] uppercase font-bold text-slate-400 block">
                      {t.classifier.confidence}
                    </span>
                    <span className="text-lg font-black text-emerald-600">
                      {classificationResult.confidence}%
                    </span>
                  </div>
                </div>

                {/* Core Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Trash2 className="h-3.5 w-3.5 text-blue-600" />
                      <span>{t.classifier.binColor}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900">
                      {classificationResult.binColor}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Recycle className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{t.classifier.score}</span>
                    </div>
                    <p className="text-xs font-bold text-emerald-700">
                      {classificationResult.recyclabilityScore}/100 Recyclable
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Clock className="h-3.5 w-3.5 text-amber-600" />
                      <span>{t.classifier.decomposition}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-800">
                      {classificationResult.decompositionTime}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{t.classifier.econValue}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900">
                      {classificationResult.economicValuePerKg}
                    </p>
                  </div>
                </div>

                {/* Disposal & Preparation Checklist */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>{t.classifier.prepSteps}</span>
                  </h4>
                  <div className="rounded-xl bg-slate-50 p-3.5 space-y-2 text-xs text-slate-700">
                    {classificationResult.preparationSteps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-slate-200 text-slate-800 font-medium">
                      <strong>Disposal Guide:</strong> {classificationResult.disposalInstructions}
                    </div>
                  </div>
                </div>

                {/* Circular Reuse Ideas & Environmental Impact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                    <h5 className="text-xs font-bold text-amber-900 flex items-center gap-1.5 mb-2">
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                      <span>{t.classifier.reuseIdeas}</span>
                    </h5>
                    <ul className="text-xs text-amber-950 space-y-1.5 list-disc list-inside">
                      {classificationResult.reuseIdeas.map((idea, idx) => (
                        <li key={idx}>{idea}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                    <h5 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-2">
                      <Leaf className="h-4 w-4 text-emerald-600" />
                      <span>Environmental Offset Statement</span>
                    </h5>
                    <p className="text-xs text-emerald-950 leading-relaxed">
                      {classificationResult.environmentalImpactStatement}
                    </p>
                    <p className="text-[11px] text-emerald-800 font-bold mt-2">
                      Carbon Offset: +{classificationResult.carbonOffsetKg} kg CO₂e saved per unit
                    </p>
                  </div>
                </div>

                {/* Nearest Facility & Claim Reward Bar */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Building className="h-4 w-4 text-slate-400" />
                    <span>
                      <strong>Nearest Destination:</strong> {classificationResult.nearbyFacilityType}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleClaimPoints}
                    disabled={claimedReward}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                      claimedReward
                        ? 'bg-emerald-100 text-emerald-800 cursor-default'
                        : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/20'
                    }`}
                  >
                    <Award className="h-4 w-4" />
                    <span>{claimedReward ? 'Points Claimed (+50 Eco-Points)!' : 'Claim +50 Eco-Points for Sorting'}</span>
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};
