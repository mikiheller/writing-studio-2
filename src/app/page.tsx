"use client";

import { useState } from "react";
import { KanbanBoard } from "@/components/kanban-board";
import { QuickCapture } from "@/components/quick-capture";

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="mx-auto max-w-screen-2xl px-6 py-8">
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-semibold tracking-tight">
          Writing Board
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Drag pieces between columns as they progress.
        </p>
      </div>

      <div className="mb-6">
        <QuickCapture onProjectCreated={() => setRefreshKey((k) => k + 1)} />
      </div>

      <KanbanBoard key={refreshKey} />
    </div>
  );
}
