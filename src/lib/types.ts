export type ProjectStatus = "idea" | "drafting" | "editing" | "ready" | "published";
export type ContentType = "tweet" | "thread" | "essay" | "short-story" | "other";

export interface Project {
  id: string;
  title: string;
  type: ContentType;
  status: ProjectStatus;
  content: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  idea: "Idea",
  drafting: "Drafting",
  editing: "Editing",
  ready: "Ready to Publish",
  published: "Published",
};

export const STATUS_ORDER: ProjectStatus[] = [
  "idea",
  "drafting",
  "editing",
  "ready",
  "published",
];

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  tweet: "Tweet",
  thread: "Thread",
  essay: "Essay",
  "short-story": "Short Story",
  other: "Other",
};

export const CONTENT_TYPE_COLORS: Record<ContentType, string> = {
  tweet: "bg-sky-100 text-sky-700 border-sky-200",
  thread: "bg-violet-100 text-violet-700 border-violet-200",
  essay: "bg-amber-100 text-amber-700 border-amber-200",
  "short-story": "bg-emerald-100 text-emerald-700 border-emerald-200",
  other: "bg-stone-100 text-stone-600 border-stone-200",
};
