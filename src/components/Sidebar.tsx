import React from 'react';
import { Shield, Map, Activity, Bell, Settings, LogOut, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Map, label: 'Tactical Map', active: false },
  { icon: Activity, label: 'Sensor Feeds', active: false },
  { icon: Bell, label: 'Alert History', active: false },
  { icon: Shield, label: 'Defence Systems', active: false },
  { icon: Settings, label: 'Configuration', active: false },
];

export const Sidebar = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) => {
  return (
    <div className="w-64 h-screen bg-slate-900/50 border-r border-slate-800 flex flex-col p-6">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-2 bg-sky-500 rounded-lg">
          <Shield className="text-white" size={24} />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">SENTINEL</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <motion.button
            key={item.label}
            whileHover={{ x: 4 }}
            onClick={() => onTabChange(item.label)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
              activeTab === item.label 
                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </motion.button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-400 transition-colors">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};
