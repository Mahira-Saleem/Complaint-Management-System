import { useState } from "react";
import { GraduationCap, ShieldCheck, Eye, EyeOff, Moon, Sun } from "lucide-react";

export default function Login({ onLogin, theme, onToggleTheme }) {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const isDark = theme === "dark";

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    setError("");
  };

  const handleDemoAutofill = (demoRole) => {
    setError("");
    setRole(demoRole);
    if (demoRole === "admin") {
      setEmail("admin@campus.edu");
      setPassword("admin123");
    } else {
      setEmail("student@campus.edu");
      setPassword("student123");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email address and password.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const resolvedRole = normalizedEmail === "admin@campus.edu" ? "admin" : role;
    const displayName =
      resolvedRole === "admin"
        ? "System Admin"
        : normalizedEmail === "student@campus.edu"
        ? "Student"
        : normalizedEmail.split("@")[0];

    onLogin({
      name: displayName,
      email: normalizedEmail,
      role: resolvedRole,
    });
  };

  return (
    <div
      className={`min-h-screen flex flex-col justify-center items-center px-3.5 sm:px-6 py-6 sm:py-10 relative transition-colors duration-200 ${
        isDark ? "bg-[#161519] text-[#ece8e1]" : "bg-[#f5efe4] text-[#2a2520]"
      }`}
    >
      {/* Top-Right Theme Toggle Chip */}
      {onToggleTheme && (
        <div className="w-full max-w-[440px] flex justify-end mb-3 sm:mb-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition cursor-pointer ${
              isDark
                ? "bg-[#201e26] border-[#322f3c] text-[#fee3c5] hover:border-[#fee3c5]/50"
                : "bg-[#fbf8f2] border-[#e4dcd0] text-[#4c4339] hover:border-[#82193a]/40"
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#fee3c5]" />
                <span>Warm Cream</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#5c5349]" />
                <span>Soft Charcoal</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Centered Card */}
      <div
        className={`w-full max-w-[440px] rounded-2xl sm:rounded-3xl border p-5 sm:p-8 transition-colors duration-200 ${
          isDark
            ? "bg-[#201e26] border-[#322f3c] shadow-2xl shadow-black/35"
            : "bg-[#fbf8f2] border-[#e7dfd1] shadow-[0_14px_34px_rgba(42,37,32,0.08)]"
        }`}
      >
        <span
          className={`inline-block text-[11px] sm:text-xs font-medium px-3 py-1 rounded-full mb-3.5 ${
            isDark
              ? "bg-[#82193a]/30 text-[#fee3c5]"
              : "bg-[#f4e6e9] text-[#82193a]"
          }`}
        >
          Campus Operations Suite
        </span>

        <h1 className="text-2xl sm:text-[30px] font-bold tracking-tight leading-tight">
          ResolveDesk
        </h1>
        <p
          className={`text-xs sm:text-sm mt-1.5 ${
            isDark ? "text-[#a9a39b]" : "text-[#6c6257]"
          }`}
        >
          Sign in to submit or resolve facility tickets.
        </p>

        {/* Student / Admin Role Toggle */}
        <div
          className={`mt-5 p-1.5 rounded-xl border grid grid-cols-2 gap-1.5 ${
            isDark
              ? "bg-[#17161c] border-[#2e2b37]"
              : "bg-[#f1ece2] border-[#e4dcd0]"
          }`}
        >
          <button
            type="button"
            onClick={() => handleRoleSwitch("student")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
              role === "student"
                ? "bg-[#82193a] text-[#fee3c5] shadow-xs"
                : isDark
                ? "text-[#b6b0a8] hover:text-[#ece8e1]"
                : "text-[#5c5349] hover:text-[#2a2520]"
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>Student</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleSwitch("admin")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
              role === "admin"
                ? "bg-[#82193a] text-[#fee3c5] shadow-xs"
                : isDark
                ? "text-[#b6b0a8] hover:text-[#ece8e1]"
                : "text-[#5c5349] hover:text-[#2a2520]"
            }`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Admin</span>
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className={`block text-[11px] font-semibold uppercase tracking-wider mb-2 ${
                isDark ? "text-[#b2aca4]" : "text-[#574e44]"
              }`}
            >
              EMAIL ADDRESS
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                role === "admin" ? "admin@campus.edu" : "student@campus.edu"
              }
              className={`w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border text-xs sm:text-sm outline-none transition ${
                isDark
                  ? "bg-[#17161c] border-[#322f3c] text-[#ece8e1] placeholder:text-[#78726a] focus:border-[#fee3c5]/60"
                  : "bg-[#f8f4ec] border-[#ded5c6] text-[#2a2520] placeholder:text-[#9b9084] focus:border-[#82193a] focus:bg-[#fffdf9]"
              }`}
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className={`block text-[11px] font-semibold uppercase tracking-wider mb-2 ${
                isDark ? "text-[#b2aca4]" : "text-[#574e44]"
              }`}
            >
              PASSWORD
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className={`w-full pl-3.5 sm:pl-4 pr-11 py-2.5 sm:py-3 rounded-xl border text-xs sm:text-sm outline-none transition ${
                  isDark
                    ? "bg-[#17161c] border-[#322f3c] text-[#ece8e1] placeholder:text-[#78726a] focus:border-[#fee3c5]/60"
                    : "bg-[#f8f4ec] border-[#ded5c6] text-[#2a2520] placeholder:text-[#9b9084] focus:border-[#82193a] focus:bg-[#fffdf9]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className={`p-1.5 rounded-lg transition cursor-pointer absolute right-2.5 top-1/2 -translate-y-1/2 ${
                  isDark
                    ? "text-[#9a938a] hover:text-[#fee3c5]"
                    : "text-[#7a7064] hover:text-[#82193a]"
                }`}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && <p className="text-xs font-medium text-rose-500">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#82193a] hover:bg-[#6d132f] active:bg-[#5c0f27] text-[#fee3c5] text-sm font-semibold transition cursor-pointer shadow-xs"
          >
            {role === "admin" ? "Sign In as Admin" : "Sign In as Student"}
          </button>
        </form>

        {/* Demo Accounts */}
        <div
          className={`mt-6 pt-5 border-t ${
            isDark ? "border-[#2e2b37]" : "border-[#ece4d8]"
          }`}
        >
          <p
            className={`text-center text-[11px] font-semibold uppercase tracking-widest mb-3 ${
              isDark ? "text-[#9e978e]" : "text-[#8a7f73]"
            }`}
          >
            DEMO ACCOUNTS
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => handleDemoAutofill("student")}
              className={`py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-medium transition cursor-pointer ${
                isDark
                  ? "bg-[#17161c] border-[#322f3c] text-[#ece8e1] hover:border-[#fee3c5]/50 hover:text-[#fee3c5]"
                  : "bg-[#f7f3ea] border-[#e2d9cb] text-[#3a332b] hover:border-[#82193a]/40 hover:bg-[#fbf8f2]"
              }`}
            >
              Demo Student
            </button>

            <button
              type="button"
              onClick={() => handleDemoAutofill("admin")}
              className={`py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-medium transition cursor-pointer ${
                isDark
                  ? "bg-[#17161c] border-[#322f3c] text-[#ece8e1] hover:border-[#fee3c5]/50 hover:text-[#fee3c5]"
                  : "bg-[#f7f3ea] border-[#e2d9cb] text-[#3a332b] hover:border-[#82193a]/40 hover:bg-[#fbf8f2]"
              }`}
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}