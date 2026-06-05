import React, { useState } from 'react';

const EXAMPLE_TRANSCRIPT = `Rep: Pricing is $499/seat/month.
Prospect: That seems steep. We pay under $200 currently.
Rep: If your team closes one extra deal per quarter, it pays for itself 10x.
Prospect: Send me a pricing deck and I'll get back to you.`;

export default function TranscriptForm({ onSubmit, loading }) {
  const [transcript, setTranscript] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (transcript.trim()) {
      onSubmit(transcript);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label htmlFor="transcript" className="text-sm font-medium text-slate-300">
            Meeting Transcript
          </label>
          <button
            type="button"
            onClick={() => setTranscript(EXAMPLE_TRANSCRIPT)}
            disabled={loading}
            className="text-xs text-blue-400 hover:underline disabled:opacity-50"
          >
            Pre-fill Example
          </button>
        </div>
        <textarea
          id="transcript"
          rows={6}
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste your meeting transcript here…"
          className="w-full p-3 rounded-lg border border-slate-800 bg-slate-950 text-slate-100 placeholder-slate-650 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm resize-y"
          required
        />
      </div>
      <button
        type="submit"
        disabled={loading || !transcript.trim()}
        className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed"
      >
        {loading ? 'Analysing…' : 'Analyse Transcript'}
      </button>
    </form>
  );
}
