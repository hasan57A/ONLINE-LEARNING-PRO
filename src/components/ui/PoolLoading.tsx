import React from 'react';

export const PoolLoading: React.FC = () => (
  <div className="oe-panel rounded-3xl p-10 flex flex-col items-center justify-center gap-3 text-center">
    <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-amber-400 animate-spin" />
    <p className="text-sm font-semibold text-slate-200">Loading data...</p>
    <p className="text-xs text-slate-500">Preparing the generator database. This takes a few seconds the first time.</p>
  </div>
);
