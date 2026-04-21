import { useEffect, useState } from 'react';
import { STATUS_COLUMNS } from '../../utils/constants';
import { formatDateInput } from '../../utils/helpers';

const empty = {
  title: '',
  company: '',
  status: 'Applied',
  jdLink: '',
  jobDescription: '',
  appliedDate: '',
  interviewDate: '',
  deadlineDate: '',
  offerExpiryDate: '',
};

export default function JobForm({ open, onClose, onSubmit, initial, loading }) {
  const [form, setForm] = useState(empty);

  /* eslint-disable react-hooks/set-state-in-effect -- reset form state when modal opens */
  useEffect(() => {
    if (!open) return;
    if (initial) {
      setForm({
        title: initial.title || '',
        company: initial.company || '',
        status: initial.status || 'Applied',
        jdLink: initial.jdLink || '',
        jobDescription: initial.jobDescription || '',
        appliedDate: formatDateInput(initial.appliedDate) || '',
        interviewDate: formatDateInput(initial.interviewDate) || '',
        deadlineDate: formatDateInput(initial.deadlineDate) || '',
        offerExpiryDate: formatDateInput(initial.offerExpiryDate) || '',
      });
    } else {
      setForm({
        ...empty,
        appliedDate: formatDateInput(new Date().toISOString()),
      });
    }
  }, [open, initial]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!open) return null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await onSubmit({
      title: form.title.trim(),
      company: form.company.trim(),
      status: form.status,
      jdLink: form.jdLink.trim(),
      jobDescription: form.jobDescription,
      appliedDate: form.appliedDate || undefined,
      interviewDate: form.interviewDate || null,
      deadlineDate: form.deadlineDate || null,
      offerExpiryDate: form.offerExpiryDate || null,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900"
        role="dialog"
        aria-modal="true"
      >
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {initial ? 'Edit application' : 'New application'}
        </h2>
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
          <label className="block text-sm">
            <span className="text-muted">Role title *</span>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block text-sm">
            <span className="text-muted">Company *</span>
            <input
              name="company"
              value={form.company}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block text-sm">
            <span className="text-muted">Status</span>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
            >
              {STATUS_COLUMNS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-muted">Job posting URL</span>
            <input
              name="jdLink"
              value={form.jdLink}
              onChange={handleChange}
              type="url"
              placeholder="https://..."
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block text-sm">
            <span className="text-muted">Job description</span>
            <textarea
              name="jobDescription"
              value={form.jobDescription}
              onChange={handleChange}
              rows={5}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
              placeholder="Paste the full JD for AI analysis"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm">
              <span className="text-muted">Applied</span>
              <input
                name="appliedDate"
                type="date"
                value={form.appliedDate}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted">Interview</span>
              <input
                name="interviewDate"
                type="date"
                value={form.interviewDate}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted">Deadline</span>
              <input
                name="deadlineDate"
                type="date"
                value={form.deadlineDate}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted">Offer expiry</span>
              <input
                name="offerExpiryDate"
                type="date"
                value={form.offerExpiryDate}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {loading ? 'Saving…' : initial ? 'Save changes' : 'Add job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
