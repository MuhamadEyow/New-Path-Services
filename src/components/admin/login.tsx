import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand, Notice } from "@/components/site/common";
import { authenticate } from "@/services/mock";
export function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setError("");
    if (!email || !password) {
      setError("Enter your email and password.");
      return;
    }
    setBusy(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    if (!authenticate(email, password)) {
      setError("Incorrect demo email or password.");
      setBusy(false);
      return;
    }
    sessionStorage.setItem("nps-demo-session", "active");
    await navigate({ to: "/admin/dashboard" });
  }
  return (
    <main className="admin-login">
      <div className="login-panel">
        <Brand />
        <h1>Demo Admin Sign In</h1>
        <p>Manage synthetic applications, inquiries, and messages.</p>
        <Notice>Demo authentication only. This is not production-grade security.</Notice>
        <form className="form-stack" onSubmit={submit}>
          <div className="field">
            <label htmlFor="admin-email">Email Address</label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="admin-password">Password</label>
            <div className="password-wrap">
              <input
                id="admin-password"
                autoComplete="current-password"
                type={show ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff /> : <Eye />}
              </Button>
            </div>
          </div>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <Button disabled={busy} type="submit">
            {busy ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
            {busy ? "Signing In…" : "Sign In"}
          </Button>
        </form>
        <div className="notice mt-6">
          <div>
            <strong>Synthetic demo credentials</strong>
            <p>
              Email: admin@example.com
              <br />
              Password: NPSDemo@123
            </p>
          </div>
        </div>
        <Link className="text-link" to="/">
          Return to Website
          <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
