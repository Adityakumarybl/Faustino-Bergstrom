
import React, { useState } from 'react';
import ReviewInput from './components/ReviewInput';
import SentimentChart from './components/SentimentChart';
import SummaryCard from './components/SummaryCard';
import WordCloud from './components/WordCloud';
import ChatBot from './components/ChatBot';
import { analyzeReviews } from './services/geminiService';
import { ReviewAnalysis, AnalysisStatus } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [data, setData] = useState<ReviewAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text: string) => {
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    try {
      const result = await analyzeReviews(text);
      setData(result);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze reviews. Please check your data and try again.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-xl">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">SENTIX</h1>
          </div>
          <div className="hidden sm:block text-slate-500 text-sm font-medium">
            AI-Powered Customer Insight Dashboard
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Intro Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900">Consumer Insights</h2>
            <p className="text-slate-500 mt-2 max-w-lg">
              Transform unstructured feedback into clear, visual, and actionable business intelligence in seconds.
            </p>
          </div>
          {data && (
            <div className="flex gap-4">
              <div className="px-6 py-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Positivity</p>
                <p className="text-2xl font-black text-emerald-700">{data.rawStats.positivityRate}%</p>
              </div>
              <div className="px-6 py-3 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Avg Score</p>
                <p className="text-2xl font-black text-blue-700">{data.rawStats.averageScore.toFixed(2)}</p>
              </div>
            </div>
          )}
        </div>

        {/* Input Component */}
        <ReviewInput onAnalyze={handleAnalyze} isLoading={status === AnalysisStatus.LOADING} />

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        {/* Results Grid */}
        {data && status === AnalysisStatus.SUCCESS && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Left Column: Summary & Keywords */}
            <div className="lg:col-span-4 space-y-6">
              <SummaryCard summary={data.executiveSummary} />
              <WordCloud keywords={data.topKeywords} />
            </div>

            {/* Right Column: Chart */}
            <div className="lg:col-span-8">
              <SentimentChart data={data.sentimentTrend} />
              
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h4 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-widest">Total Feedback</h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-slate-800">{data.rawStats.totalReviews}</span>
                    <span className="text-slate-400 text-sm font-medium">Reviews Analyzed</span>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h4 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-widest">Market Standing</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Based on the current sentiment profile, your customer satisfaction is 
                    <span className={`font-bold ml-1 ${data.rawStats.averageScore > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {data.rawStats.averageScore > 0.5 ? 'Exceptional' : data.rawStats.averageScore > 0 ? 'Favorable' : 'At Risk'}.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!data && status !== AnalysisStatus.LOADING && (
          <div className="py-24 flex flex-col items-center justify-center text-center opacity-40">
            <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-600">No Data Yet</h3>
            <p className="text-sm text-slate-400 mt-1">Input reviews above to generate your first report.</p>
          </div>
        )}
      </main>

      {/* Persistent ChatBot */}
      <ChatBot analysisData={data} />
    </div>
  );
};

export default App;
