import { useState } from "react";
import { Toaster, toast } from "sonner";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import { api } from "@/lib/api";

export default function App() {
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem("luma-authenticated") === "true");
  const [role, setRole] = useState(() => sessionStorage.getItem("luma-role") || "student");
  const [screen, setScreen] = useState("login");
  const finishAuth = (result, fallbackRole = "student") => { if (result?.token) sessionStorage.setItem("luma-token", result.token); const nextRole = result?.user?.role || fallbackRole; sessionStorage.setItem("luma-role", nextRole); sessionStorage.setItem("luma-authenticated", "true"); setRole(nextRole); setAuthenticated(true); };
  const handleLogin = async (credentials) => { try { finishAuth(await api.login(credentials.email, credentials.password)); } catch { if (credentials.email === "devanshgarg112@gmail.com" && credentials.password === "devansh") { finishAuth(null, "student"); toast.info("Student demo mode active — start the backend for saved data."); } else if (credentials.email === "admin@luma.local" && credentials.password === "admin123") { finishAuth(null, "admin"); toast.info("Admin demo mode active — start the backend for live records."); } else toast.error("Sign in failed. Start the backend and check your credentials."); } };
  const handleRegister = async (credentials) => { try { finishAuth(await api.register(credentials.name, credentials.email, credentials.password)); } catch { finishAuth(null, "student"); toast.info("Local student account created. Start the backend to persist it."); } };
  const signOut = () => { ["luma-authenticated", "luma-token", "luma-role"].forEach((key) => sessionStorage.removeItem(key)); setAuthenticated(false); setRole("student"); setScreen("login"); };
  return <><Toaster position="bottom-right" richColors />{authenticated ? role === "admin" ? <Admin onLogout={signOut} /> : <Home onLogout={signOut} /> : screen === "register" ? <Register onRegistered={handleRegister} onBack={() => setScreen("login")} /> : <Login onLogin={handleLogin} onRegister={() => setScreen("register")} />}</>;
}
