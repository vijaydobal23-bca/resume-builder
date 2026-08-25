"use client";

import { useRouter } from "next/navigation";

interface ResumeCardProps {
  id: string;
  title: string;
  updatedAt?: string;
  onDelete?: (id: string) => void;
}

export default function ResumeCard({
  id,
  title,
  updatedAt,
  onDelete,
}: ResumeCardProps) {
  const router = useRouter();

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "Just created";
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="glass-card resume-card animate-fade-in">
      <div className="resume-card-header">
        <div>
          <h3 className="resume-card-title">{title || "Untitled Resume"}</h3>
          <p className="resume-card-date">Updated {formatDate(updatedAt)}</p>
        </div>
        <div>
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            style={{ opacity: 0.15 }}
          >
            <rect
              x="8"
              y="4"
              width="24"
              height="32"
              rx="3"
              stroke="var(--violet-500)"
              strokeWidth="2"
            />
            <line x1="14" y1="14" x2="26" y2="14" stroke="var(--violet-500)" strokeWidth="2" />
            <line x1="14" y1="20" x2="26" y2="20" stroke="var(--violet-500)" strokeWidth="2" />
            <line x1="14" y1="26" x2="22" y2="26" stroke="var(--violet-500)" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className="resume-card-actions">
        <button
          className="btn btn-primary btn-sm"
          style={{ flex: 1 }}
          onClick={() => router.push(`/resume/${id}`)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit
        </button>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => router.push(`/resume/${id}/ats-score`)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
          ATS
        </button>
        {onDelete && (
          <button
            className="btn btn-danger btn-sm"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
