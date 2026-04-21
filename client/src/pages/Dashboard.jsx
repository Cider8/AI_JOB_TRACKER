import { useMemo } from 'react';
import { useJobs } from '../hooks/useJobs';
import Spinner from '../components/shared/Spinner';
import StatCard from '../components/dashboard/StatCard';
import {
  StatusPieChart,
  StatusBarChart,
  WeeklyLineChart,
} from '../components/dashboard/ActivityChart';
import { STATUS_COLUMNS } from '../utils/constants';

function getMonday(d) {
  const x = new Date(d);
  const day = x.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  x.setDate(x.getDate() + diff);
  x.setHours(0, 0, 0, 0);
  return x;
}

function formatWeekLabel(d) {
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function Dashboard() {
  const { jobs, loading, error } = useJobs();

  const stats = useMemo(() => {
    const total = jobs.length;
    const byStatus = STATUS_COLUMNS.map((name) => ({
      name,
      value: jobs.filter((j) => j.status === name).length,
    })).filter((x) => x.value > 0);

    const withScore = jobs.filter((j) => j.aiResult?.matchScore != null);
    const avgMatch =
      withScore.length > 0
        ? Math.round(
            withScore.reduce((s, j) => s + j.aiResult.matchScore, 0) / withScore.length
          )
        : null;

    const companyCounts = {};
    for (const j of jobs) {
      const c = j.company?.trim() || 'Unknown';
      companyCounts[c] = (companyCounts[c] || 0) + 1;
    }
    const topCompanies = Object.entries(companyCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const anchor = getMonday(new Date());
    const weekly = [];
    for (let i = 7; i >= 0; i--) {
      const w = new Date(anchor);
      w.setDate(w.getDate() - i * 7);
      weekly.push({
        key: w.getTime(),
        week: formatWeekLabel(w),
        applications: 0,
      });
    }
    for (const j of jobs) {
      if (!j.appliedDate) continue;
      const m = getMonday(new Date(j.appliedDate));
      const row = weekly.find((r) => r.key === m.getTime());
      if (row) row.applications += 1;
    }
    const weeklyChart = weekly.map(({ week, applications }) => ({ week, applications }));

    return { total, byStatus, avgMatch, topCompanies, weeklyChart };
  }, [jobs]);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return <p className="text-rose-600 dark:text-rose-400">{error}</p>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-heading-primary">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total applications" value={stats.total} />
        <StatCard
          title="Average match score"
          value={stats.avgMatch != null ? `${stats.avgMatch}%` : '—'}
          hint={stats.avgMatch == null ? 'Run AI analysis on jobs' : undefined}
        />
        <StatCard
          title="With AI score"
          value={jobs.filter((j) => j.aiResult?.matchScore != null).length}
        />
        <StatCard title="Active pipeline" value={jobs.filter((j) => j.status !== 'Rejected').length} />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Applications by status
          </h2>
          <StatusPieChart data={stats.byStatus} />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Status counts</h2>
          <StatusBarChart
            data={STATUS_COLUMNS.map((name) => ({
              name,
              value: jobs.filter((j) => j.status === name).length,
            }))}
          />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          Recent weekly activity (applied date)
        </h2>
        <WeeklyLineChart data={stats.weeklyChart} />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          Top companies
        </h2>
        {stats.topCompanies.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">No data yet</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {stats.topCompanies.map(([company, count]) => (
              <li
                key={company}
                className="flex justify-between py-2 text-sm text-slate-700 dark:text-slate-300"
              >
                <span>{company}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
