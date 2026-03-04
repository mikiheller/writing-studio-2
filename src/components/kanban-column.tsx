"use client";

import { Droppable } from "@hello-pangea/dnd";
import { KanbanCard } from "./kanban-card";
import { Project, ProjectStatus, STATUS_LABELS } from "@/lib/types";

interface KanbanColumnProps {
  status: ProjectStatus;
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}

export function KanbanColumn({ status, projects, onEdit, onDelete }: KanbanColumnProps) {
  return (
    <div className="flex w-72 flex-shrink-0 flex-col rounded-xl border border-border/60 bg-muted/30">
      <div className="flex items-center justify-between px-4 py-3">
        <h2 className="text-sm font-semibold text-foreground">
          {STATUS_LABELS[status]}
        </h2>
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-[11px] font-medium text-muted-foreground">
          {projects.length}
        </span>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex min-h-[120px] flex-1 flex-col gap-2 px-3 pb-3 transition-colors ${
              snapshot.isDraggingOver ? "bg-primary/5 rounded-b-xl" : ""
            }`}
          >
            {projects.length === 0 && !snapshot.isDraggingOver && (
              <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/40 py-8 text-xs text-muted-foreground">
                Drop items here
              </div>
            )}
            {projects.map((project, index) => (
              <KanbanCard
                key={project.id}
                project={project}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
