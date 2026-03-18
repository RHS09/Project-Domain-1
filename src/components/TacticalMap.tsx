import React, { useState, useEffect } from 'react';
import { SectorStatus, Alert } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, Radar, Target, Crosshair } from 'lucide-react';

interface TacticalMapProps {
  sectors: SectorStatus[];
  alerts: Alert[];
}

export const TacticalMap = ({ sectors, alerts }: TacticalMapProps) => {
  const [viewMode, setViewMode] = useState<'grid' | 'spatial'>('grid');
  const [sensorPings, setSensorPings] = useState<{ id: number; x: number; y: number }[]>([]);

  // Simulate real-time sensor activity
  useEffect(() => {
    const interval = setInterval(() => {
      const newPings = Array.from({ length: 8 }).map((_, i) => ({
        id: Math.random(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      }));
      setSensorPings(newPings);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card p-6 flex-1 flex flex-col min-h-[450px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Tactical Surveillance Map</h2>
          <p className="text-sm text-slate-400">Real-time spatial analysis and sector status</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-slate-800/50 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'grid' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid size={14} />
              Grid
            </button>
            <button
              onClick={() => setViewMode('spatial')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'spatial' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Radar size={14} />
              Spatial
            </button>
          </div>

          <div className="hidden md:flex gap-4 border-l border-slate-800 pl-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] uppercase font-bold text-slate-500">Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-[10px] uppercase font-bold text-slate-500">Warning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-[10px] uppercase font-bold text-slate-500">Critical</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden rounded-xl bg-slate-900/40 border border-slate-800/50">
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="absolute inset-0 p-4 grid grid-cols-5 gap-4"
            >
              {sectors.map((sector) => (
                <motion.div
                  key={sector.id}
                  whileHover={{ scale: 1.02 }}
                  className={`relative p-4 rounded-xl border flex flex-col justify-between transition-all ${
                    sector.status === 'Critical' ? 'bg-rose-500/5 border-rose-500/20' :
                    sector.status === 'Warning' ? 'bg-amber-500/5 border-amber-500/20' :
                    'bg-emerald-500/5 border-emerald-500/20'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono font-bold text-slate-500">{sector.id}</span>
                    {sector.status !== 'Secure' && (
                      <div className="status-pulse">
                        <span className={`status-pulse-inner ${
                          sector.status === 'Critical' ? 'bg-rose-400' : 'bg-amber-400'
                        }`} />
                        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                          sector.status === 'Critical' ? 'bg-rose-500' : 'bg-amber-500'
                        }`} />
                      </div>
                    )}
                  </div>

                  <div className="mt-2">
                    <h3 className="text-sm font-bold text-slate-200">{sector.name}</h3>
                    <div className="mt-2 w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${sector.riskLevel}%` }}
                        className={`h-full ${
                          sector.riskLevel > 70 ? 'bg-rose-500' :
                          sector.riskLevel > 30 ? 'bg-amber-500' :
                          'bg-emerald-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex justify-between items-end">
                    <div>
                      <p className="text-[8px] text-slate-500 uppercase font-bold">Risk</p>
                      <p className="text-xs font-bold text-slate-300">{sector.riskLevel}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[8px] text-slate-500 uppercase font-bold">Alerts</p>
                      <p className="text-xs font-bold text-slate-300">{sector.activeAlerts}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="spatial"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Radar Background */}
              <div className="relative w-[400px] h-[400px] border border-slate-700/50 rounded-full flex items-center justify-center">
                <div className="absolute inset-0 border border-slate-700/30 rounded-full scale-75" />
                <div className="absolute inset-0 border border-slate-700/20 rounded-full scale-50" />
                <div className="absolute inset-0 border border-slate-700/10 rounded-full scale-25" />
                
                {/* Radar Sweep */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-sky-500/20 to-transparent origin-center rounded-full"
                  style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 100%)' }}
                />

                {/* Crosshairs */}
                <div className="absolute h-full w-px bg-slate-700/30" />
                <div className="absolute w-full h-px bg-slate-700/30" />

                {/* Simulated Sensor Pings */}
                {sensorPings.map((ping) => (
                  <motion.div
                    key={ping.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
                    transition={{ duration: 2 }}
                    className="absolute w-1.5 h-1.5 bg-sky-400/40 rounded-full"
                    style={{ left: `${ping.x}%`, top: `${ping.y}%` }}
                  />
                ))}

                {/* Active Alerts */}
                {alerts.map((alert) => (
                  <motion.div
                    key={alert.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute z-10 group"
                    style={{ left: `${alert.coordinates.x}%`, top: `${alert.coordinates.y}%` }}
                  >
                    <div className="relative">
                      <motion.div
                        animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className={`absolute -inset-2 rounded-full ${
                          alert.priority === 'High' ? 'bg-rose-500' : 'bg-amber-500'
                        }`}
                      />
                      <div className={`relative p-1.5 rounded-full shadow-lg ${
                        alert.priority === 'High' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-white'
                      }`}>
                        <Target size={12} />
                      </div>
                      
                      {/* Alert Label */}
                      <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 px-2 py-1 rounded text-[10px] font-bold">
                          <span className="text-white">{alert.type}</span>
                          <span className="text-slate-500 ml-2">{alert.sector}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Center Point */}
                <div className="relative z-20 p-2 bg-slate-900 border border-slate-700 rounded-full">
                  <Crosshair size={16} className="text-sky-400" />
                </div>
              </div>

              {/* Spatial Overlay Info */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Tracking</p>
                  <p className="text-xs text-slate-300 font-mono">SCANNING SECTORS ALPHA-EPSILON...</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Confidence</p>
                  <p className="text-xs text-emerald-400 font-mono">98.2% ACCURACY</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
