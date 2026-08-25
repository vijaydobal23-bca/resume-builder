"use client";

interface AiButtonProps {
  onClick: () => void;
  loading?: boolean;
  label?: string;
  className?: string;
}

export default function AiButton({
  onClick,
  loading = false,
  label = "AI Generate",
  className = "",
}: AiButtonProps) {
  return (
    <button
      className={`btn btn-ai btn-sm ${loading ? "ai-generating" : ""} ${className}`}
      onClick={onClick}
      disabled={loading}
    >
      {loading ? (
        <>
          <div className="spinner" />
          Generating...
        </>
      ) : (
        <>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          {label}
        </>
      )}
    </button>
  );
}
