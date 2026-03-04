"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ContentType,
  CONTENT_TYPE_LABELS,
  Project,
} from "@/lib/types";

interface ProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project?: Project | null;
  onSave: (data: { title: string; type: ContentType }) => void;
}

const contentTypes: ContentType[] = ["tweet", "thread", "essay", "short-story", "other"];

export function ProjectDialog({ open, onOpenChange, project, onSave }: ProjectDialogProps) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<ContentType>("essay");

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setType(project.type);
    } else {
      setTitle("");
      setType("essay");
    }
  }, [project, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ title, type });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif">
            {project ? "Edit Project" : "New Project"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What's this piece about?"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label>Content Type</Label>
            <div className="flex flex-wrap gap-2">
              {contentTypes.map((ct) => (
                <button
                  key={ct}
                  type="button"
                  onClick={() => setType(ct)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    type === ct
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {CONTENT_TYPE_LABELS[ct]}
                </button>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {project ? "Save Changes" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
