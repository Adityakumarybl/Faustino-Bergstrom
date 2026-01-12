
import React from 'react';

interface SummaryCardProps {
  summary: {
    overview: string;
    actionableItems: Array<{
      title: string;
      description: string;
      priority: 'high' | 'medium' | 'low';
    }>;
  };
}

const SummaryCard: React.FC<SummaryCardProps> = ({ summary }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold mb-4 text-slate-800 flex items-center gap-2">
        <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Executive Summary
      </h3>
      <p className="text-slate-600 leading-relaxed mb-8">
        {summary.overview}
      </p>

      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Top 3 Action Areas</h4>
      <div className="space-y-4">
        {summary.actionableItems.map((item, idx) => (
          <div key={idx} className="group p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <h5 className="font-bold text-slate-800">{item.title}</h5>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                item.priority === 'high' ? 'bg-rose-100 text-rose-600' :
                item.priority === 'medium' ? 'bg-amber-100 text-amber-600' :
                'bg-emerald-100 text-emerald-600'
              }`}>
                {item.priority} Priority
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SummaryCard;
