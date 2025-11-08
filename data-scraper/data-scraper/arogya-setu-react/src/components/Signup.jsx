import { useState, useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const strength = useMemo(() => {
    const p = form.password || "";
    let score = 0;
    if (p.length >= 6) score++;
    if (p.length >= 10) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/\d/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score; // 0..5
  }, [form.password]);

  const strengthLabel = ["Too weak", "Weak", "Ok", "Good", "Strong", "Elite"][strength];

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    // validations
    if (!form.fullName.trim()) return setErr("Please enter your full name.");
    if (!/^\d{10}$/.test(String(form.mobile).replace(/\D/g, "").slice(-10)))
      return setErr("Enter a valid 10-digit mobile number.");
    if (!/\S+@\S+\.\S+/.test(form.email))
      return setErr("Enter a valid email address.");
    if (form.password.length < 6)
      return setErr("Password must be at least 6 characters.");
    if (form.password !== form.confirm)
      return setErr("Passwords do not match.");

    try {
      setLoading(true);
      await signup({
        fullName: form.fullName.trim(),
        mobile: String(form.mobile).replace(/\D/g, "").slice(-10),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      nav("/"); // go to main panel
    } catch (e2) {
      setErr(e2?.message || "Signup failed. Please try again.");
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
            <h2 className="auth-title">Create account</h2>
            <div className="auth-sub">Join the Civic Issues Panel</div>
          </div>
        </div>

        <form className="auth-body" onSubmit={onSubmit} noValidate>
          {err && <div className="auth-error">{err}</div>}

          <div className="auth-row">
            <label className="auth-label">Full Name</label>
            <input
              className="auth-input"
              name="fullName"
              value={form.fullName}
              onChange={onChange}
              placeholder="e.g. Priya Sharma"
              autoComplete="name"
            />
          </div>

          <div className="auth-row">
            <label className="auth-label">Mobile No.</label>
            <input
              className="auth-input"
              name="mobile"
              value={form.mobile}
              onChange={onChange}
              placeholder="10-digit number"
              inputMode="numeric"
              autoComplete="tel"
            />
          </div>

          <div className="auth-row">
            <label className="auth-label">Email Id</label>
            <input
              className="auth-input"
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <div className="auth-row">
            <label className="auth-label">Password</label>
            <div style={{ position: "relative" }}>
              <input
                className="auth-input"
                type={showPass ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={onChange}
                placeholder="min 6 characters"
                autoComplete="new-password"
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
            {/* strength bar */}
            <div style={{ marginTop: 6 }}>
              <div
                style={{
                  height: 6,
                  borderRadius: 8,
                  background: "rgba(255,255,255,.06)",
                  border: "1px solid rgba(255,255,255,.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${(strength / 5) * 100}%`,
                    height: "100%",
                    background:
                      strength >= 4
                        ? "linear-gradient(90deg,#22c55e,#16a34a)"
                        : strength >= 3
                        ? "linear-gradient(90deg,#f59e0b,#3aa0ff)"
                        : "linear-gradient(90deg,#ef4444,#f59e0b)",
                    transition: "width .25s ease",
                  }}
                />
              </div>
              <small style={{ color: "#9cc3e7" }}>{strengthLabel}</small>
            </div>
          </div>

          <div className="auth-row">
            <label className="auth-label">Confirm Password</label>
            <div style={{ position: "relative" }}>
              <input
                className="auth-input"
                type={showConfirm ? "text" : "password"}
                name="confirm"
                value={form.confirm}
                onChange={onChange}
                placeholder="re-enter password"
                autoComplete="new-password"
              />
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setShowConfirm((s) => !s)}
                style={{
                  position: "absolute",
                  right: 8,
                  top: 6,
                  padding: "6px 10px",
                }}
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="auth-actions" style={{ marginTop: 14 }}>
            <button className="auth-btn" disabled={loading}>
              {loading ? "Creating…" : "Sign Up"}
            </button>
          </div>

          <div style={{ marginTop: 12, fontSize: ".9rem" }}>
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
