"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginUser(email, password);
      if (res.success) {
        router.push("/dashboard");
      } else {
        setError(res.message || "Login failed");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card glass-card-static animate-fade-in">
      <div className="auth-logo">
        <h1>ResumeForge</h1>
        <p>Build AI-Powered Resumes</p>
      </div>

      <form onSubmit={handleSubmit}>
        {error && (
          <div
            className="toast-error"
            style={{
              padding: "10px 16px",
              borderRadius: "var(--radius)",
              marginBottom: "20px",
              fontSize: "0.875rem",
            }}
          >
            {error}
          </div>
        )}

        <div className="input-group">
          <label htmlFor="email" className="input-label">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            className="input-field"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="password" className="input-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="input-field"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-lg"
          style={{ width: "100%", marginTop: "8px" }}
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="spinner" />
              Signing in...
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      <div className="auth-footer">
        Don&apos;t have an account?{" "}
        <Link href="/register">Sign Up</Link>
      </div>
    </div>
  );
}
