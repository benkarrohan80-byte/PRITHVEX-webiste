import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WasteClassifier } from './components/WasteClassifier';
import { LiveTrackingMap } from './components/LiveTrackingMap';
import { RouteOptimizer } from './components/RouteOptimizer';
import { RecyclingAdvisor } from './components/RecyclingAdvisor';
import { CitizenRewards } from './components/CitizenRewards';
import { AlertCenter } from './components/AlertCenter';
import { WasteHotspotsMap } from './components/WasteHotspotsMap';
import { ImpactCalculator } from './components/ImpactCalculator';
import { PredictiveForecasting } from './components/PredictiveForecasting';
import { MunicipalDashboard } from './components/MunicipalDashboard';
import { Footer } from './components/Footer';
import { Language, UserRole, WasteCategory } from './types';
import {
  X,
  AlertTriangle,
  Upload,
  MapPin,
  CheckCircle2,
  Send,
  Camera,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activePortal, setActivePortal] = useState<UserRole>('citizen');
  const [activeView, setActiveView] = useState<string>('home');
  const [globalNotice, setGlobalNotice] = useState<string | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);

  // Waste Anomaly report modal form state
  const [reportType, setReportType] = useState<string>('Overflowing Public Bin');
  const [reportWard, setReportWard] = useState<string>('Ward 2 - Downtown Core');
  const [reportDesc, setReportDesc] = useState<string>('');
  const [reportPhotoName, setReportPhotoName] = useState<string | null>(null);
  const [reportSuccess, setReportSuccess] = useState<boolean>(false);

  const handleLogReward = (category: WasteCategory, points: number) => {
    setGlobalNotice(`+${points} Eco-Points added to your Citizen Wallet for segregating ${category}!`);
    setTimeout(() => setGlobalNotice(null), 4500);
  };

  const handleReportMissed = (location: string) => {
    setGlobalNotice(`Missed pickup ticket filed for ${location}. Priority response initiated.`);
    setTimeout(() => setGlobalNotice(null), 5000);
  };

  const handleViewChange = (viewId: string) => {
    setActiveView(viewId);
    // If switching to municipal dashboard or route tools while in citizen mode, automatically open municipal portal if needed
    if (['analytics', 'routes', 'predictive', 'alerts'].includes(viewId) && activePortal === 'citizen') {
      setActivePortal('municipal');
    }
    setTimeout(() => {
      const el = document.getElementById(viewId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSuccess(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
    setGlobalNotice(`Ticket #${Math.floor(1000 + Math.random() * 9000)} generated for ${reportType} in ${reportWard}. Dispatch notified!`);
    setTimeout(() => {
      setReportSuccess(false);
      setIsReportModalOpen(false);
      setReportDesc('');
      setReportPhotoName(null);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-white">
      {/* Top Banner Notice if active */}
      {globalNotice && (
        <div className="bg-emerald-600 text-white text-xs font-bold text-center py-2 px-4 sticky top-0 z-50 shadow-md flex items-center justify-center gap-2 animate-fadeIn">
          <span>🎉</span>
          <span>{globalNotice}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        activeView={activeView}
        setActiveView={handleViewChange}
        portalMode={activePortal}
        setPortalMode={setActivePortal}
        activePortal={activePortal}
        onPortalChange={setActivePortal}
        onOpenReportModal={() => setIsReportModalOpen(true)}
      />

      <main className="flex-1">
        {/* Universal Hero Section */}
        <HeroSection
          currentLang={currentLang}
          onGetStarted={() => handleViewChange('classifier')}
          onReportWaste={() => setIsReportModalOpen(true)}
          onViewDashboard={() => {
            setActivePortal('municipal');
            handleViewChange('analytics');
          }}
        />

        {/* Portal-Sensitive Section Flow */}
        {activePortal === 'citizen' ? (
          <>
            {/* Citizen Focused Sequence */}
            <WasteClassifier
              currentLang={currentLang}
              onLogReward={handleLogReward}
            />

            <LiveTrackingMap
              currentLang={currentLang}
              onReportMissed={handleReportMissed}
            />

            <CitizenRewards currentLang={currentLang} />

            <RecyclingAdvisor currentLang={currentLang} />

            <ImpactCalculator currentLang={currentLang} />

            <WasteHotspotsMap currentLang={currentLang} />
          </>
        ) : (
          <>
            {/* Municipal & Logistics Authority Command Sequence */}
            <MunicipalDashboard currentLang={currentLang} />

            <RouteOptimizer currentLang={currentLang} />

            <PredictiveForecasting currentLang={currentLang} />

            <AlertCenter currentLang={currentLang} />

            <LiveTrackingMap
              currentLang={currentLang}
              onReportMissed={handleReportMissed}
            />

            <WasteHotspotsMap currentLang={currentLang} />

            <WasteClassifier
              currentLang={currentLang}
              onLogReward={handleLogReward}
            />

            <RecyclingAdvisor currentLang={currentLang} />
          </>
        )}
      </main>

      {/* Incident / Waste Anomaly Report Modal */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              id="close-report-modal-btn"
              onClick={() => setIsReportModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {reportSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Report Logged Successfully!
                </h3>
                <p className="text-sm text-slate-600">
                  Municipal sanitation ward inspector and nearest compaction crew have been notified.
                </p>
                <div className="inline-block rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 border border-emerald-200">
                  +15 Citizen Karma Points awarded
                </div>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Report Waste Anomaly or Overflow</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Direct Citizen Municipal Dispatch
                </h3>
                <p className="text-xs text-slate-500">
                  Report illegal dumping, overflowing bins, hazardous spills, or missed collections to trigger priority cleanup.
                </p>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Anomaly Category
                    </label>
                    <select
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-hidden"
                    >
                      <option value="Overflowing Public Bin">Overflowing Public Bin</option>
                      <option value="Illegal Roadside Dumping">Illegal Roadside Dumping</option>
                      <option value="Hazardous or Chemical Waste Spill">Hazardous or Chemical Waste Spill</option>
                      <option value="Missed Scheduled Pickup">Missed Scheduled Pickup</option>
                      <option value="Damaged Smart IoT Bin">Damaged Smart IoT Bin</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Municipal Ward / Neighborhood
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <select
                        value={reportWard}
                        onChange={(e) => setReportWard(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-hidden"
                      >
                        <option value="Ward 1 - Northern Harbor">Ward 1 - Northern Harbor</option>
                        <option value="Ward 2 - Downtown Core">Ward 2 - Downtown Core</option>
                        <option value="Ward 3 - Green Valley">Ward 3 - Green Valley</option>
                        <option value="Ward 4 - Metro Tech Park">Ward 4 - Metro Tech Park</option>
                        <option value="Ward 5 - Industrial Corridor">Ward 5 - Industrial Corridor</option>
                        <option value="Ward 6 - Old City Market">Ward 6 - Old City Market</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Details / Specific Location Note
                    </label>
                    <textarea
                      value={reportDesc}
                      onChange={(e) => setReportDesc(e.target.value)}
                      rows={2}
                      placeholder="e.g. Near bus stop #14, green organic bin overflowing onto sidewalk..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-hidden resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Attach Photo (Optional)
                    </label>
                    <div
                      onClick={() => setReportPhotoName('incident_photo_geo_tagged.jpg')}
                      className="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/40 transition"
                    >
                      {reportPhotoName ? (
                        <div className="flex items-center justify-center gap-2 text-xs text-emerald-700 font-semibold">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span>{reportPhotoName} attached with GPS metadata</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                          <Camera className="h-4 w-4 text-slate-400" />
                          <span>Click to attach photo or camera capture</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setIsReportModalOpen(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    id="submit-anomaly-report-btn"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500 shadow-md shadow-emerald-600/20 transition cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Submit Priority Report</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
      />
    </div>
  );
}
