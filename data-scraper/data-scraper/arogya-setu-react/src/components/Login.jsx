import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [identifier, setIdentifier] = useState(""); // email or mobile
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    if (!identifier.trim()) return setErr("Please enter your email or 10-digit mobile.");
    if (!password) return setErr("Please enter your password.");

    try {
      setLoading(true);
      await login({ identifier: identifier.trim(), password });
      nav("/"); // go to main panel
    } catch (e2) {
      setErr(e2?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-head">
          <div className="auth-logo">A</div>
          <div>
            <h2 className="auth-title">Arogya Setu</h2>
            <div className="auth-sub">Sign in to the Civic Issues Panel</div>
          </div>
        </div>

        <form className="auth-body" onSubmit={onSubmit} noValidate>
          {err && <div className="auth-error">{err}</div>}

          <div className="auth-row">
            <label className="auth-label">Email Id / Mobile No.</label>
            <input
              className="auth-input"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. user@mail.com or 9876543210"
              autoComplete="username"
              inputMode="email"
            />
          </div>

          <div className="auth-row">
            <label className="auth-label">Password</label>
            <div style={{ position: "relative" }}>
              <input
                className="auth-input"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="your password"
              />
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setShowPass((s) => !s)}
                style={{
                  position: "absolute",
                  right: 8,
                  top: 6,
                  padding: "6px 10px",
                }}
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="auth-actions" style={{ marginTop: 14 }}>
            <button className="auth-btn" disabled={loading}>
              {loading ? "Signing in…" : "Login"}
            </button>
          </div>

          <div style={{ marginTop: 12, fontSize: ".9rem" }}>
            New here?{" "}
            <Link to="/signup" className="auth-link">
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
