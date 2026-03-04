"use client";

import Link from "next/link";
import { Draggable } from "@hello-pangea/dnd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Project,
  CONTENT_TYPE_LABELS,
  CONTENT_TYPE_COLORS,
  ContentType,
} from "@/lib/types";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

interface KanbanCardProps {
  project: Project;
  index: number;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}

export function KanbanCard({ project, index, onEdit, onDelete }: KanbanCardProps) {
  const snippet = project.content
    ? project.content.slice(0, 120) + (project.content.length > 120 ? "..." : "")
    : "";

  return (
    <Draggable draggableId={project.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group rounded-lg border bg-card p-3 shadow-sm transition-shadow ${
            snapshot.isDragging ? "shadow-md ring-2 ring-primary/20" : "hover:shadow-md"
          }`}
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <Link
              href={`/project/${project.id}`}
              className="flex-1 text-sm font-medium leading-snug text-foreground hover:underline"
            >
              {project.title || "Untitled"}
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                >
                  <MoreIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onEdit(project)}>
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDelete(project.id)}
                  className="text-destructive"
                >
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {snippet && (
            <p className="mb-2 text-xs leading-relaxed text-muted-foreground line-clamp-3">
              {snippet}
            </p>
          )}

          <div className="flex items-center justify-between">
            <Badge
              variant="outline"
              className={`text-[10px] px-1.5 py-0 font-medium ${
                CONTENT_TYPE_COLORS[project.type as ContentType]
              }`}
            >
              {CONTENT_TYPE_LABELS[project.type as ContentType] ?? project.type}
            </Badge>
            <span className="text-[10px] text-muted-foreground">
              {timeAgo(project.updatedAt)}
            </span>
          </div>
        </div>
      )}
    </Draggable>
  );
}

function MoreIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <circle cx="8" cy="3" r="1.5" />
      <circle cx="8" cy="8" r="1.5" />
      <circle cx="8" cy="13" r="1.5" />
    </svg>
  );
}
