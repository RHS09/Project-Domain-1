import React, { useState } from 'react';
import { Sparkles, Send, Bot, Loader2 } from 'lucide-react';
import { getSurveillanceInsights } from '../services/geminiService';
import { Alert } from '../types';
import { motion } from 'motion/react';

interface AIAnalystProps {
  alerts: Alert[];
}

export const AIAnalyst = ({ alerts }: AIAnalystProps) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateInsight = async () => {
    setLoading(true);
    const result = await getSurveillanceInsights(alerts);
    setInsight(result);
    setLoading(false);
  };

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
            <Bot size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI Strategic Analyst</h2>
            <p className="text-xs text-slate-400">Powered by Gemini Intelligence</p>
          </div>
        </div>
        <button
          onClick={generateInsight}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/20"
        >
          {loading ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
          Analyze Situation
        </button>
      </div>

      <div className="flex-1 min-h-[120px] bg-gradient-to-br from-slate-900/80 to-indigo-900/20 rounded-xl p-4 border border-slate-800/50 relative overflow-hidden shadow-inner">
        {!insight && !loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-6 text-center">
            <Sparkles size={32} className="mb-2 opacity-20" />
            <p className="text-sm">Click analyze to get real-time strategic recommendations based on current sensor data.</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col gap-3">
            <div className="h-4 bg-slate-800 rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-slate-800 rounded w-full animate-pulse" />
            <div className="h-4 bg-slate-800 rounded w-1/2 animate-pulse" />
          </div>
        )}

        {insight && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap"
          >
            {insight}
          </motion.div>
        )}
      </div>
    </div>
  );
};
