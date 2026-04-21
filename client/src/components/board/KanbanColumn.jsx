import { useDroppable } from '@dnd-kit/core';
import JobCard from './JobCard';
import '../../styles/KanbanColumn.css';

export default function KanbanColumn({ status, jobs, onCardClick }) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div className="kanban-column">
      <div className="kanban-column-header">
        <h2>
          {status}
          <span>({jobs.length})</span>
        </h2>
      </div>
      <div
        ref={setNodeRef}
        className={`kanban-column-drop-zone ${isOver ? 'over' : ''}`}
      >
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} onClick={onCardClick} />
        ))}
        {jobs.length === 0 && (
          <p className="kanban-column-empty">Drop jobs here</p>
        )}
      </div>
    </div>
  );
}
