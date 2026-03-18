import React from 'react';
import { Alert } from '../types';
import { AlertTriangle, Clock, MapPin, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AlertPanelProps {
  alerts: Alert[];
}

export const AlertPanel = ({ alerts }: AlertPanelProps) => {
  return (
    <div className="w-80 h-full flex flex-col gap-4">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <ShieldAlert size={20} className="text-sky-400" />
          Live Alerts
        </h2>
        <span className="px-2 py-0.5 bg-rose-500/20 text-rose-400 text-xs font-bold rounded-full border border-rose-500/30">
          {alerts.filter(a => a.status === 'Active').length} ACTIVE
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
        <AnimatePresence mode="popLayout">
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card p-4 hover:border-slate-600 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-3">
                <div className={`p-2 rounded-lg ${
                  alert.priority === 'High' ? 'bg-rose-500/20 text-rose-400' :
                  alert.priority === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-sky-500/20 text-sky-400'
                }`}>
                  <AlertTriangle size={18} />
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <h3 className="font-bold text-slate-200 mb-1">{alert.type} Detected</h3>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <MapPin size={12} />
                  <span>{alert.sector}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Clock size={12} />
                  <span className="capitalize">{alert.status}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-between items-center">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${
                  alert.priority === 'High' ? 'text-rose-400' : 'text-slate-500'
                }`}>
                  {alert.priority} Priority
                </span>
                <button className="text-[10px] font-bold text-sky-400 hover:text-sky-300 transition-colors uppercase tracking-widest">
                  Details
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
