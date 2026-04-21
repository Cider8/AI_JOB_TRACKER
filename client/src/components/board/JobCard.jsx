import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useEffect, useRef } from 'react';
import Badge from '../shared/Badge';
import '../../styles/JobCard.css';
import { companyInitial, formatDate, getMatchColor } from '../../utils/helpers';

export default function JobCard({ job, onClick }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: job._id,
    data: { job },
  });

  const cardRef = useRef(null);

  useEffect(() => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty(
      '--drag-transform',
      CSS.Translate.toString(transform) || 'none'
    );
  }, [transform]);

  const score = job.aiResult?.matchScore;
  const matchVariant = getMatchColor(score);

  return (
    <div
      ref={cardRef}
      className={`job-card flex w-full gap-1 rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-violet-300 hover:shadow dark:border-slate-700 dark:bg-slate-900 dark:hover:border-violet-600 ${
        isDragging ? 'dragging' : ''
      }`}
    >
      <button
        type="button"
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        className="cursor-grab touch-none rounded-l-xl border-r border-slate-100 px-1.5 py-3 text-slate-400 hover:bg-slate-50 active:cursor-grabbing dark:border-slate-800 dark:hover:bg-slate-800"
        aria-label="Drag to move"
      >
        <span className="text-lg leading-none">⋮⋮</span>
      </button>
      <button
        type="button"
        onClick={() => onClick?.(job)}
        className="min-w-0 flex-1 rounded-r-xl p-3 text-left"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
            {companyInitial(job.company)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-title">{job.title}</p>
            <p className="truncate text-body">{job.company}</p>
            <p className="mt-1 text-body-secondary">
              Applied {formatDate(job.appliedDate)}
            </p>
          </div>
          {score != null && (
            <Badge variant={matchVariant} className="shrink-0">
              {score}%
            </Badge>
          )}
        </div>
      </button>
    </div>
  );
}
