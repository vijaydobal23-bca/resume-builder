"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await registerUser(name, email, password, mobile);
      if (res.success) {
        router.push("/dashboard");
      } else {
        setError(res.message || "Registration failed");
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
        <p>Create your account</p>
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
          <label htmlFor="name" className="input-label">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            className="input-field"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="reg-email" className="input-label">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            className="input-field"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="mobile" className="input-label">
            Mobile Number
          </label>
          <input
            id="mobile"
            type="tel"
            className="input-field"
            placeholder="9876543210"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            maxLength={10}
          />
        </div>

        <div className="input-group">
          <label htmlFor="reg-password" className="input-label">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            className="input-field"
            placeholder="Minimum 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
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
              Creating account...
            </>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      <div className="auth-footer">
        Already have an account?{" "}
        <Link href="/login">Sign In</Link>
      </div>
    </div>
  );
}
