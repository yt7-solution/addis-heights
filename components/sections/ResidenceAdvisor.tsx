'use client';

import React, { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ResidenceAdvisor() {
  const { locale, t } = useLanguage();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function askAdvisor(promptText: string) {
    const q = promptText.trim();
    if (!q || loading) return;
    setLoading(true);
    setError('');
    try {
      const resp = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, locale }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data?.error || 'Unable to complete the advisor request.');
      } else {
        setAnswer(data.answer || '');
      }
    } catch {
      setError('Network error while contacting the Private Residence Advisor.');
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    askAdvisor(question);
  }

  return (
    <div className="mt-8 pt-8 border-t border-white/15">
      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#b9acd8] am-clean-tracking">
        {t.contact.advisor.eyebrow}
      </p>
      <p className="mt-2 text-xs text-white/75 leading-relaxed">
        {t.contact.advisor.subtitle}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {t.contact.advisor.samples.map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => {
              setQuestion(sample);
              askAdvisor(sample);
            }}
            className="text-left text-[11px] px-3 py-1.5 bg-[#294477]/60 hover:bg-[#294477] border border-white/15 text-white/85 transition-colors"
          >
            {sample}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col sm:flex-row gap-2.5">
        <label htmlFor="advisor-input" className="sr-only">
          {t.contact.advisor.eyebrow}
        </label>
        <input
          id="advisor-input"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.contact.advisor.placeholder}
          className="flex-1 min-h-[44px] px-3.5 py-2 bg-[#162447] border border-white/20 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#b9acd8]"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="min-h-[44px] px-5 py-2.5 border border-[#b9acd8]/70 text-[#b9acd8] hover:bg-[#b9acd8] hover:text-[#1f2f5c] disabled:opacity-50 text-xs font-semibold tracking-[0.14em] uppercase transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap am-clean-tracking"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{t.contact.advisor.analyzing}</span>
            </>
          ) : (
            <>
              <span>{t.contact.advisor.askBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-4 p-4 bg-[#162447] border border-red-400/40 text-xs text-red-200 leading-relaxed"
        >
          {error}
        </div>
      )}

      {answer && (
        <div className="mt-4 p-5 bg-[#162447] border border-[#b9acd8]/30 text-sm text-white/90 leading-relaxed whitespace-pre-line">
          {answer}
        </div>
      )}
    </div>
  );
}
