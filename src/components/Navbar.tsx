import React from 'react';
import {
  Recycle,
  Sparkles,
  MapPin,
  Truck,
  Award,
  AlertTriangle,
  BarChart3,
  Globe,
  PlusCircle,
  ShieldCheck,
  Smartphone,
  Layers,
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  activeView?: string;
  setActiveView?: (view: string) => void;
  onOpenReportModal?: () => void;
  activeAlertCount?: number;
  portalMode?: 'citizen' | 'municipal';
  setPortalMode?: (mode: 'citizen' | 'municipal') => void;
  activePortal?: 'citizen' | 'municipal';
  onPortalChange?: (mode: 'citizen' | 'municipal') => void;
}

const LANGUAGES: Array<{ code: Language; label: string; flag: string }> = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिंदी (Hindi)', flag: '🇮🇳' },
  { code: 'mr', label: 'मराठी (Marathi)', flag: '🇮🇳' },
  { code: 'ta', label: 'தமிழ் (Tamil)', flag: '🇮🇳' },
  { code: 'te', label: 'తెలుగు (Telugu)', flag: '🇮🇳' },
  { code: 'bn', label: 'বাংলা (Bengali)', flag: '🇮🇳' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  onLanguageChange,
  activeView = 'home',
  setActiveView,
  onOpenReportModal,
  activeAlertCount = 3,
  portalMode,
  setPortalMode,
  activePortal,
  onPortalChange,
}) => {
  const t = translations[currentLang] || translations.en;
  const currentPortal = portalMode || activePortal || 'citizen';

  const handlePortalSwitch = (mode: 'citizen' | 'municipal') => {
    if (setPortalMode) setPortalMode(mode);
    if (onPortalChange) onPortalChange(mode);
  };

  const handleNavClick = (viewId: string) => {
    if (setActiveView) {
      setActiveView(viewId);
    }
    const element = document.getElementById(viewId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinks = [
    { id: 'home', label: t.nav.home, icon: Layers },
    { id: 'classifier', label: t.nav.classifier, icon: Sparkles },
    { id: 'tracking', label: t.nav.tracking, icon: Truck },
    { id: 'routes', label: t.nav.routes, icon: MapPin },
    { id: 'rewards', label: t.nav.rewards, icon: Award },
    { id: 'alerts', label: t.nav.alerts, icon: AlertTriangle, badge: activeAlertCount },
    { id: 'analytics', label: t.nav.analytics, icon: BarChart3 },
    { id: 'recycling', label: t.nav.recycling, icon: Recycle },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-100 bg-white/95 backdrop-blur-md shadow-xs transition-colors">
      {/* Top Gov-Tech Status Banner */}
      <div className="bg-slate-900 px-4 py-1 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Smart Municipal Grid Live
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline text-slate-400">
              Fleet Dispatch: <strong>Online (44 Active Units)</strong>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Portal Switcher */}
            <div className="flex rounded-md bg-slate-800 p-0.5 text-[11px]">
              <button
                type="button"
                id="portal-citizen-btn"
                onClick={() => handlePortalSwitch('citizen')}
                className={`px-2.5 py-0.5 rounded font-medium transition ${
                  currentPortal === 'citizen'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.nav.portalCitizen}
              </button>
              <button
                type="button"
                id="portal-municipal-btn"
                onClick={() => handlePortalSwitch('municipal')}
                className={`px-2.5 py-0.5 rounded font-medium transition ${
                  currentPortal === 'municipal'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.nav.portalMunicipal}
              </button>
            </div>

            {/* Language Picker Dropdown */}
            <div className="relative group">
              <button
                type="button"
                id="lang-switcher-btn"
                className="flex items-center gap-1 text-slate-300 hover:text-white px-2 py-0.5 rounded bg-slate-800 text-xs font-medium cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5 text-emerald-400" />
                <span>{LANGUAGES.find((l) => l.code === currentLang)?.label.split(' ')[0]}</span>
              </button>

              <div className="absolute right-0 top-full mt-1 hidden group-hover:block w-44 rounded-lg border border-slate-700 bg-slate-900 py-1 shadow-xl z-50">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between cursor-pointer transition ${
                      currentLang === lang.code
                        ? 'bg-emerald-600/30 text-emerald-300 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{lang.label}</span>
                    <span>{lang.flag}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Recycle className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-slate-900">
                {t.appName}
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                v3.2 Smart City
              </span>
            </div>
            <p className="hidden md:block text-[11px] text-slate-500">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                id={`nav-link-${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span>{link.label}</span>
                {Boolean(link.badge) && (
                  <span className="ml-1 inline-flex items-center justify-center h-4 w-4 rounded-full bg-rose-500 text-[10px] font-bold text-white">
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <button
            type="button"
            id="report-waste-top-btn"
            onClick={() => onOpenReportModal && onOpenReportModal()}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 hover:from-emerald-500 hover:to-teal-500 hover:shadow-lg transition cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">{t.nav.reportWaste}</span>
            <span className="sm:hidden">Report</span>
          </button>
        </div>
      </div>

      {/* Sub-nav row for quick jump on mobile/tablet */}
      <div className="lg:hidden flex overflow-x-auto border-t border-slate-100 px-4 py-2 space-x-2 scrollbar-none bg-slate-50/70">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = activeView === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className={`flex shrink-0 items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                isActive
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              <Icon className="h-3 w-3" />
              <span>{link.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
