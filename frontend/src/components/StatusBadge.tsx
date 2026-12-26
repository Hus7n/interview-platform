"use client";

import type { InterviewStatus } from "@/lib/type";
import { AlertCircle, CheckCircle2, Clock, PlayCircle } from "lucide-react";

const styles: Record<
  string,
  { chip: string; text: string; icon: typeof Clock; label: string }
> = {
  scheduled: {
    chip: "",
    text: "text-ink-secondary",
    icon: Clock,
    label: "scheduled",
  },
  in_progress: {
    chip: "chip-active",
    text: "text-accent",
    icon: PlayCircle,
    label: "in progress",
  },
  completed: {
    chip: "chip-success",
    text: "text-success",
    icon: CheckCircle2,
    label: "completed",
  },
  cancelled: {
    chip: "chip-danger",
    text: "text-danger",
    icon: AlertCircle,
    label: "cancelled",
  },
};

export default function StatusBadge({
  status,
}: {
  status: InterviewStatus | string;
}) {
  const item = styles[status] ?? {
    chip: "",
    text: "text-ink-secondary",
    icon: Clock,
    label: status,
  };
  const Icon = item.icon;

  return (
    <span className={`chip ${item.chip} font-mono`}>
      {status === "in_progress" ? (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
      ) : (
        <Icon className={`h-3 w-3 ${item.text}`} />
      )}
      {item.label}
    </span>
  );
}

