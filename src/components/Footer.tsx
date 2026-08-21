import React from 'react';
import {
  Recycle,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Heart,
  Globe,
  Award,
} from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onLanguageChange }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-md">
                <Recycle className="h-5 w-5" />
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                PRITHVEX <span className="text-emerald-400">Smart City</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Smart Waste Management and Circular Resource Orchestration platform. Bridging citizens, municipal fleet dispatch, and certified material recovery facilities.
            </p>
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
              <ShieldCheck className="h-4 w-4" />
              <span>Smart City Certified &bull; ISO 14001 Compliant</span>
            </div>
          </div>

          {/* Quick Civic Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Platform Modules
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#classifier" className="hover:text-emerald-400 transition">
                  Waste Material Scanner &amp; Catalog
                </a>
              </li>
              <li>
                <a href="#tracking" className="hover:text-emerald-400 transition">
                  Live Fleet &amp; Smart Bins Map
                </a>
              </li>
              <li>
                <a href="#routes" className="hover:text-emerald-400 transition">
                  Dynamic Route Optimizer
                </a>
              </li>
              <li>
                <a href="#recycling" className="hover:text-emerald-400 transition">
                  Recycling Hub &amp; MRF Directory
                </a>
              </li>
              <li>
                <a href="#rewards" className="hover:text-emerald-400 transition">
                  Citizen Eco-Points &amp; Leaderboard
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-emerald-400 transition">
                  Carbon Abatement Calculator
                </a>
              </li>
            </ul>
          </div>

          {/* Municipal Operations & Hotlines */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Emergency &amp; Operations
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span>24/7 Waste Hotline: <strong>1800-PRITHVEX</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                <span>dispatch@prithvex.smartcity.gov</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                <span>Municipal ESG Tech Center, Tower 4</span>
              </li>
              <li>
                <a href="#alerts" className="text-rose-400 hover:text-rose-300 font-semibold">
                  🚨 Report Overflow / Illegal Dumping
                </a>
              </li>
            </ul>
          </div>

          {/* Multilingual Switcher */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-emerald-400" />
              <span>Multilingual Citizen App</span>
            </h4>
            <p className="text-[11px] text-slate-400 mb-3">
              Switch languages instantly across all citizen guidance, scanner instructions, and rewards:
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिंदी (Hindi)' },
                { code: 'mr', label: 'मराठी (Marathi)' },
                { code: 'ta', label: 'தமிழ் (Tamil)' },
                { code: 'te', label: 'తెలుగు (Telugu)' },
                { code: 'bn', label: 'বাংলা (Bengali)' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code as Language)}
                  className={`px-2 py-1.5 rounded-lg text-left text-[11px] font-medium transition cursor-pointer ${
                    currentLang === lang.code
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} PRITHVEX AI Smart Waste Platform. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400">Smart City Governance Protocol v3.4</span>
            <span>&bull;</span>
            <span className="hover:text-slate-400">Zero-Landfill Mission</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
