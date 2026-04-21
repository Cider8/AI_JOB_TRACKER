import { useMemo, useState } from 'react';
import { STATUS_COLUMNS } from '../utils/constants';
import { useJobs } from '../hooks/useJobs';
import { useAnalyse } from '../hooks/useAnalyse';
import KanbanBoard from '../components/board/KanbanBoard';
import JobForm from '../components/jobs/JobForm';
import JobDetail from '../components/jobs/JobDetail';
import Spinner from '../components/shared/Spinner';

export default function Board() {
  const {
    jobs,
    loading,
    error,
    addJob,
    patchJob,
    removeJob,
    addNote,
    replaceJob,
  } = useJobs();
  const { analyse, loading: analyseLoading, error: analyseError, setError: setAnalyseError } =
    useAnalyse();

  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [formBusy, setFormBusy] = useState(false);

  const filtered = useMemo(() => {
    let list = jobs;
    if (filterStatus !== 'all') {
      list = list.filter((j) => j.status === filterStatus);
    }
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q)
      );
    }
    return list;
  }, [jobs, filterStatus, search]);

  const selectedJob = selectedId ? jobs.find((j) => j._id === selectedId) : null;

  async function handleStatusChange(jobId, status) {
    await patchJob(jobId, { status });
  }

  async function handleFormSubmit(payload) {
    setFormBusy(true);
    try {
      if (editingJob) {
        await patchJob(editingJob._id, payload);
      } else {
        await addJob(payload);
      }
      setFormOpen(false);
      setEditingJob(null);
    } finally {
      setFormBusy(false);
    }
  }

  async function handleSaveDescription(id, jd) {
    const updated = await patchJob(id, { jobDescription: jd });
    return updated;
  }

  async function handleAnalyse(id, jd) {
    setAnalyseError(null);
    try {
      const data = await analyse(id, jd);
      if (data?.job) {
        replaceJob(data.job);
      }
    } catch {
      /* error surfaced via hook */
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-heading-primary">Board</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Drag cards between columns or open details to add notes and run AI.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingJob(null);
            setFormOpen(true);
          }}
          className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          Add application
        </button>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <label className="flex items-center gap-2 text-sm">
          <span className="text-slate-600 dark:text-slate-400">Filter</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="all">All statuses</option>
            {STATUS_COLUMNS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <input
          type="search"
          placeholder="Search company or role…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-[200px] flex-1 rounded-lg border border-slate-200 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      )}
      {error && (
        <p className="text-rose-600 dark:text-rose-400">{error}</p>
      )}
      {!loading && !error && (
        <KanbanBoard
          jobs={filtered}
          onStatusChange={handleStatusChange}
          onCardClick={(job) => setSelectedId(job._id)}
        />
      )}

      <JobForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingJob(null);
        }}
        onSubmit={handleFormSubmit}
        initial={editingJob}
        loading={formBusy}
      />

      <JobDetail
        job={selectedJob}
        open={!!selectedId}
        onClose={() => setSelectedId(null)}
        onEditFull={(jobToEdit) => {
          setSelectedId(null);
          setEditingJob(jobToEdit);
          setFormOpen(true);
        }}
        onUpdate={patchJob}
        onDelete={removeJob}
        onAddNote={addNote}
        onSaveDescription={handleSaveDescription}
        onAnalyse={handleAnalyse}
        analyseLoading={analyseLoading}
        analyseError={analyseError}
      />
    </div>
  );
}
