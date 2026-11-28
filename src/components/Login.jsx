import { useState } from "react";
import { Eye, EyeOff, AlertCircle, CheckCircle2, Sun, Moon, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";

export default function Login({ theme, onToggleTheme }) {
  const [mode, setMode] = useState("signin"); // signin | signup
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const isDark = theme === "dark";
  const isSignup = mode === "signup";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!email.trim() || !password.trim() || (isSignup && !name.trim())) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    if (isSignup) {
      const { data, error: err } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { name: name.trim() } },
      });
      if (err) setError(err.message);
      else if (!data.session) setInfo("Account created. Email confirm karein, phir sign in karein.");
    } else {
      const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (err) setError("Invalid email or password.");
    }
    setLoading(false);
  };

  const inputClass = isDark
    ? "bg-[#17161b] border-[#312e39] text-[#ece8e1] placeholder:text-[#6f6a63] focus:border-[#82193a]"
    : "bg-[#f6f1e7] border-[#dcd0bc] text-[#2a2520] placeholder:text-[#9c8e7c] focus:border-[#82193a] focus:bg-[#fdfbf7]";
  const labelClass = `block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
    isDark ? "text-[#a9a39b]" : "text-[#63584b]"
  }`;

  return (
    <div
      className={`min-h-screen flex flex-col p-4 sm:p-6 transition-colors ${
        isDark ? "bg-[#161519] text-[#ece8e1]" : "bg-[#f5efe4] text-[#2a2520]"
      }`}
    >
      <div className="flex justify-end max-w-6xl w-full mx-auto">
        <button
          type="button"
          onClick={onToggleTheme}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition cursor-pointer ${
            isDark
              ? "bg-[#211f26] border-[#34313c] text-[#ece8e1] hover:bg-[#2a2730]"
              : "bg-[#fbf8f2] border-[#dfd3be] text-[#4a4035] hover:bg-[#efe7d8]"
          }`}
        >
          {isDark ? <Sun className="w-4 h-4 text-[#fee3c5]" /> : <Moon className="w-4 h-4" />}
          <span>{isDark ? "Vanilla Cream" : "Soft Charcoal"}</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center py-6">
        <div
          className={`max-w-md w-full rounded-2xl border p-5 sm:p-8 shadow-xl ${
            isDark ? "bg-[#1f1d24] border-[#312e39]" : "bg-[#fbf8f2] border-[#e2d8c7]"
          }`}
        >
          <div className="mb-6">
            <div
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium mb-3 ${
                isDark ? "bg-[#82193a]/25 text-[#fee3c5]" : "bg-[#82193a]/12 text-[#82193a]"
              }`}
            >
              Campus Operations Suite
            </div>
            <h1 className="text-2xl font-bold tracking-tight">ResolveDesk</h1>
            <p className={`text-sm mt-1 ${isDark ? "text-[#a9a39b]" : "text-[#6b5f51]"}`}>
              {isSignup ? "Create a student account." : "Sign in to submit or resolve facility tickets."}
            </p>
          </div>

          <div
            className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl mb-6 border ${
              isDark ? "bg-[#17161b] border-[#2d2a34]" : "bg-[#efe7d8] border-[#e2d8c7]"
            }`}
          >
            {[
              ["signin", "Sign In"],
              ["signup", "Sign Up"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMode(id);
                  setError("");
                  setInfo("");
                }}
                className={`py-2 text-sm font-medium rounded-lg transition cursor-pointer ${
                  mode === id
                    ? "bg-[#82193a] text-[#fee3c5] shadow-xs"
                    : isDark
                    ? "text-[#a9a39b] hover:text-[#ece8e1]"
                    : "text-[#63584b] hover:text-[#2a2520]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {error && (
            <div
              className={`mb-4 p-3 rounded-xl border flex items-start gap-2 text-sm ${
                isDark ? "bg-rose-950/45 border-rose-900/60 text-rose-300" : "bg-rose-50 border-rose-200 text-rose-800"
              }`}
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
          {info && (
            <div
              className={`mb-4 p-3 rounded-xl border flex items-start gap-2 text-sm ${
                isDark
                  ? "bg-emerald-950/40 border-emerald-900/60 text-emerald-300"
                  : "bg-emerald-50 border-emerald-200 text-emerald-800"
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{info}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition ${inputClass}`}
                />
              </div>
            )}

            <div>
              <label className={labelClass}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@campus.edu"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition ${inputClass}`}
              />
            </div>

            <div>
              <label className={labelClass}>Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className={`w-full px-4 py-2.5 pr-10 rounded-xl border text-sm outline-none transition ${inputClass}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer ${
                    isDark ? "text-[#7a746c] hover:text-[#ece8e1]" : "text-[#8c7e6d] hover:text-[#2a2520]"
                  }`}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#82193a] hover:bg-[#6b1430] disabled:opacity-60 text-[#fee3c5] font-medium py-2.5 rounded-xl transition cursor-pointer shadow-sm"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSignup ? "Create Account" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
