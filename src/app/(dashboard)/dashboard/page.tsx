"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ResumeCard from "@/components/ResumeCard";
import { createResume } from "@/lib/api";

interface Resume {
  _id: string;
  title: string;
  updatedAt?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await fetch("/api/resume/list");
      const data = await res.json();
      if (data.success && data.data?.resumes) {
        setResumes(data.data.resumes);
      }
    } catch (err) {
      console.error("Failed to fetch resumes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    setCreating(true);
    try {
      const res = await createResume();
      if (res.success && res.data) {
        const newResumeData = res.data as { resume?: { _id: string } };
        if (newResumeData.resume?._id) {
          router.push(`/resume/${newResumeData.resume._id}`);
        } else {
          fetchResumes();
        }
      }
    } catch (err) {
      console.error("Failed to create resume:", err);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this resume?")) return;
    try {
      await fetch(`/api/resume/${id}`, { method: "DELETE" });
      setResumes((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      console.error("Failed to delete resume:", err);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Greeting */}
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "8px" }}>
          Welcome back! 👋
        </h1>
        <p>Manage your resumes and leverage AI to stand out.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="glass-card stat-card violet">
          <div className="stat-icon violet">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <div className="stat-value">{resumes.length}</div>
          <div className="stat-label">Total Resumes</div>
        </div>

        <div className="glass-card stat-card cyan">
          <div className="stat-icon cyan">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <div className="stat-value">—</div>
          <div className="stat-label">Average ATS Score</div>
        </div>

        <div className="glass-card stat-card amber">
          <div className="stat-icon amber">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <div className="stat-value">AI</div>
          <div className="stat-label">Powered by Gemini</div>
        </div>
      </div>

      {/* Resumes Section */}
      <div className="section-header">
        <h2>Your Resumes</h2>
        <button
          className="btn btn-primary"
          onClick={handleCreate}
          disabled={creating}
        >
          {creating ? (
            <>
              <div className="spinner" />
              Creating...
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              New Resume
            </>
          )}
        </button>
      </div>

      {loading ? (
        <div className="resume-grid">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card" style={{ padding: "24px" }}>
              <div className="skeleton" style={{ height: "20px", width: "60%", marginBottom: "12px" }} />
              <div className="skeleton" style={{ height: "14px", width: "40%", marginBottom: "24px" }} />
              <div className="skeleton" style={{ height: "36px", width: "100%" }} />
            </div>
          ))}
        </div>
      ) : resumes.length > 0 ? (
        <div className="resume-grid">
          {resumes.map((resume) => (
            <ResumeCard
              key={resume._id}
              id={resume._id}
              title={resume.title}
              updatedAt={resume.updatedAt}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state glass-card-static">
          <div className="empty-state-icon">📄</div>
          <h3>No resumes yet</h3>
          <p>
            Create your first AI-powered resume and land your dream job.
          </p>
          <button className="btn btn-primary btn-lg" onClick={handleCreate} disabled={creating}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Create Your First Resume
          </button>
        </div>
      )}
    </div>
  );
}
