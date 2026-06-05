import React from 'react';

const SIGNAL_CONFIGS = {
  buying_interest: {
    label: 'Buying Interest',
    border: 'border-l-emerald-500',
    text: 'text-emerald-400'
  },
  objection: {
    label: 'Objection',
    border: 'border-l-rose-500',
    text: 'text-rose-400'
  },
  confusion: {
    label: 'Confusion',
    border: 'border-l-amber-500',
    text: 'text-amber-400'
  },
  positive_sentiment: {
    label: 'Positive Sentiment',
    border: 'border-l-sky-500',
    text: 'text-sky-400'
  },
  stall_tactic: {
    label: 'Stall Tactic',
    border: 'border-l-orange-500',
    text: 'text-orange-400'
  }
};

export default function SignalCard({ type, quote, tip }) {
  const config = SIGNAL_CONFIGS[type] || {
    label: type ? type.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Signal',
    border: 'border-l-slate-500',
    text: 'text-slate-400'
  };

  return (
    <div className={`p-4 bg-slate-950 border border-slate-900 border-l-4 ${config.border} rounded-r-lg space-y-3`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-sm font-bold tracking-wide ${config.text}`}>
          {config.label}
        </h3>
        <span className="text-[10px] uppercase bg-slate-900 text-slate-400 px-2 py-0.5 rounded font-mono">
          {type}
        </span>
      </div>
      <blockquote className="text-sm text-slate-300 italic border-l-2 border-slate-900 pl-3">
        "{quote}"
      </blockquote>
      <hr className="border-slate-900" />
      <div className="space-y-1">
        <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider block">
          Coaching Tip
        </span>
        <p className="text-slate-200 text-xs leading-relaxed">
          {tip}
        </p>
      </div>
    </div>
  );
}
