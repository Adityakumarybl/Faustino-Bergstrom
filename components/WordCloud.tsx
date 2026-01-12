
import React from 'react';

interface WordCloudProps {
  keywords: Array<{ text: string; size: number; sentiment: 'positive' | 'negative' | 'neutral' }>;
}

const WordCloud: React.FC<WordCloudProps> = ({ keywords }) => {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-emerald-500 hover:text-emerald-600';
      case 'negative': return 'text-rose-500 hover:text-rose-600';
      default: return 'text-slate-500 hover:text-slate-600';
    }
  };

  const getSentimentBg = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-emerald-50';
      case 'negative': return 'bg-rose-50';
      default: return 'bg-slate-50';
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold mb-6 text-slate-800">Voice of the Customer</h3>
      <div className="flex flex-wrap gap-3 items-center justify-center p-4 min-h-[250px]">
        {keywords.map((word, idx) => (
          <span
            key={idx}
            className={`px-4 py-2 rounded-full font-medium transition-all cursor-default ${getSentimentBg(word.sentiment)} ${getSentimentColor(word.sentiment)}`}
            style={{ 
              fontSize: `${Math.max(0.875, Math.min(2.5, word.size / 20))}rem`,
              opacity: 0.7 + (word.size / 100)
            }}
          >
            {word.text}
          </span>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-3 gap-2 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Praises
        </div>
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-slate-400"></span> Neutral
        </div>
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500"></span> Complaints
        </div>
      </div>
    </div>
  );
};

export default WordCloud;
