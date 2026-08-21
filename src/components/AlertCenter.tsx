import React, { useState } from 'react';
import {
  AlertTriangle,
  Flame,
  ShieldAlert,
  Clock,
  Truck,
  CheckCircle,
  Filter,
  UserCheck,
  Send,
} from 'lucide-react';
import { AlertItem, Language } from '../types';
import { INITIAL_ALERTS } from '../data/mockData';

interface AlertCenterProps {
  currentLang: Language;
}

export const AlertCenter: React.FC<AlertCenterProps> = ({ currentLang }) => {
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [filterSeverity, setFilterSeverity] = useState<string>('All');
  const [filterType, setFilterType] = useState<string>('All');
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const handleDispatch = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId
          ? { ...a, status: 'Dispatched', assignedUnit: 'ECO-ALPHA-01' }
          : a
      )
    );
    setActionSuccess(`Emergency unit ECO-ALPHA-01 dispatched to resolve Alert #${alertId}`);
    setTimeout(() => setActionSuccess(null), 4000);
  };

  const handleResolve = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: 'Resolved' } : a))
    );
    setActionSuccess(`Alert #${alertId} marked as inspected & resolved.`);
    setTimeout(() => setActionSuccess(null), 4000);
  };

  const filteredAlerts = alerts.filter((a) => {
    if (filterSeverity !== 'All' && a.severity !== filterSeverity) return false;
    if (filterType !== 'All' && a.type !== filterType) return false;
    return true;
  });

  return (
    <section id="alerts" className="py-16 bg-slate-900 text-white border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-950 px-3 py-1 text-xs font-semibold text-rose-400 border border-rose-800/60 mb-2">
              <ShieldAlert className="h-3.5 w-3.5 text-rose-400 animate-pulse" />
              <span>Priority Anomaly &amp; Overflow Command</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
              Overflow &amp; Irregular Collection Alert Center
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-2xl">
              Real-time monitoring of sensor-equipped bins, thermal alerts, and citizen reports with automated authority escalation.
            </p>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:outline-hidden"
            >
              <option value="All">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
            </select>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:outline-hidden"
            >
              <option value="All">All Alert Types</option>
              <option value="overflow">Bin Overflow</option>
              <option value="illegal_dumping">Illegal Dumping</option>
              <option value="delayed_pickup">Delayed Pickup</option>
              <option value="temperature_spike">Thermal Fire Anomaly</option>
            </select>
          </div>
        </div>

        {actionSuccess && (
          <div className="mb-6 rounded-xl bg-emerald-950/80 border border-emerald-500/40 p-3.5 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
        )}

        {/* Priority Alerts Table / Cards */}
        <div className="space-y-3">
          {filteredAlerts.map((alert) => {
            const isCritical = alert.severity === 'Critical';
            const isHigh = alert.severity === 'High';
            const badgeBg = isCritical
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
              : isHigh
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              : 'bg-blue-500/20 text-blue-300 border-blue-500/40';

            return (
              <div
                key={alert.id}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 hover:border-slate-700 transition"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${badgeBg}`}>
                      {alert.severity} Priority
                    </span>
                    <span className="text-xs font-mono text-slate-400">{alert.id}</span>
                    <span className="text-xs text-slate-500">• {alert.timestamp}</span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">
                      {alert.ward}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white">{alert.title}</h3>
                  <p className="text-xs text-slate-400">{alert.location}</p>
                  <p className="text-xs text-slate-300 font-normal leading-relaxed">{alert.details}</p>

                  <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                    <span>Source: <strong>{alert.reportedBy}</strong></span>
                    {alert.assignedUnit && (
                      <span className="text-emerald-400 font-semibold">
                        Assigned Unit: {alert.assignedUnit}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Controls */}
                <div className="flex flex-wrap lg:flex-col items-end gap-2 shrink-0">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      alert.status === 'Active'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : alert.status === 'Dispatched'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    Status: {alert.status}
                  </span>

                  <div className="flex gap-2">
                    {alert.status === 'Active' && (
                      <button
                        type="button"
                        onClick={() => handleDispatch(alert.id)}
                        className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-rose-500 transition cursor-pointer"
                      >
                        <Truck className="h-3.5 w-3.5" />
                        <span>Dispatch Unit</span>
                      </button>
                    )}

                    {alert.status !== 'Resolved' && (
                      <button
                        type="button"
                        onClick={() => handleResolve(alert.id)}
                        className="flex items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700 transition cursor-pointer"
                      >
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Mark Resolved</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
