"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import AtsScoreGauge from "@/components/AtsScoreGauge";
import { getResume, getAtsScore } from "@/lib/api";

interface AtsResult {
  "ATS Match Score"?: string;
  Strengths?: string[];
  "Areas for Improvement"?: string[];
  "Recommended Keywords"?: string[];
  "Formatting Recommendations"?: string[];
}

export default function AtsScorePage() {
  const params = useParams();
  const resumeId = params.resumeId as string;

  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AtsResult | null>(null);
  const [score, setScore] = useState(0);
  const [resumeTitle, setResumeTitle] = useState("");

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await getResume(resumeId);
        if (res.success && res.data) {
          const d = res.data as { resume: Record<string, unknown> };
          setResumeTitle((d.resume.title as string) || "Untitled Resume");
        }
      } catch (err) {
        console.error("Failed to fetch resume:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, [resumeId]);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const resumeRes = await getResume(resumeId);
      if (!resumeRes.success || !resumeRes.data) return;

      const d = resumeRes.data as { resume: Record<string, unknown> };
      const r = d.resume;

      // Build resume text from all fields
      const parts: string[] = [];
      if (r.title) parts.push(`Title: ${r.title}`);
      if (r.summary) parts.push(`Summary: ${r.summary}`);

      const pi = r.personalInfo as Record<string, string> | undefined;
      if (pi) {
        parts.push(`Name: ${pi.fullname || ""}`);
        parts.push(`Email: ${pi.email || ""}`);
        parts.push(`Location: ${pi.loaction || ""}`);
      }

      const we = r.workExperience as Array<Record<string, string>> | undefined;
      if (we && we.length > 0) {
        parts.push("Work Experience:");
        we.forEach((exp) => {
          parts.push(`- ${exp.position} at ${exp.company} (${exp.startDate} - ${exp.endDate}): ${exp.description}`);
        });
      }

      const projs = r.projects as Array<Record<string, unknown>> | undefined;
      if (projs && projs.length > 0) {
        parts.push("Projects:");
        projs.forEach((p) => {
          parts.push(`- ${p.title}: ${p.description} [${(p.techStack as string[])?.join(", ")}]`);
        });
      }

      if (r.skills && (r.skills as string[]).length > 0) {
        parts.push(`Skills: ${(r.skills as string[]).join(", ")}`);
      }

      if (r.certifications && (r.certifications as string[]).length > 0) {
        parts.push(`Certifications: ${(r.certifications as string[]).join(", ")}`);
      }

      const resumeText = parts.join("\n");
      const res = await getAtsScore(resumeText);

      if (res.success && res.data) {
        const atsData = res.data as { atsScore: string };
        try {
          const parsed: AtsResult = JSON.parse(atsData.atsScore);
          setResult(parsed);
          const scoreStr = parsed["ATS Match Score"] || "0";
          setScore(parseInt(scoreStr.replace(/[^0-9]/g, "")) || 0);
        } catch {
          setResult({ "ATS Match Score": atsData.atsScore });
          setScore(0);
        }
      }
    } catch (err) {
      console.error("ATS analysis failed:", err);
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-fade-in" style={{ padding: "40px" }}>
        <div className="skeleton" style={{ height: "40px", width: "300px", marginBottom: "24px" }} />
        <div className="skeleton" style={{ height: "300px" }} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ marginBottom: "8px" }}>ATS Score Analysis</h1>
        <p>
          Analyzing: <strong style={{ color: "var(--text-primary)" }}>{resumeTitle}</strong>
        </p>
      </div>

      {!result ? (
        <div className="glass-card-static" style={{ padding: "60px", textAlign: "center" }}>
          <div className="empty-state-icon" style={{ margin: "0 auto 20px" }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <h3 style={{ marginBottom: "8px" }}>Ready to analyze your resume</h3>
          <p style={{ maxWidth: "400px", margin: "0 auto 24px" }}>
            Our AI will evaluate your resume against ATS systems and provide detailed
            feedback on how to improve your score.
          </p>
          <button
            className="btn btn-ai btn-lg"
            onClick={handleAnalyze}
            disabled={analyzing}
          >
            {analyzing ? (
              <>
                <div className="spinner" />
                Analyzing...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Analyze with AI
              </>
            )}
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "24px" }}>
          {/* Score Card */}
          <div className="glass-card-static" style={{ padding: "32px", textAlign: "center" }}>
            <AtsScoreGauge score={score} />
            <div style={{ marginTop: "20px" }}>
              <p style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>
                {score >= 80 ? "Excellent!" : score >= 60 ? "Good, needs work" : "Needs improvement"}
              </p>
              <p style={{ fontSize: "0.8125rem" }}>
                {score >= 80
                  ? "Your resume is well-optimized for ATS."
                  : "Follow the recommendations to improve."}
              </p>
            </div>
            <button
              className="btn btn-secondary"
              onClick={handleAnalyze}
              disabled={analyzing}
              style={{ marginTop: "20px", width: "100%" }}
            >
              {analyzing ? "Re-analyzing..." : "Re-analyze"}
            </button>
          </div>

          {/* Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {result.Strengths && result.Strengths.length > 0 && (
              <div className="glass-card-static" style={{ padding: "24px" }}>
                <h3 style={{ color: "var(--emerald-500)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Strengths
                </h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {result.Strengths.map((s, i) => (
                    <li key={i} style={{ color: "var(--text-secondary)", fontSize: "0.9rem", paddingLeft: "20px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "var(--emerald-500)" }}>✓</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result["Areas for Improvement"] && result["Areas for Improvement"].length > 0 && (
              <div className="glass-card-static" style={{ padding: "24px" }}>
                <h3 style={{ color: "var(--amber-500)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  Areas for Improvement
                </h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {result["Areas for Improvement"].map((s, i) => (
                    <li key={i} style={{ color: "var(--text-secondary)", fontSize: "0.9rem", paddingLeft: "20px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "var(--amber-500)" }}>!</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result["Recommended Keywords"] && result["Recommended Keywords"].length > 0 && (
              <div className="glass-card-static" style={{ padding: "24px" }}>
                <h3 style={{ color: "var(--cyan-500)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  Recommended Keywords
                </h3>
                <div className="tags-container">
                  {result["Recommended Keywords"].map((kw, i) => (
                    <span key={i} className="tag" style={{ background: "rgba(6, 182, 212, 0.12)", color: "var(--cyan-400)", borderColor: "rgba(6, 182, 212, 0.3)" }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result["Formatting Recommendations"] && result["Formatting Recommendations"].length > 0 && (
              <div className="glass-card-static" style={{ padding: "24px" }}>
                <h3 style={{ color: "var(--text-accent)", marginBottom: "12px" }}>Formatting Tips</h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {result["Formatting Recommendations"].map((s, i) => (
                    <li key={i} style={{ color: "var(--text-secondary)", fontSize: "0.9rem", paddingLeft: "20px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0 }}>→</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
