import { useState } from 'react';
import Spinner from '../shared/Spinner';

export default function AnalysePanel({
  job,
  onSaveDescription,
  onAnalyse,
  analyseLoading,
  analyseError,
}) {
  const [text, setText] = useState(() => job?.jobDescription || '');

  async function handleSave() {
    await onSaveDescription(text);
  }

  async function handleAnalyse() {
    await onAnalyse(text);
  }

  const ai = job?.aiResult;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-900/50">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Analyse JD</h3>
      <p className="mt-1 text-body-secondary">
        Paste or edit the job description, save, then run analysis. Uses your Profile skills.
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        className="mt-3 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
        placeholder="Job description text…"
      />
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Save description
        </button>
        <button
          type="button"
          onClick={handleAnalyse}
          disabled={analyseLoading}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
        >
          {analyseLoading && <Spinner className="h-4 w-4 border-2" />}
          {analyseLoading ? 'Analysing…' : 'Run AI analysis'}
        </button>
      </div>
      {analyseError && (
        <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">{analyseError}</p>
      )}

      {ai?.matchScore != null && (
        <div className="mt-4 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-700">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            <span className="font-semibold">Match score:</span> {ai.matchScore}/100
          </p>
          {ai.requiredSkills?.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">Required skills</p>
              <ul className="mt-1 list-inside list-disc text-sm text-slate-700 dark:text-slate-300">
                {ai.requiredSkills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {ai.missingSkills?.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">Skill gaps</p>
              <ul className="mt-1 list-inside list-disc text-sm text-amber-800 dark:text-amber-200">
                {ai.missingSkills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {ai.prepTips?.length > 0 && (
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">Interview prep tips</p>
              <ol className="mt-1 list-inside list-decimal space-y-1 text-sm text-slate-700 dark:text-slate-300">
                {ai.prepTips.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ol>
            </div>
          )}
          {ai.analysedAt && (
            <p className="text-xs text-slate-400">
              Last analysed {new Date(ai.analysedAt).toLocaleString()}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
