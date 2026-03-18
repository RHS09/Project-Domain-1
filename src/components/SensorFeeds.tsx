import React from 'react';
import { Activity, Wifi, Zap, Thermometer, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const sensors = [
  { id: 'SN-1024', type: 'Thermal', status: 'Online', battery: '92%', signal: 'Strong', sector: 'Alpha-4' },
  { id: 'SN-1025', type: 'Motion', status: 'Online', battery: '85%', signal: 'Strong', sector: 'Alpha-4' },
  { id: 'SN-2041', type: 'Acoustic', status: 'Warning', battery: '12%', signal: 'Weak', sector: 'Beta-2' },
  { id: 'SN-3088', type: 'Optical', status: 'Online', battery: '98%', signal: 'Strong', sector: 'Gamma-9' },
  { id: 'SN-4012', type: 'Thermal', status: 'Offline', battery: '0%', signal: 'None', sector: 'Delta-1' },
];

export const SensorFeeds = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Sensor Network Status</h2>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">4 ONLINE</span>
          <span className="px-3 py-1 bg-rose-500/10 text-rose-400 text-xs font-bold rounded-full border border-rose-500/20">1 OFFLINE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sensors.map((sensor, i) => (
          <motion.div
            key={sensor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border-l-4 border-l-sky-500"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-800 rounded-lg text-sky-400">
                {sensor.type === 'Thermal' ? <Thermometer size={20} /> : 
                 sensor.type === 'Motion' ? <Activity size={20} /> : 
                 sensor.type === 'Optical' ? <Zap size={20} /> : <Shield size={20} />}
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                sensor.status === 'Online' ? 'bg-emerald-500/20 text-emerald-400' :
                sensor.status === 'Warning' ? 'bg-amber-500/20 text-amber-400' :
                'bg-rose-500/20 text-rose-400'
              }`}>
                {sensor.status}
              </span>
            </div>

            <h3 className="text-lg font-bold text-white mb-1">{sensor.id}</h3>
            <p className="text-xs text-slate-500 mb-4">{sensor.type} Sensor • {sensor.sector}</p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold">Battery</p>
                <p className="text-sm font-bold text-slate-300">{sensor.battery}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold">Signal</p>
                <p className="text-sm font-bold text-slate-300">{sensor.signal}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
