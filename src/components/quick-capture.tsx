"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ContentType,
  CONTENT_TYPE_LABELS,
} from "@/lib/types";

const contentTypes: ContentType[] = ["tweet", "thread", "essay", "short-story", "other"];

export function QuickCapture({ onProjectCreated }: { onProjectCreated: () => void }) {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const [text, setText] = useState("");
  const [type, setType] = useState<ContentType>("essay");
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : "audio/webm",
      });

      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        if (blob.size > 0) {
          await transcribeAudio(blob);
        }
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setRecording(true);
    } catch {
      alert("Could not access microphone. Please allow microphone access.");
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  }, [recording]);

  const transcribeAudio = async (blob: Blob) => {
    setTranscribing(true);
    try {
      const formData = new FormData();
      formData.append("audio", blob);

      const res = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.text) {
        setText((prev) => (prev ? prev + " " + data.text : data.text));
      } else if (data.error) {
        alert(`Transcription error: ${data.error}`);
      }
    } catch {
      alert("Failed to transcribe audio.");
    } finally {
      setTranscribing(false);
    }
  };

  const handleDone = async () => {
    if (!text.trim()) return;

    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: text.slice(0, 60).trim(),
        type,
        status: "idea",
        content: text,
      }),
    });

    const project = await res.json();
    onProjectCreated();
    router.push(`/project/${project.id}`);
  };

  const handleSaveAsIdea = async () => {
    if (!text.trim()) return;

    await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: text.slice(0, 60).trim(),
        type,
        status: "idea",
        content: text,
      }),
    });

    setText("");
    setExpanded(false);
    onProjectCreated();
  };

  if (!expanded) {
    return (
      <button
        onClick={() => setExpanded(true)}
        className="w-full rounded-xl border border-dashed border-border/60 bg-card/50 px-4 py-3 text-left text-sm text-muted-foreground transition-colors hover:border-primary/30 hover:bg-card"
      >
        <span className="flex items-center gap-2">
          <LightbulbIcon />
          Capture a quick idea — type or record...
        </span>
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-border/60 bg-card p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">Quick Capture</span>
        <button
          onClick={() => {
            setExpanded(false);
            setText("");
          }}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Close
        </button>
      </div>

      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing your idea, or hit record to talk..."
        className="mb-3 min-h-[80px] resize-none border-border/40 bg-background font-serif text-sm"
        autoFocus
      />

      <div className="mb-3 flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Type:</span>
        {contentTypes.map((ct) => (
          <button
            key={ct}
            onClick={() => setType(ct)}
            className={`rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors ${
              type === ct
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/40"
            }`}
          >
            {CONTENT_TYPE_LABELS[ct]}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {recording ? (
            <Button
              variant="destructive"
              size="sm"
              onClick={stopRecording}
              className="gap-1.5"
            >
              <PulsingDot />
              Stop Recording
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={startRecording}
              disabled={transcribing}
              className="gap-1.5"
            >
              <MicIcon />
              {transcribing ? "Transcribing..." : "Record"}
            </Button>
          )}
          {transcribing && (
            <span className="text-xs text-muted-foreground animate-pulse">
              Processing audio...
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSaveAsIdea}
            disabled={!text.trim()}
          >
            Save as Idea
          </Button>
          <Button
            size="sm"
            onClick={handleDone}
            disabled={!text.trim()}
          >
            Done — Start Drafting
          </Button>
        </div>
      </div>
    </div>
  );
}

function LightbulbIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </svg>
  );
}

function PulsingDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
    </span>
  );
}
