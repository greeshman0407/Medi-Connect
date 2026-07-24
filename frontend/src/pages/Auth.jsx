import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Stethoscope } from "lucide-react";

export const Login = () => {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back");
      nav("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue your care journey.">
      <form onSubmit={submit} className="flex flex-col gap-4" data-testid="login-form">
        <Field label="Email" type="email" value={email} onChange={setEmail} testid="login-email" />
        <Field label="Password" type="password" value={password} onChange={setPassword} testid="login-password" />
        <button disabled={loading} data-testid="login-submit"
          className="bg-[#2D4A22] hover:bg-[#1E3316] text-white rounded-full px-8 py-4 font-semibold transition disabled:opacity-60">
          {loading ? "Signing in…" : "Sign in"}
        </button>
        <p className="text-sm text-[#5C6A5A] text-center">
          New here? <Link to="/register" className="text-[#2D4A22] font-semibold">Create an account</Link>
        </p>
      </form>
    </AuthShell>
  );
};

export const Register = () => {
  const { register } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(name, email, password);
      toast.success("Account created");
      nav("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <AuthShell title="Create your space" subtitle="A calmer way to manage your health.">
      <form onSubmit={submit} className="flex flex-col gap-4" data-testid="register-form">
        <Field label="Full name" type="text" value={name} onChange={setName} testid="register-name" />
        <Field label="Email" type="email" value={email} onChange={setEmail} testid="register-email" />
        <Field label="Password" type="password" value={password} onChange={setPassword} testid="register-password" />
        <button disabled={loading} data-testid="register-submit"
          className="bg-[#D96C4E] hover:bg-[#C05A3D] text-white rounded-full px-8 py-4 font-semibold transition disabled:opacity-60">
          {loading ? "Creating…" : "Create account"}
        </button>
        <p className="text-sm text-[#5C6A5A] text-center">
          Have an account? <Link to="/login" className="text-[#2D4A22] font-semibold">Sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
};

const Field = ({ label, type, value, onChange, testid }) => (
  <label className="flex flex-col gap-2">
    <span className="text-xs tracking-[0.2em] uppercase font-bold text-[#5C6A5A]">{label}</span>
    <input type={type} required value={value} onChange={(e) => onChange(e.target.value)}
      data-testid={testid}
      className="w-full bg-[#F9F8F6] border border-[#E5E3DC] rounded-[12px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#C2D5C4] focus:border-[#2D4A22] text-[#2C3D2A] transition-all" />
  </label>
);

const AuthShell = ({ title, subtitle, children }) => (
  <div className="min-h-screen grid lg:grid-cols-2">
    <div className="relative hidden lg:flex items-center justify-center bg-[#F2EFEB] p-12 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#C2D5C4_0%,transparent_50%)]" />
      <div className="relative max-w-md">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-10 h-10 rounded-xl bg-[#2D4A22] text-white flex items-center justify-center">
            <Stethoscope className="w-5 h-5" />
          </div>
          <span className="font-display text-2xl font-bold">MediConnect</span>
        </div>
        <h2 className="font-display text-4xl font-bold leading-tight mb-4">Care that feels like a hand on your shoulder.</h2>
        <p className="text-[#5C6A5A]">Symptom checks, doctors, medicines, and labs — gently orchestrated.</p>
      </div>
    </div>
    <div className="flex items-center justify-center p-8 lg:p-16">
      <div className="w-full max-w-md">
        <h1 className="font-display text-4xl font-bold mb-2">{title}</h1>
        <p className="text-[#5C6A5A] mb-8">{subtitle}</p>
        {children}
      </div>
    </div>
  </div>
);
