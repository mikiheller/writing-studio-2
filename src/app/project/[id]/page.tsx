import Link from "next/link";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-screen-2xl px-6 py-8">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="10 12 6 8 10 4" />
        </svg>
        Back to Board
      </Link>
      <div className="flex h-[60vh] items-center justify-center rounded-xl border border-dashed border-border/60 text-muted-foreground">
        <div className="text-center">
          <p className="font-serif text-lg font-medium">Editor Coming Soon</p>
          <p className="mt-1 text-sm">Project: {id}</p>
          <p className="mt-1 text-xs">The split-pane editor + chat will be built in Phase 3.</p>
        </div>
      </div>
    </div>
  );
}
