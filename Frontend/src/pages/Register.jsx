import { useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles, UserRound } from "lucide-react";
import { toast } from "sonner";

export default function Register({ onRegistered, onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    if (name.trim().length < 2 || !email.includes("@") || password.length < 6) {
      setError("Enter your name, a valid email, and a password with at least 6 characters.");
      return;
    }
    localStorage.setItem("luma-user", JSON.stringify({ name: name.trim(), email: email.trim().toLowerCase() }));
    sessionStorage.setItem("luma-authenticated", "true");
    toast.success("Your learning space is ready!");
    onRegistered({ name: name.trim(), email: email.trim().toLowerCase(), password });
  };
  return <main className="login-page register-page"><div className="login-decoration decoration-top" /><div className="login-decoration decoration-bottom" /><section className="login-card"><button className="back-link" type="button" onClick={onBack}><ArrowLeft size={14} /> Back to sign in</button><div className="login-brand"><div className="brand-mark"><span /><span /><span /></div><div><strong>luma</strong><small>learning studio</small></div></div><div className="login-intro"><div className="login-kicker"><Sparkles size={13} /> Start your journey</div><h1>Create your<br /><em>space.</em></h1><p>Set up your learner profile and make progress your own.</p></div><form className="login-form" onSubmit={handleSubmit}><label htmlFor="register-name">Full name</label><div className="login-input-wrap"><UserRound size={17} /><input id="register-name" value={name} onChange={(event) => setName(event.target.value)} required /></div><label htmlFor="register-email">Email address</label><div className="login-input-wrap"><Mail size={17} /><input id="register-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div><label htmlFor="register-password">Create a password</label><div className="login-input-wrap"><LockKeyhole size={17} /><input id="register-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} required /><button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>{error && <p className="login-error" role="alert">{error}</p>}<button className="login-submit" type="submit">Create account <ArrowRight size={16} /></button></form><div className="login-note"><span className="status-dot" /> Your profile stays on this device for this demo</div></section><aside className="login-side-note"><div className="quote-mark">“</div><p>The journey of a thousand lessons begins with one curious step.</p><span>Luma learning philosophy</span></aside><footer className="login-footer"><span>© 2025 Luma Learning Studio</span><span>Private learning workspace</span></footer></main>;
}
