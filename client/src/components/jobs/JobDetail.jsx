import { useState } from 'react';
import Badge from '../shared/Badge';
import AnalysePanel from './AnalysePanel';
import { formatDate } from '../../utils/helpers';
import { STATUS_COLUMNS } from '../../utils/constants';

const ROUNDS = ['General', 'Round 1', 'HR', 'Technical', 'Final'];

export default function JobDetail({
  job,
  open,
  onClose,
  onEditFull,
  onUpdate,
  onDelete,
  onAddNote,
  onSaveDescription,
  onAnalyse,
  analyseLoading,
  analyseError,
}) {
  const [noteText, setNoteText] = useState('');
  const [round, setRound] = useState('General');
  const [busy, setBusy] = useState(false);

  if (!open || !job) return null;

  async function handleDelete() {
    if (!confirm('Delete this application?')) return;
    setBusy(true);
    try {
      await onDelete(job._id);
      onClose();
    } finally {
      setBusy(false);
    }
  }

  async function handleAddNote(e) {
    e.preventDefault();
    if (!noteText.trim()) return;
    setBusy(true);
    try {
      await onAddNote(job._id, { text: noteText.trim(), round });
      setNoteText('');
    } finally {
      setBusy(false);
    }
  }

  async function handleStatusChange(e) {
    const status = e.target.value;
    setBusy(true);
    try {
      await onUpdate(job._id, { status });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div
        className="h-full w-full max-w-lg overflow-y-auto bg-white shadow-2xl dark:bg-slate-950"
        role="dialog"
        aria-modal="true"
      >
        <div className="sticky top-0 flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Application</h2>
          <div className="flex items-center gap-1">
            {onEditFull && (
              <button
                type="button"
                onClick={() => onEditFull(job)}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-violet-600 hover:bg-violet-50 dark:text-violet-400 dark:hover:bg-violet-950/50"
              >
                Edit
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="space-y-6 p-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{job.title}</h3>
            <p className="text-muted">{job.company}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant={job.status}>{job.status}</Badge>
              {job.aiResult?.matchScore != null && (
                <Badge variant="high">{job.aiResult.matchScore}% match</Badge>
              )}
            </div>
          </div>

          <label className="block text-sm">
            <span className="text-slate-600 dark:text-slate-400">Status</span>
            <select
              value={job.status}
              onChange={handleStatusChange}
              disabled={busy}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
            >
              {STATUS_COLUMNS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          {job.jdLink && (
            <p className="text-sm">
              <a
                href={job.jdLink}
                target="_blank"
                rel="noreferrer"
                className="text-violet-600 underline hover:text-violet-800 dark:text-violet-400"
              >
                Open posting link
              </a>
            </p>
          )}

          <div className="grid grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-400">
            <div>Applied: {formatDate(job.appliedDate)}</div>
            <div>Interview: {formatDate(job.interviewDate)}</div>
            <div>Deadline: {formatDate(job.deadlineDate)}</div>
            <div>Offer expiry: {formatDate(job.offerExpiryDate)}</div>
          </div>

          <AnalysePanel
            key={job._id}
            job={job}
            onSaveDescription={(jd) => onSaveDescription(job._id, jd)}
            onAnalyse={(jd) => onAnalyse(job._id, jd)}
            analyseLoading={analyseLoading}
            analyseError={analyseError}
          />

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Notes & timeline
            </h3>
            <ul className="mt-2 space-y-2">
              {(job.notes || [])
                .slice()
                .reverse()
                .map((n, idx) => (
                  <li
                    key={`${n.createdAt}-${idx}`}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>{n.round || 'General'}</span>
                      <span>{formatDate(n.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-slate-800 dark:text-slate-200">{n.text}</p>
                  </li>
                ))}
            </ul>

            <form onSubmit={handleAddNote} className="mt-3 space-y-2">
              <select
                value={round}
                onChange={(e) => setRound(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                {ROUNDS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                rows={2}
                placeholder="Interview feedback, next steps…"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
              <button
                type="submit"
                disabled={busy}
                className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-900 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
              >
                Add note
              </button>
            </form>
          </div>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={handleDelete}
              disabled={busy}
              className="text-sm font-medium text-rose-600 hover:underline dark:text-rose-400"
            >
              Delete application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
