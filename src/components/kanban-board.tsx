"use client";

import { useState, useEffect, useCallback } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { KanbanColumn } from "./kanban-column";
import { ProjectDialog } from "./project-dialog";
import { Button } from "@/components/ui/button";
import {
  Project,
  ProjectStatus,
  ContentType,
  STATUS_ORDER,
  CONTENT_TYPE_LABELS,
} from "@/lib/types";

const contentTypes: ContentType[] = ["tweet", "thread", "essay", "short-story", "other"];

export function KanbanBoard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<ContentType | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProjects = useCallback(async () => {
    const url = filter ? `/api/projects?type=${filter}` : "/api/projects";
    const res = await fetch(url);
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  }, [filter]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const getColumnProjects = (status: ProjectStatus): Project[] =>
    projects
      .filter((p) => p.status === status)
      .sort((a, b) => a.order - b.order);

  const handleDragEnd = async (result: DropResult) => {
    const { draggableId, destination, source } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    const newStatus = destination.droppableId as ProjectStatus;
    const newOrder = destination.index;

    // Optimistic update
    setProjects((prev) => {
      const updated = [...prev];
      const idx = updated.findIndex((p) => p.id === draggableId);
      if (idx === -1) return prev;

      const [moved] = updated.splice(idx, 1);
      moved.status = newStatus;
      moved.order = newOrder;

      // Recalculate orders for the target column
      const columnItems = updated
        .filter((p) => p.status === newStatus)
        .sort((a, b) => a.order - b.order);

      columnItems.splice(newOrder, 0, moved);
      columnItems.forEach((item, i) => {
        item.order = i;
      });

      const otherItems = updated.filter(
        (p) => p.status !== newStatus && p.id !== draggableId
      );
      return [...otherItems, ...columnItems];
    });

    await fetch("/api/projects/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId: draggableId,
        newStatus,
        newOrder,
      }),
    });
  };

  const handleCreateOrEdit = async (data: { title: string; type: ContentType }) => {
    if (editingProject) {
      await fetch(`/api/projects/${editingProject.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } else {
      await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, status: "idea" }),
      });
    }
    setEditingProject(null);
    fetchProjects();
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
  };

  const handleNewProject = () => {
    setEditingProject(null);
    setDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
        Loading...
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter(null)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              filter === null
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/40"
            }`}
          >
            All
          </button>
          {contentTypes.map((ct) => (
            <button
              key={ct}
              onClick={() => setFilter(filter === ct ? null : ct)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                filter === ct
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40"
              }`}
            >
              {CONTENT_TYPE_LABELS[ct]}
            </button>
          ))}
        </div>

        <Button onClick={handleNewProject} size="sm">
          <PlusIcon />
          New Project
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUS_ORDER.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              projects={getColumnProjects(status)}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </DragDropContext>

      <ProjectDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        project={editingProject}
        onSave={handleCreateOrEdit}
      />
    </>
  );
}

function PlusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <line x1="8" y1="3" x2="8" y2="13" />
      <line x1="3" y1="8" x2="13" y2="8" />
    </svg>
  );
}
