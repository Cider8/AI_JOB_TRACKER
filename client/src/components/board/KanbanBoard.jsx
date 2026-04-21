import {
  DndContext,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { STATUS_COLUMNS } from '../../utils/constants';
import KanbanColumn from './KanbanColumn';

export default function KanbanBoard({ jobs, onStatusChange, onCardClick }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const grouped = STATUS_COLUMNS.reduce((acc, s) => {
    acc[s] = jobs.filter((j) => j.status === s);
    return acc;
  }, {});

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;

    const jobId = active.id;
    let targetStatus = STATUS_COLUMNS.find((s) => s === over.id);
    if (!targetStatus) {
      const targetJob = jobs.find((j) => j._id === over.id);
      targetStatus = targetJob?.status;
    }
    if (!targetStatus) return;

    const job = jobs.find((j) => j._id === jobId);
    if (!job || job.status === targetStatus) return;

    onStatusChange(jobId, targetStatus);
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:overflow-x-auto">
        {STATUS_COLUMNS.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            jobs={grouped[status]}
            onCardClick={onCardClick}
          />
        ))}
      </div>
    </DndContext>
  );
}
