import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { AlertPanel } from './components/AlertPanel';
import { TacticalMap } from './components/TacticalMap';
import { AIAnalyst } from './components/AIAnalyst';
import { ThreatTrend } from './components/ThreatTrend';
import { SensorFeeds } from './components/SensorFeeds';
import { MOCK_ALERTS, MOCK_SECTORS } from './constants';
import { Alert, SectorStatus } from './types';
import { Search, Bell, User, Cpu, Wifi, Battery, ShieldCheck, Map as MapIcon, Activity, Shield, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);
  const [sectors, setSectors] = useState<SectorStatus[]>(MOCK_SECTORS);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('Dashboard');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-8">
            {/* Top Row: Stats & Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Sensors', value: '1,248', change: '+12', icon: Wifi, color: 'sky' },
                { label: 'Active Alerts', value: alerts.length, change: '-2', icon: Bell, color: 'rose' },
                { label: 'System Integrity', value: '99.4%', change: 'Stable', icon: ShieldCheck, color: 'emerald' },
                { label: 'AI Confidence', value: '92%', change: '+1.4%', icon: Cpu, color: 'indigo' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-5 flex items-center gap-4"
                >
                  <div className={`p-3 rounded-xl bg-${stat.color}-500/10 text-${stat.color}-400`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                      <span className={`text-[10px] font-bold ${stat.change.startsWith('+') ? 'text-emerald-400' : stat.change.startsWith('-') ? 'text-rose-400' : 'text-slate-400'}`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              <div className="xl:col-span-9 space-y-8">
                <TacticalMap sectors={sectors} alerts={alerts} />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <ThreatTrend />
                  <AIAnalyst alerts={alerts} />
                </div>
              </div>
              <div className="xl:col-span-3">
                <AlertPanel alerts={alerts} />
              </div>
            </div>
          </div>
        );
      case 'Tactical Map':
        return <TacticalMap sectors={sectors} alerts={alerts} />;
      case 'Sensor Feeds':
        return <SensorFeeds />;
      case 'Alert History':
        return (
          <div className="glass-card p-8 text-center space-y-4">
            <Bell size={48} className="mx-auto text-slate-600" />
            <h2 className="text-2xl font-bold text-white">Alert History</h2>
            <p className="text-slate-400">Historical logs of all border surveillance events and responses.</p>
            <div className="max-w-md mx-auto bg-slate-900/50 rounded-xl p-4 border border-slate-800">
              <p className="text-sm text-slate-500">Log visualization coming soon in the next update.</p>
            </div>
          </div>
        );
      case 'Defence Systems':
        return (
          <div className="glass-card p-8 text-center space-y-4">
            <Shield size={48} className="mx-auto text-slate-600" />
            <h2 className="text-2xl font-bold text-white">Defence Systems</h2>
            <p className="text-slate-400">Automated countermeasures and deployment protocols.</p>
            <div className="max-w-md mx-auto bg-slate-900/50 rounded-xl p-4 border border-slate-800">
              <p className="text-sm text-slate-500">System control panel is currently in read-only mode.</p>
            </div>
          </div>
        );
      case 'Configuration':
        return (
          <div className="glass-card p-8 text-center space-y-4">
            <Settings size={48} className="mx-auto text-slate-600" />
            <h2 className="text-2xl font-bold text-white">System Configuration</h2>
            <p className="text-slate-400">Manage sensor thresholds, AI parameters, and user permissions.</p>
            <div className="max-w-md mx-auto bg-slate-900/50 rounded-xl p-4 border border-slate-800">
              <p className="text-sm text-slate-500">Configuration module is locked for your current access level.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-border-bg overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/30 backdrop-blur-sm z-10">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Search sectors, sensors, or logs..." 
                className="bg-slate-800/50 border border-slate-700 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/50 w-80 transition-all"
              />
            </div>
            
            <div className="flex items-center gap-4 border-l border-slate-800 pl-6">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Cpu size={14} className="text-sky-400" />
                <span className="font-mono">AI: ACTIVE</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Wifi size={14} className="text-emerald-400" />
                <span className="font-mono">SEN: 98%</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Battery size={14} className="text-amber-400" />
                <span className="font-mono">PWR: 82%</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right mr-4">
              <p className="text-sm font-bold text-white">{currentTime.toLocaleTimeString()}</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                {currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </p>
            </div>
            
            <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900" />
            </button>
            
            <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-sky-500/20">
                <User size={20} />
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-bold text-white">Cmdr. Ramoliya</p>
                <p className="text-[10px] text-slate-500 font-bold">Strategic Ops</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
