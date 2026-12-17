import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { toast } from "sonner";

const DEMO_EMAIL = "devanshgarg112@gmail.com";
const DEMO_PASSWORD = "devansh";

export default function Login({ onLogin, onRegister }) {
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setError("Please check your email and password.");
      return;
    }

    setError("");
    sessionStorage.setItem("luma-authenticated", "true");
    toast.success("Welcome back, Devansh!");
    onLogin({ email: normalizedEmail, password });
  };

  return (
    <main className="login-page">
      <div className="login-decoration decoration-top" />
      <div className="login-decoration decoration-bottom" />
      <section className="login-card" aria-label="Sign in to Luma Learning Studio">
        <div className="login-brand">
          <div className="brand-mark"><span /><span /><span /></div>
          <div><strong>luma</strong><small>learning studio</small></div>
        </div>
        <div className="login-intro">
          <div className="login-kicker"><Sparkles size={13} /> Your learning space</div>
          <h1>Welcome back,<br /><em>Devansh.</em></h1>
          <p>Sign in to continue building your creative practice.</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email address</label>
          <div className="login-input-wrap">
            <Mail size={17} />
            <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
          </div>
          <label htmlFor="password">Password</label>
          <div className="login-input-wrap">
            <LockKeyhole size={17} />
            <input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
            <button type="button" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
          </div>
          {error && <p className="login-error" role="alert">{error}</p>}
          <div className="login-options"><label className="remember-option"><input type="checkbox" defaultChecked /> <span>Remember me</span></label><button type="button" onClick={() => toast("For this demo, use the provided password.")}>Forgot password?</button></div>
          <button className="login-submit" type="submit">Sign in <ArrowRight size={16} /></button>
        </form>
        <div className="login-note"><span className="status-dot" /> Demo account ready · Your details are prefilled</div>
      <div className="auth-switch">New to Luma? <button type="button" onClick={onRegister}>Create an account</button></div>
      </section>
      <aside className="login-side-note"><div className="quote-mark">“</div><p>Small steps, taken consistently, become remarkable progress.</p><span>Luma learning philosophy</span></aside>
      <footer className="login-footer"><span>© 2025 Luma Learning Studio</span><span>Private learning workspace</span></footer>
    </main>
  );
}
