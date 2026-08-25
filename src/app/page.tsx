import Link from "next/link";

export default function HomePage() {
  return (
    <div className="auth-container" style={{ flexDirection: "column", gap: "16px" }}>
      <div className="auth-bg-orb" />
      <div className="auth-bg-orb" />
      <div className="auth-bg-orb" />

      <div style={{ textAlign: "center", position: "relative", zIndex: 10, maxWidth: "600px" }}>
        <h1
          style={{
            fontSize: "3.5rem",
            fontFamily: "var(--font-display)",
            background: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 50%, #4F46E5 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "16px",
            lineHeight: 1.1,
          }}
        >
          ResumeForge
        </h1>
        <p style={{ fontSize: "1.25rem", color: "var(--text-secondary)", marginBottom: "40px", lineHeight: 1.6 }}>
          Build professional, ATS-optimized resumes powered by AI.
          <br />
          Stand out. Get hired. Faster.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
          <Link href="/register" className="btn btn-primary btn-lg">
            Get Started Free
          </Link>
          <Link href="/login" className="btn btn-secondary btn-lg">
            Sign In
          </Link>
        </div>

        <div style={{ display: "flex", gap: "40px", justifyContent: "center", marginTop: "60px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
              AI-Powered
            </div>
            <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>Resume Builder</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
              ATS Score
            </div>
            <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>Optimization</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
              Gemini AI
            </div>
            <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>Content Generation</div>
          </div>
        </div>
      </div>
    </div>
  );
}