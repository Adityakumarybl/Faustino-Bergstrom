
import React, { useState } from 'react';

interface ReviewInputProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

const ReviewInput: React.FC<ReviewInputProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 20) return;
    onAnalyze(text);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold mb-4 text-slate-800">New Analysis</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-700 resize-none"
          placeholder="Paste customer reviews here (e.g. support emails, app store feedback, survey comments)..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {text.length} characters entered. {text.split('\n').filter(l => l.trim()).length} potential reviews.
          </p>
          <button
            type="submit"
            disabled={isLoading || text.trim().length < 20}
            className={`px-6 py-2.5 rounded-xl font-semibold text-white transition-all transform active:scale-95 ${
              isLoading || text.trim().length < 20
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : 'Generate Dashboard'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReviewInput;
