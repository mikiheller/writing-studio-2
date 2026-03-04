export default function Home() {
  return (
    <div className="mx-auto max-w-screen-2xl px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight">
            Writing Board
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Drag pieces between columns as they progress.
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        {["Idea", "Drafting", "Editing", "Ready to Publish", "Published"].map(
          (column) => (
            <div
              key={column}
              className="flex w-64 flex-shrink-0 flex-col rounded-lg border border-border/60 bg-card p-3"
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-medium text-foreground">
                  {column}
                </h2>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  0
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex h-24 items-center justify-center rounded-md border border-dashed border-border/40 text-xs text-muted-foreground">
                  No items yet
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
