import React, { useState } from 'react';
import TranscriptForm from './components/TranscriptForm';
import SignalCard from './components/SignalCard';

export default function App() {
  const [signals, setSignals] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyse = async (transcript) => {
    setLoading(true);
    setError(null);
    setSignals(null);

    try {
      const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiBaseUrl}/analyse`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ transcript }),
      });

      if (!response.ok) {
        let errData;
        try {
          errData = await response.json();
        } catch {
          throw new Error(`Server returned status ${response.status}`);
        }
        const errMsg = errData.detail 
          ? (typeof errData.detail === 'object' ? errData.detail.detail || JSON.stringify(errData.detail) : errData.detail)
          : errData.error || 'Failed to analyze transcript';
          
        throw new Error(errMsg);
      }

      const data = await response.json();
      setSignals(data.signals || []);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please check your backend connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto flex flex-col justify-between">
      <div className="space-y-8">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="inline-flex items-center bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider">
            Powered by Gemini 2.5 Flash
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            NimitAI <span className="text-blue-500">·</span> Signal Detector
          </h1>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Analyze call transcripts to extract buying interest, objections, confusion, sentiment, and stall tactics with coaching tips.
          </p>
        </header>

        {/* Form panel */}
        <section className="bg-slate-900 border border-slate-800/80 p-5 sm:p-6 rounded-xl shadow-md">
          <TranscriptForm onSubmit={handleAnalyse} loading={loading} />
        </section>

        {/* Error Banner */}
        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Results */}
        <section className="space-y-4">
          {signals !== null && (
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h2 className="text-sm font-bold text-slate-300">
                Detected Signals ({signals.length})
              </h2>
              {signals.length > 0 && (
                <button
                  onClick={() => setSignals(null)}
                  className="text-xs text-slate-500 hover:text-slate-400 font-semibold"
                >
                  Clear Results
                </button>
              )}
            </div>
          )}

          {signals !== null && signals.length === 0 && (
            <div className="p-8 text-center text-slate-500 border border-dashed border-slate-800 rounded-lg text-sm">
              No sales signals detected in the transcript.
            </div>
          )}

          {signals && signals.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {signals.map((signal, index) => (
                <SignalCard
                  key={index}
                  type={signal.type}
                  quote={signal.quote}
                  tip={signal.tip}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <footer className="text-center text-[10px] text-slate-650 mt-12 pt-6 border-t border-slate-900">
        &copy; {new Date().getFullYear()} NimitAI. All rights reserved.
      </footer>
    </div>
  );
}
