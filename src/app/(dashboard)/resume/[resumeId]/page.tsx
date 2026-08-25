"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import AiButton from "@/components/AiButton";
import {
  getResume,
  updateResume,
  generateSummary,
  generateSkills,
  generateExperienceDescription,
  generateProjectDescription,
  improveContent,
} from "@/lib/api";

interface PersonalInfo {
  fullname: string;
  email: string;
  mobile: string;
  loaction: string;
  portfolio: string;
}

interface WorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
}

interface Education {
  institute: string;
  degree: string;
  startDate: string;
  endDate: string;
}

const TABS = [
  "Personal Info",
  "Summary",
  "Experience",
  "Projects",
  "Education",
  "Skills",
  "Certifications",
];

export default function ResumeEditorPage() {
  const params = useParams();
  const resumeId = params.resumeId as string;

  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: string; message: string } | null>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    fullname: "",
    email: "",
    mobile: "",
    loaction: "",
    portfolio: "",
  });
  const [workExperience, setWorkExperience] = useState<WorkExperience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [certifications, setCertifications] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [newCert, setNewCert] = useState("");

  // AI loading states
  const [aiLoading, setAiLoading] = useState<Record<string, boolean>>({});

  const showToast = (type: string, message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getResume(resumeId);
        if (res.success && res.data) {
          const d = res.data as { resume: Record<string, unknown> };
          const r = d.resume;
          setTitle((r.title as string) || "");
          setSummary((r.summary as string) || "");
          setPersonalInfo({
            fullname: (r.personalInfo as PersonalInfo)?.fullname || "",
            email: (r.personalInfo as PersonalInfo)?.email || "",
            mobile: (r.personalInfo as PersonalInfo)?.mobile || "",
            loaction: (r.personalInfo as PersonalInfo)?.loaction || "",
            portfolio: (r.personalInfo as PersonalInfo)?.portfolio || "",
          });
          setWorkExperience((r.workExperience as WorkExperience[]) || []);
          setProjects((r.projects as Project[]) || []);
          setEducation((r.education as Education[]) || []);
          setSkills((r.skills as string[]) || []);
          setCertifications((r.certifications as string[]) || []);
        }
      } catch (err) {
        console.error("Failed to fetch resume:", err);
        showToast("error", "Failed to load resume");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [resumeId]);

  const handleSave = useCallback(async () => {
    setSaving(true);
    try {
      await updateResume(resumeId, {
        title,
        summary,
        personalInfo,
        workExperience,
        projects,
        education,
        skills,
        certifications,
      });
      showToast("success", "Resume saved successfully!");
    } catch {
      showToast("error", "Failed to save resume");
    } finally {
      setSaving(false);
    }
  }, [resumeId, title, summary, personalInfo, workExperience, projects, education, skills, certifications]);

  // AI Handlers
  const handleAiSummary = async () => {
    setAiLoading((p) => ({ ...p, summary: true }));
    try {
      const res = await generateSummary(title || "Software Developer", "Mid-Level", skills);
      if (res.success && res.data) {
        const d = res.data as { summary: string };
        setSummary(d.summary);
        showToast("success", "Summary generated!");
      }
    } catch {
      showToast("error", "Failed to generate summary");
    } finally {
      setAiLoading((p) => ({ ...p, summary: false }));
    }
  };

  const handleAiSkills = async () => {
    setAiLoading((p) => ({ ...p, skills: true }));
    try {
      const res = await generateSkills(title || "Software Developer", "Mid-Level");
      if (res.success && res.data) {
        const d = res.data as { skills: string };
        const parsed = d.skills
          .split(/[,\n•\-\d.]+/)
          .map((s: string) => s.trim())
          .filter((s: string) => s.length > 1);
        setSkills((prev) => [...new Set([...prev, ...parsed])]);
        showToast("success", "Skills suggested!");
      }
    } catch {
      showToast("error", "Failed to generate skills");
    } finally {
      setAiLoading((p) => ({ ...p, skills: false }));
    }
  };

  const handleAiExperience = async (idx: number) => {
    setAiLoading((p) => ({ ...p, [`exp-${idx}`]: true }));
    try {
      const exp = workExperience[idx];
      const res = await generateExperienceDescription(
        exp.position || "Developer",
        "Mid-Level",
        2,
        skills.slice(0, 5)
      );
      if (res.success && res.data) {
        const d = res.data as { experience: string };
        const updated = [...workExperience];
        updated[idx] = { ...updated[idx], description: d.experience };
        setWorkExperience(updated);
        showToast("success", "Experience generated!");
      }
    } catch {
      showToast("error", "Failed to generate experience");
    } finally {
      setAiLoading((p) => ({ ...p, [`exp-${idx}`]: false }));
    }
  };

  const handleAiProject = async (idx: number) => {
    setAiLoading((p) => ({ ...p, [`proj-${idx}`]: true }));
    try {
      const proj = projects[idx];
      const res = await generateProjectDescription(
        title || "Developer",
        "Mid-Level",
        2,
        proj.techStack.length > 0 ? proj.techStack : skills.slice(0, 5)
      );
      if (res.success && res.data) {
        const d = res.data as { description: string };
        const updated = [...projects];
        updated[idx] = { ...updated[idx], description: d.description };
        setProjects(updated);
        showToast("success", "Project description generated!");
      }
    } catch {
      showToast("error", "Failed to generate project description");
    } finally {
      setAiLoading((p) => ({ ...p, [`proj-${idx}`]: false }));
    }
  };

  const handleImprove = async (content: string, setter: (val: string) => void, key: string) => {
    setAiLoading((p) => ({ ...p, [key]: true }));
    try {
      const res = await improveContent(content);
      if (res.success && res.data) {
        const d = res.data as { summary: string };
        setter(d.summary);
        showToast("success", "Content improved!");
      }
    } catch {
      showToast("error", "Failed to improve content");
    } finally {
      setAiLoading((p) => ({ ...p, [key]: false }));
    }
  };

  // Helper for work experience
  const updateExp = (idx: number, field: keyof WorkExperience, value: string) => {
    const updated = [...workExperience];
    updated[idx] = { ...updated[idx], [field]: value };
    setWorkExperience(updated);
  };

  const addExp = () => {
    setWorkExperience([
      ...workExperience,
      { company: "", position: "", startDate: "", endDate: "", description: "" },
    ]);
  };

  // Helper for projects
  const updateProject = (idx: number, field: keyof Project, value: string | string[]) => {
    const updated = [...projects];
    updated[idx] = { ...updated[idx], [field]: value };
    setProjects(updated);
  };

  const addProject = () => {
    setProjects([
      ...projects,
      { title: "", description: "", techStack: [], githubUrl: "", liveUrl: "" },
    ]);
  };

  // Helper for education
  const updateEdu = (idx: number, field: keyof Education, value: string) => {
    const updated = [...education];
    updated[idx] = { ...updated[idx], [field]: value };
    setEducation(updated);
  };

  const addEdu = () => {
    setEducation([...education, { institute: "", degree: "", startDate: "", endDate: "" }]);
  };

  if (loading) {
    return (
      <div className="animate-fade-in" style={{ padding: "40px" }}>
        <div className="skeleton" style={{ height: "40px", width: "300px", marginBottom: "24px" }} />
        <div className="skeleton" style={{ height: "48px", width: "100%", marginBottom: "24px" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div className="skeleton" style={{ height: "400px" }} />
          <div className="skeleton" style={{ height: "400px" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Resume Title (e.g. Full Stack Developer)"
            className="input-field"
            style={{
              fontSize: "1.5rem",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              background: "transparent",
              border: "none",
              padding: "8px 0",
              width: "500px",
              maxWidth: "100%",
            }}
          />
        </div>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? (
            <>
              <div className="spinner" /> Saving...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Save Resume
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {TABS.map((tab, idx) => (
          <button
            key={tab}
            className={`tab ${activeTab === idx ? "active" : ""}`}
            onClick={() => setActiveTab(idx)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Editor + Preview */}
      <div className="editor-layout">
        {/* Editor Panel */}
        <div className="editor-panel">
          {/* Personal Info */}
          {activeTab === 0 && (
            <div className="glass-card-static" style={{ padding: "24px" }}>
              <h3 style={{ marginBottom: "20px" }}>Personal Information</h3>
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input className="input-field" value={personalInfo.fullname} onChange={(e) => setPersonalInfo({ ...personalInfo, fullname: e.target.value })} placeholder="John Doe" />
              </div>
              <div className="entry-row">
                <div className="input-group">
                  <label className="input-label">Email</label>
                  <input className="input-field" type="email" value={personalInfo.email} onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })} placeholder="john@example.com" />
                </div>
                <div className="input-group">
                  <label className="input-label">Mobile</label>
                  <input className="input-field" value={personalInfo.mobile} onChange={(e) => setPersonalInfo({ ...personalInfo, mobile: e.target.value })} placeholder="+91 98765 43210" />
                </div>
              </div>
              <div className="entry-row">
                <div className="input-group">
                  <label className="input-label">Location</label>
                  <input className="input-field" value={personalInfo.loaction} onChange={(e) => setPersonalInfo({ ...personalInfo, loaction: e.target.value })} placeholder="New Delhi, India" />
                </div>
                <div className="input-group">
                  <label className="input-label">Portfolio URL</label>
                  <input className="input-field" value={personalInfo.portfolio} onChange={(e) => setPersonalInfo({ ...personalInfo, portfolio: e.target.value })} placeholder="https://yourportfolio.com" />
                </div>
              </div>
            </div>
          )}

          {/* Summary */}
          {activeTab === 1 && (
            <div className="glass-card-static" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                <h3>Professional Summary</h3>
                <div style={{ display: "flex", gap: "8px" }}>
                  <AiButton onClick={handleAiSummary} loading={aiLoading.summary} label="Generate" />
                  {summary && (
                    <AiButton
                      onClick={() => handleImprove(summary, setSummary, "improve-summary")}
                      loading={aiLoading["improve-summary"]}
                      label="Improve"
                    />
                  )}
                </div>
              </div>
              <textarea
                className="input-field"
                rows={6}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Write a professional summary or use AI to generate one..."
              />
            </div>
          )}

          {/* Work Experience */}
          {activeTab === 2 && (
            <div>
              {workExperience.map((exp, idx) => (
                <div key={idx} className="glass-card-static dynamic-entry">
                  <div className="dynamic-entry-header">
                    <h4>Experience {idx + 1}</h4>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <AiButton onClick={() => handleAiExperience(idx)} loading={aiLoading[`exp-${idx}`]} label="AI Description" />
                      <button className="btn btn-danger btn-sm" onClick={() => setWorkExperience(workExperience.filter((_, i) => i !== idx))}>Remove</button>
                    </div>
                  </div>
                  <div className="entry-row">
                    <div className="input-group">
                      <label className="input-label">Company</label>
                      <input className="input-field" value={exp.company} onChange={(e) => updateExp(idx, "company", e.target.value)} placeholder="Google" />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Position</label>
                      <input className="input-field" value={exp.position} onChange={(e) => updateExp(idx, "position", e.target.value)} placeholder="Senior Developer" />
                    </div>
                  </div>
                  <div className="entry-row">
                    <div className="input-group">
                      <label className="input-label">Start Date</label>
                      <input className="input-field" type="month" value={exp.startDate} onChange={(e) => updateExp(idx, "startDate", e.target.value)} />
                    </div>
                    <div className="input-group">
                      <label className="input-label">End Date</label>
                      <input className="input-field" type="month" value={exp.endDate} onChange={(e) => updateExp(idx, "endDate", e.target.value)} />
                    </div>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Description</label>
                    <textarea className="input-field" rows={4} value={exp.description} onChange={(e) => updateExp(idx, "description", e.target.value)} placeholder="Describe your responsibilities and achievements..." />
                  </div>
                </div>
              ))}
              <button className="btn btn-secondary" onClick={addExp} style={{ width: "100%" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Add Experience
              </button>
            </div>
          )}

          {/* Projects */}
          {activeTab === 3 && (
            <div>
              {projects.map((proj, idx) => (
                <div key={idx} className="glass-card-static dynamic-entry">
                  <div className="dynamic-entry-header">
                    <h4>Project {idx + 1}</h4>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <AiButton onClick={() => handleAiProject(idx)} loading={aiLoading[`proj-${idx}`]} label="AI Description" />
                      <button className="btn btn-danger btn-sm" onClick={() => setProjects(projects.filter((_, i) => i !== idx))}>Remove</button>
                    </div>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Project Title</label>
                    <input className="input-field" value={proj.title} onChange={(e) => updateProject(idx, "title", e.target.value)} placeholder="E-commerce Platform" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Description</label>
                    <textarea className="input-field" rows={3} value={proj.description} onChange={(e) => updateProject(idx, "description", e.target.value)} placeholder="Describe the project..." />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Tech Stack (comma separated)</label>
                    <input className="input-field" value={proj.techStack.join(", ")} onChange={(e) => updateProject(idx, "techStack", e.target.value.split(",").map((s) => s.trim()))} placeholder="React, Node.js, MongoDB" />
                  </div>
                  <div className="entry-row">
                    <div className="input-group">
                      <label className="input-label">GitHub URL</label>
                      <input className="input-field" value={proj.githubUrl} onChange={(e) => updateProject(idx, "githubUrl", e.target.value)} placeholder="https://github.com/..." />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Live URL</label>
                      <input className="input-field" value={proj.liveUrl} onChange={(e) => updateProject(idx, "liveUrl", e.target.value)} placeholder="https://..." />
                    </div>
                  </div>
                </div>
              ))}
              <button className="btn btn-secondary" onClick={addProject} style={{ width: "100%" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Add Project
              </button>
            </div>
          )}

          {/* Education */}
          {activeTab === 4 && (
            <div>
              {education.map((edu, idx) => (
                <div key={idx} className="glass-card-static dynamic-entry">
                  <div className="dynamic-entry-header">
                    <h4>Education {idx + 1}</h4>
                    <button className="btn btn-danger btn-sm" onClick={() => setEducation(education.filter((_, i) => i !== idx))}>Remove</button>
                  </div>
                  <div className="entry-row">
                    <div className="input-group">
                      <label className="input-label">Institute</label>
                      <input className="input-field" value={edu.institute} onChange={(e) => updateEdu(idx, "institute", e.target.value)} placeholder="MIT" />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Degree</label>
                      <input className="input-field" value={edu.degree} onChange={(e) => updateEdu(idx, "degree", e.target.value)} placeholder="B.Tech in Computer Science" />
                    </div>
                  </div>
                  <div className="entry-row">
                    <div className="input-group">
                      <label className="input-label">Start Date</label>
                      <input className="input-field" type="month" value={edu.startDate} onChange={(e) => updateEdu(idx, "startDate", e.target.value)} />
                    </div>
                    <div className="input-group">
                      <label className="input-label">End Date</label>
                      <input className="input-field" type="month" value={edu.endDate} onChange={(e) => updateEdu(idx, "endDate", e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="btn btn-secondary" onClick={addEdu} style={{ width: "100%" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Add Education
              </button>
            </div>
          )}

          {/* Skills */}
          {activeTab === 5 && (
            <div className="glass-card-static" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                <h3>Skills</h3>
                <AiButton onClick={handleAiSkills} loading={aiLoading.skills} label="AI Suggest" />
              </div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                <input
                  className="input-field"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newSkill.trim()) {
                      setSkills([...skills, newSkill.trim()]);
                      setNewSkill("");
                    }
                  }}
                />
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    if (newSkill.trim()) {
                      setSkills([...skills, newSkill.trim()]);
                      setNewSkill("");
                    }
                  }}
                >
                  Add
                </button>
              </div>
              <div className="tags-container">
                {skills.map((skill, idx) => (
                  <span key={idx} className="tag">
                    {skill}
                    <button className="tag-remove" onClick={() => setSkills(skills.filter((_, i) => i !== idx))}>×</button>
                  </span>
                ))}
              </div>
              {skills.length === 0 && (
                <p style={{ textAlign: "center", padding: "20px 0", color: "var(--text-muted)" }}>
                  No skills added yet. Type or use AI to suggest.
                </p>
              )}
            </div>
          )}

          {/* Certifications */}
          {activeTab === 6 && (
            <div className="glass-card-static" style={{ padding: "24px" }}>
              <h3 style={{ marginBottom: "16px" }}>Certifications</h3>
              <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                <input
                  className="input-field"
                  value={newCert}
                  onChange={(e) => setNewCert(e.target.value)}
                  placeholder="Add certification..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newCert.trim()) {
                      setCertifications([...certifications, newCert.trim()]);
                      setNewCert("");
                    }
                  }}
                />
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    if (newCert.trim()) {
                      setCertifications([...certifications, newCert.trim()]);
                      setNewCert("");
                    }
                  }}
                >
                  Add
                </button>
              </div>
              <div className="tags-container">
                {certifications.map((cert, idx) => (
                  <span key={idx} className="tag">
                    {cert}
                    <button className="tag-remove" onClick={() => setCertifications(certifications.filter((_, i) => i !== idx))}>×</button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Preview Panel */}
        <div className="preview-panel">
          <div className="resume-preview">
            <h1>{personalInfo.fullname || "Your Name"}</h1>
            <div className="contact-line">
              {[personalInfo.email, personalInfo.mobile, personalInfo.loaction, personalInfo.portfolio]
                .filter(Boolean)
                .join(" • ") || "your@email.com • +91 98765 43210"}
            </div>

            {summary && (
              <>
                <h2>Summary</h2>
                <p>{summary}</p>
              </>
            )}

            {workExperience.length > 0 && (
              <>
                <h2>Experience</h2>
                {workExperience.map((exp, idx) => (
                  <div key={idx} style={{ marginBottom: "12px" }}>
                    <h3>
                      {exp.position || "Position"} — {exp.company || "Company"}
                    </h3>
                    <p style={{ fontSize: "10px", color: "#888", marginBottom: "4px" }}>
                      {exp.startDate || "Start"} — {exp.endDate || "Present"}
                    </p>
                    {exp.description && <p>{exp.description}</p>}
                  </div>
                ))}
              </>
            )}

            {projects.length > 0 && (
              <>
                <h2>Projects</h2>
                {projects.map((proj, idx) => (
                  <div key={idx} style={{ marginBottom: "12px" }}>
                    <h3>{proj.title || "Project Title"}</h3>
                    {proj.techStack.length > 0 && (
                      <p style={{ fontSize: "10px", color: "#7C3AED", marginBottom: "4px" }}>
                        {proj.techStack.join(" • ")}
                      </p>
                    )}
                    {proj.description && <p>{proj.description}</p>}
                  </div>
                ))}
              </>
            )}

            {education.length > 0 && (
              <>
                <h2>Education</h2>
                {education.map((edu, idx) => (
                  <div key={idx} style={{ marginBottom: "8px" }}>
                    <h3>{edu.degree || "Degree"}</h3>
                    <p>
                      {edu.institute || "Institute"} | {edu.startDate || "Start"} — {edu.endDate || "End"}
                    </p>
                  </div>
                ))}
              </>
            )}

            {skills.length > 0 && (
              <>
                <h2>Skills</h2>
                <p>{skills.join(" • ")}</p>
              </>
            )}

            {certifications.length > 0 && (
              <>
                <h2>Certifications</h2>
                {certifications.map((cert, idx) => (
                  <p key={idx}>• {cert}</p>
                ))}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type === "success" ? "toast-success" : "toast-error"}`}>
          {toast.type === "success" ? "✓" : "✕"} {toast.message}
        </div>
      )}
    </div>
  );
}
