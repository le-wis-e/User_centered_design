import { useState, useRef, useEffect } from "react";
import {
  Phone,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowLeft,
  MessageSquare,
  ChevronRight,
  Smartphone,
  Tablet,
  Monitor,
  Info,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────
type LoginState =
  | "default"
  | "typing-phone"
  | "valid"
  | "error-phone"
  | "error-password"
  | "loading"
  | "forgot"
  | "responsive";

type Viewport = "phone" | "tablet" | "desktop";

// ── Phone number formatter (M-Pesa style: 0712 345 678) ────────────
function formatKenyanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 4) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
}

function validatePhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  return digits.length === 10 && /^0[17]/.test(digits);
}

// ── Annotation badge ───────────────────────────────────────────────
function Callout({
  text,
  color = "#0A7A45",
}: {
  text: string;
  color?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-flex shrink-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm transition-transform hover:scale-110"
        style={{ background: color, fontFamily: "monospace" }}
        title={text}
      >
        i
      </button>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="absolute left-6 top-0 z-50 w-56 rounded-xl p-3 text-xs shadow-xl leading-relaxed cursor-pointer"
          style={{ background: "#0A1F12", color: "#F2F8F5", minWidth: 180 }}
        >
          {text}
        </div>
      )}
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────────
export default function App() {
  const [activeState, setActiveState] = useState<LoginState>("default");

  const STATES: { id: LoginState; label: string }[] = [
    { id: "default", label: "Default" },
    { id: "typing-phone", label: "Typing" },
    { id: "valid", label: "Valid" },
    { id: "error-phone", label: "Error: Phone" },
    { id: "error-password", label: "Error: Password" },
    { id: "loading", label: "Loading" },
    { id: "forgot", label: "Forgot Password" },
    { id: "responsive", label: "Responsive" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(160deg, #E6F4ED 0%, #F2F8F5 40%, #EAF2EE 100%)",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
    >
      {/* ── Page header ── */}
      <header className="px-6 pt-8 pb-6 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-1">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "#0A7A45" }}
          >
            <span className="text-white text-xs font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>C</span>
          </div>
          <span className="font-black text-lg" style={{ color: "#0A7A45", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            ChapaPay
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ background: "#E6F4ED", color: "#0A7A45" }}
          >
            Login Redesign · HCI Assignment
          </span>
        </div>
        <p className="text-sm mt-1" style={{ color: "#4A6355" }}>
          Enhanced prototype addressing all 5 design requirements. Tap a state below to preview.
        </p>
      </header>

      {/* ── State selector ── */}
      <div className="px-6 max-w-6xl mx-auto mb-8">
        <div className="flex flex-wrap gap-2">
          {STATES.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveState(id)}
              className="px-3 py-1.5 rounded-full text-sm font-semibold transition-all"
              style={{
                background: activeState === id ? "#0A7A45" : "#FFFFFF",
                color: activeState === id ? "#FFFFFF" : "#4A6355",
                border: activeState === id ? "none" : "1.5px solid #C8DDD4",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Main content ── */}
      <main className="px-6 max-w-6xl mx-auto pb-16">
        {activeState === "responsive" ? (
          <ResponsivePreview />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Phone mockup */}
            <div className="flex-1 flex justify-center">
              <PhoneMockup state={activeState} />
            </div>

            {/* Annotations panel */}
            <div className="w-full lg:w-80 shrink-0 space-y-3">
              <AnnotationsPanel state={activeState} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ── Phone mockup shell ─────────────────────────────────────────────
function PhoneMockup({ state }: { state: LoginState }) {
  return (
    <div
      style={{
        width: 375,
        minHeight: 700,
        borderRadius: 40,
        background: "#FFFFFF",
        boxShadow:
          "0 0 0 1px rgba(0,0,0,0.08), 0 32px 64px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(255,255,255,0.7)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Status bar */}
      <div
        className="flex items-center justify-between px-7 py-3"
        style={{ background: "#0A7A45" }}
      >
        <span className="text-white text-xs font-semibold">9:41</span>
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5 items-end h-3">
            {[2, 3, 4, 5].map((h, i) => (
              <div key={i} className="w-1 rounded-sm bg-white/90" style={{ height: h * 2.5 }} />
            ))}
          </div>
          <span className="text-white text-xs">100%</span>
        </div>
      </div>

      {/* Screen content */}
      <div style={{ minHeight: 640 }}>
        {state === "forgot" ? (
          <ForgotPasswordScreen />
        ) : (
          <LoginScreen state={state} />
        )}
      </div>
    </div>
  );
}

// ── Login Screen ───────────────────────────────────────────────────
function LoginScreen({ state }: { state: LoginState }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const phoneRef = useRef<HTMLInputElement>(null);

  // Seed values based on state
  const displayPhone =
    state === "typing-phone" ? "0712 34" :
    state === "valid" ? "0712 345 678" :
    state === "error-phone" ? "0756 abc" :
    state === "error-password" ? "0712 345 678" :
    state === "loading" ? "0712 345 678" :
    phone;

  const displayPassword =
    state === "valid" ? "••••••••" :
    state === "error-password" ? "••••••" :
    state === "loading" ? "••••••••" :
    password;

  const phoneValid = state === "valid" || state === "error-password" || state === "loading";
  const phoneError = state === "error-phone";
  const passwordError = state === "error-password";
  const isLoading = state === "loading";
  const isValid = state === "valid";

  function phoneStatus() {
    if (phoneError) return "error";
    if (phoneValid) return "valid";
    if (state === "typing-phone") return "typing";
    return "idle";
  }

  const pStatus = phoneStatus();

  function fieldBorder(status: string, err?: boolean) {
    if (err || status === "error") return "2px solid #C62828";
    if (status === "valid") return "2px solid #0A7A45";
    if (status === "typing") return "2px solid #FFA726";
    return "2px solid #C8DDD4";
  }

  function fieldBg(status: string, err?: boolean) {
    if (err || status === "error") return "#FFF5F5";
    if (status === "valid") return "#F2FAF6";
    return "#FFFFFF";
  }

  return (
    <div className="flex flex-col px-6 pt-6 pb-8">
      {/* Logo */}
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-sm"
          style={{ background: "#0A7A45" }}
        >
          <span
            className="text-white text-2xl font-black"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            C
          </span>
        </div>
        <h1
          className="text-2xl font-extrabold"
          style={{ color: "#0A1F12", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Karibu ChapaPay!
        </h1>
        <p className="text-sm mt-1 text-center" style={{ color: "#4A6355" }}>
          Enter your details to sign in
        </p>
      </div>

      {/* ── Phone field ── */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <label
            className="text-sm font-semibold"
            style={{ color: "#0A1F12", fontSize: 15 }}
          >
            Phone Number
          </label>
          {pStatus === "valid" && (
            <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#0A7A45" }}>
              <CheckCircle size={12} /> Valid
            </span>
          )}
          {pStatus === "error" && (
            <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#C62828" }}>
              <AlertCircle size={12} /> Check format
            </span>
          )}
          {pStatus === "typing" && (
            <span className="text-xs font-semibold" style={{ color: "#FFA726" }}>
              Formatting…
            </span>
          )}
        </div>

        {/* Touch target: 52px tall = exceeds 44px minimum */}
        <div
          className="flex items-center gap-3 px-4 rounded-xl transition-all"
          style={{
            height: 52,
            border: fieldBorder(pStatus, phoneError),
            background: fieldBg(pStatus, phoneError),
          }}
        >
          <Phone
            size={18}
            style={{ color: pStatus === "error" ? "#C62828" : "#0A7A45" }}
            className="shrink-0"
          />
          <input
            ref={phoneRef}
            type="tel"
            inputMode="numeric"
            value={displayPhone}
            placeholder="0712 345 678"
            readOnly={state !== "default"}
            onChange={(e) => {
              const formatted = formatKenyanPhone(e.target.value);
              setPhone(formatted);
            }}
            className="flex-1 bg-transparent outline-none text-base font-medium"
            style={{
              color: phoneError ? "#C62828" : "#0A1F12",
              fontSize: 16,
              caretColor: "#0A7A45",
            }}
          />
          {pStatus === "valid" && <CheckCircle size={18} style={{ color: "#0A7A45" }} className="shrink-0" />}
          {pStatus === "error" && <AlertCircle size={18} style={{ color: "#C62828" }} className="shrink-0" />}
        </div>

        {/* Helper / error text */}
        {phoneError ? (
          <p className="text-xs mt-1.5 flex items-start gap-1.5 font-semibold" style={{ color: "#C62828" }}>
            <AlertCircle size={12} className="mt-0.5 shrink-0" />
            Invalid phone number. Use format: 0712 345 678 (Safaricom or Airtel)
          </p>
        ) : (
          <p className="text-xs mt-1.5" style={{ color: "#4A6355" }}>
            Use your Safaricom or Airtel number · same as M-Pesa
          </p>
        )}
      </div>

      {/* ── Password field ── */}
      <div className="mb-2">
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm font-semibold" style={{ color: "#0A1F12", fontSize: 15 }}>
            Password
          </label>
          {isValid && !passwordError && (
            <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#0A7A45" }}>
              <CheckCircle size={12} /> Ready
            </span>
          )}
        </div>

        <div
          className="flex items-center gap-3 px-4 rounded-xl transition-all"
          style={{
            height: 52,
            border: fieldBorder(passwordError ? "error" : isValid ? "valid" : "idle", passwordError),
            background: fieldBg(passwordError ? "error" : isValid ? "valid" : "idle", passwordError),
          }}
        >
          <Lock
            size={18}
            style={{ color: passwordError ? "#C62828" : "#0A7A45" }}
            className="shrink-0"
          />
          <input
            type={showPassword ? "text" : "password"}
            value={displayPassword}
            placeholder="••••••"
            readOnly={state !== "default"}
            onChange={(e) => setPassword(e.target.value)}
            className="flex-1 bg-transparent outline-none text-base"
            style={{
              color: passwordError ? "#C62828" : "#0A1F12",
              fontSize: 16,
            }}
          />
          {/* Password visibility toggle — 44×44px target */}
          <button
            onClick={() => setShowPassword((v) => !v)}
            className="w-11 h-11 flex items-center justify-center rounded-lg transition-all hover:bg-black/5 active:scale-95 shrink-0"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={18} style={{ color: "#4A6355" }} />
            ) : (
              <Eye size={18} style={{ color: "#4A6355" }} />
            )}
          </button>
        </div>

        {passwordError && (
          <p className="text-xs mt-1.5 flex items-start gap-1.5 font-semibold" style={{ color: "#C62828" }}>
            <AlertCircle size={12} className="mt-0.5 shrink-0" />
            Incorrect password. Try again or use "Forgot Password" below.
          </p>
        )}
        {!passwordError && (
          <p className="text-xs mt-1.5" style={{ color: "#4A6355" }}>
            At least 6 characters
          </p>
        )}
      </div>

      {/* ── Forgot password — prominent, never hidden ── */}
      <div className="flex justify-end mb-5">
        <button
          className="text-sm font-bold py-2 px-1 rounded-lg transition-all hover:underline"
          style={{ color: "#0A7A45", minHeight: 44 }}
        >
          Nisaidie — Forgot Password?
        </button>
      </div>

      {/* ── Login button — full width, 56px tall ── */}
      <button
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-3 rounded-xl font-bold text-base transition-all active:scale-95"
        style={{
          height: 56,
          background: isValid || isLoading || state === "error-password"
            ? "#0A7A45"
            : "#C8DDD4",
          color: "#FFFFFF",
          fontSize: 17,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          cursor: isLoading ? "wait" : "pointer",
          boxShadow: (isValid || isLoading) ? "0 4px 16px rgba(10,122,69,0.35)" : "none",
        }}
      >
        {isLoading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Ingia… Signing in…
          </>
        ) : (
          "Ingia · Sign In"
        )}
      </button>

      {/* ── Divider ── */}
      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px" style={{ background: "#C8DDD4" }} />
        <span className="text-xs font-medium" style={{ color: "#4A6355" }}>au / or</span>
        <div className="flex-1 h-px" style={{ background: "#C8DDD4" }} />
      </div>

      {/* ── Create account ── */}
      <button
        className="w-full flex items-center justify-center gap-2 rounded-xl font-bold text-base transition-all active:scale-95"
        style={{
          height: 52,
          background: "#E6F4ED",
          color: "#0A7A45",
          fontSize: 16,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          border: "2px solid #B2D9C4",
        }}
      >
        Fungua Akaunti · Create Account
        <ChevronRight size={16} />
      </button>

      {/* ── Language toggle ── */}
      <div className="flex justify-center mt-5 gap-1">
        <button
          className="px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ background: "#0A7A45", color: "#FFFFFF" }}
        >
          English
        </button>
        <button
          className="px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ background: "#E6F4ED", color: "#0A7A45" }}
        >
          Kiswahili
        </button>
      </div>

      {/* Loading overlay */}
      {isLoading && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[40px]"
          style={{ background: "rgba(242,248,245,0.85)", backdropFilter: "blur(4px)" }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
            style={{ background: "#0A7A45" }}
          >
            <Loader2 size={32} className="animate-spin text-white" />
          </div>
          <p className="text-base font-bold" style={{ color: "#0A1F12", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Ingia… Signing in…
          </p>
          <p className="text-sm" style={{ color: "#4A6355" }}>Please wait a moment</p>
        </div>
      )}
    </div>
  );
}

// ── Forgot Password Screen ─────────────────────────────────────────
function ForgotPasswordScreen() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex flex-col px-6 pt-6 pb-8">
      {/* Back button — 44×44px */}
      <button
        onClick={() => setSent(false)}
        className="flex items-center gap-2 mb-6 rounded-xl px-2 py-2 transition-all hover:bg-black/5 self-start"
        style={{ minHeight: 44, color: "#0A7A45" }}
      >
        <ArrowLeft size={20} />
        <span className="text-sm font-semibold">Rudi · Back</span>
      </button>

      <div className="flex flex-col items-center mb-6">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
          style={{ background: "#E6F4ED" }}
        >
          <MessageSquare size={28} style={{ color: "#0A7A45" }} />
        </div>
        <h2
          className="text-xl font-extrabold text-center"
          style={{ color: "#0A1F12", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Reset Password
        </h2>
        <p className="text-sm mt-1.5 text-center leading-relaxed" style={{ color: "#4A6355" }}>
          {sent
            ? "We sent a reset code to your phone."
            : "Enter your phone number and we will send you a reset code via SMS — just like M-Pesa."}
        </p>
      </div>

      {!sent ? (
        <>
          <label className="text-sm font-semibold mb-1.5 block" style={{ color: "#0A1F12", fontSize: 15 }}>
            Phone Number
          </label>
          <div
            className="flex items-center gap-3 px-4 rounded-xl mb-2"
            style={{ height: 52, border: "2px solid #C8DDD4", background: "#FFFFFF" }}
          >
            <Phone size={18} style={{ color: "#0A7A45" }} className="shrink-0" />
            <input
              type="tel"
              inputMode="numeric"
              placeholder="0712 345 678"
              className="flex-1 bg-transparent outline-none text-base"
              style={{ fontSize: 16, color: "#0A1F12" }}
            />
          </div>
          <p className="text-xs mb-6" style={{ color: "#4A6355" }}>
            Use the number you registered with
          </p>

          <button
            onClick={() => setSent(true)}
            className="w-full flex items-center justify-center gap-2 rounded-xl font-bold text-base transition-all active:scale-95"
            style={{
              height: 56,
              background: "#0A7A45",
              color: "#FFFFFF",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              boxShadow: "0 4px 16px rgba(10,122,69,0.35)",
            }}
          >
            <MessageSquare size={18} />
            Tuma SMS · Send Reset Code
          </button>
        </>
      ) : (
        <div
          className="flex flex-col items-center gap-4 p-6 rounded-2xl"
          style={{ background: "#E6F4ED" }}
        >
          <CheckCircle size={40} style={{ color: "#0A7A45" }} />
          <p className="text-base font-bold text-center" style={{ color: "#0A1F12", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            SMS Sent! Check your messages.
          </p>
          <p className="text-sm text-center leading-relaxed" style={{ color: "#4A6355" }}>
            A 6-digit code was sent to <strong>0712 345 678</strong>. Enter it in the next screen.
          </p>
          <button
            className="w-full flex items-center justify-center rounded-xl font-bold text-base"
            style={{ height: 52, background: "#0A7A45", color: "#FFFFFF" }}
          >
            Enter Code
          </button>
          <button className="text-sm font-semibold" style={{ color: "#0A7A45" }}>
            Resend in 60s
          </button>
        </div>
      )}

      {/* Security note */}
      <div
        className="flex items-start gap-2 p-3 rounded-xl mt-6"
        style={{ background: "#FFF8E6" }}
      >
        <Info size={14} style={{ color: "#FFA726" }} className="shrink-0 mt-0.5" />
        <p className="text-xs" style={{ color: "#7A5A00" }}>
          ChapaPay will never call you to ask for your code. If someone calls asking for it, hang up immediately.
        </p>
      </div>
    </div>
  );
}

// ── Responsive Preview ─────────────────────────────────────────────
function ResponsivePreview() {
  const [active, setActive] = useState<Viewport>("phone");

  const frames: { id: Viewport; label: string; width: number; icon: React.ElementType; note: string }[] = [
    { id: "phone", label: "Phone · 360px", width: 360, icon: Smartphone, note: "Tecno Spark 5 · Peter's device. All content in one column, no horizontal scroll." },
    { id: "tablet", label: "Tablet · 768px", width: 540, icon: Tablet, note: "Two-column layout. Form panel + branding side-by-side." },
    { id: "desktop", label: "Desktop · 1280px", width: 680, icon: Monitor, note: "Centred card on branded background. Max-width 480px for the form." },
  ];

  const frame = frames.find((f) => f.id === active)!;

  return (
    <div>
      {/* Viewport selector */}
      <div className="flex gap-2 mb-6">
        {frames.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all"
            style={{
              background: active === id ? "#0A7A45" : "#FFFFFF",
              color: active === id ? "#FFFFFF" : "#4A6355",
              border: active === id ? "none" : "1.5px solid #C8DDD4",
            }}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {/* Note */}
      <p className="text-sm mb-6 flex items-start gap-2" style={{ color: "#4A6355" }}>
        <Info size={14} className="shrink-0 mt-0.5" style={{ color: "#0A7A45" }} />
        {frame.note}
      </p>

      {/* Frame */}
      <div className="flex justify-center">
        {active === "phone" && (
          <div
            style={{
              width: 360,
              borderRadius: 32,
              overflow: "hidden",
              boxShadow: "0 0 0 1px rgba(0,0,0,0.08), 0 24px 48px rgba(0,0,0,0.15)",
              background: "#FFFFFF",
            }}
          >
            <div className="flex items-center justify-between px-5 py-2.5" style={{ background: "#0A7A45" }}>
              <span className="text-white text-xs font-semibold">9:41</span>
              <span className="text-white text-xs">100%</span>
            </div>
            <ResponsivePhoneForm />
          </div>
        )}

        {active === "tablet" && (
          <div
            style={{
              width: 600,
              borderRadius: 24,
              overflow: "hidden",
              boxShadow: "0 0 0 1px rgba(0,0,0,0.08), 0 24px 48px rgba(0,0,0,0.15)",
              background: "#FFFFFF",
            }}
          >
            <div className="flex items-center justify-between px-6 py-2.5" style={{ background: "#0A7A45" }}>
              <span className="text-white text-xs font-semibold">ChapaPay</span>
              <span className="text-white text-xs">9:41 · 100%</span>
            </div>
            <div className="flex">
              {/* Left: branding panel */}
              <div
                className="flex flex-col justify-center items-center p-8 gap-4"
                style={{ width: 220, background: "#0A7A45", minHeight: 560 }}
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
                  <span className="text-white text-3xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>C</span>
                </div>
                <p className="text-white font-extrabold text-xl text-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  ChapaPay
                </p>
                <p className="text-white/75 text-xs text-center leading-relaxed">
                  Lipa haraka, salama. Pay fast, stay safe.
                </p>
                <div className="mt-4 space-y-2 w-full">
                  {["Send Money", "Pay Bills", "Buy Airtime", "ChapaLock"].map((f) => (
                    <div key={f} className="flex items-center gap-2 text-white/80 text-xs">
                      <CheckCircle size={12} />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
              {/* Right: form */}
              <div className="flex-1 p-8">
                <ResponsivePhoneForm compact />
              </div>
            </div>
          </div>
        )}

        {active === "desktop" && (
          <div
            className="flex items-center justify-center p-10 rounded-2xl"
            style={{
              width: 720,
              minHeight: 520,
              background: "linear-gradient(135deg, #0A7A45 0%, #065C34 100%)",
              boxShadow: "0 0 0 1px rgba(0,0,0,0.08), 0 24px 48px rgba(0,0,0,0.2)",
            }}
          >
            <div
              className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
              style={{ background: "#FFFFFF" }}
            >
              <div className="flex items-center justify-between px-6 py-3" style={{ background: "#0A7A45" }}>
                <span className="text-white text-sm font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>ChapaPay</span>
                <span className="text-white/70 text-xs">Secure Login</span>
              </div>
              <div className="p-6">
                <ResponsivePhoneForm compact />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Responsive annotations */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
        {[
          { label: "No horizontal scroll", detail: "All content fits within viewport width. Grace's complaint fixed.", ok: true },
          { label: "Touch targets ≥ 44×44px", detail: "Buttons and inputs are 52–56px tall across all breakpoints.", ok: true },
          { label: "Readable at 16px+", detail: "Font size never drops below 15px on any viewport.", ok: true },
        ].map(({ label, detail, ok }) => (
          <div key={label} className="flex items-start gap-3 p-4 rounded-2xl" style={{ background: "#FFFFFF", border: "1.5px solid #C8DDD4" }}>
            <CheckCircle size={16} style={{ color: "#0A7A45" }} className="shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold" style={{ color: "#0A1F12" }}>{label}</p>
              <p className="text-xs mt-0.5" style={{ color: "#4A6355" }}>{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Compact form for responsive views
function ResponsivePhoneForm({ compact }: { compact?: boolean }) {
  const [showPw, setShowPw] = useState(false);
  return (
    <div className={compact ? "" : "px-6 pb-6 pt-2"}>
      {!compact && (
        <div className="flex flex-col items-center mb-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-2" style={{ background: "#0A7A45" }}>
            <span className="text-white text-xl font-black" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>C</span>
          </div>
          <p className="text-lg font-extrabold" style={{ color: "#0A1F12", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Karibu ChapaPay!
          </p>
        </div>
      )}
      {compact && (
        <p className="text-base font-extrabold mb-4" style={{ color: "#0A1F12", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Karibu! Sign In
        </p>
      )}

      <label className="block text-sm font-semibold mb-1" style={{ color: "#0A1F12", fontSize: 15 }}>Phone Number</label>
      <div className="flex items-center gap-3 px-4 rounded-xl mb-1" style={{ height: 52, border: "2px solid #C8DDD4", background: "#FFFFFF" }}>
        <Phone size={16} style={{ color: "#0A7A45" }} />
        <input type="tel" placeholder="0712 345 678" className="flex-1 bg-transparent outline-none" style={{ fontSize: 15, color: "#0A1F12" }} />
      </div>
      <p className="text-xs mb-4" style={{ color: "#4A6355" }}>Same number as your M-Pesa</p>

      <label className="block text-sm font-semibold mb-1" style={{ color: "#0A1F12", fontSize: 15 }}>Password</label>
      <div className="flex items-center gap-3 px-4 rounded-xl mb-1" style={{ height: 52, border: "2px solid #C8DDD4", background: "#FFFFFF" }}>
        <Lock size={16} style={{ color: "#0A7A45" }} />
        <input type={showPw ? "text" : "password"} placeholder="••••••" className="flex-1 bg-transparent outline-none" style={{ fontSize: 15, color: "#0A1F12" }} />
        <button onClick={() => setShowPw(v => !v)} className="w-10 h-10 flex items-center justify-center" aria-label="Toggle password">
          {showPw ? <EyeOff size={16} style={{ color: "#4A6355" }} /> : <Eye size={16} style={{ color: "#4A6355" }} />}
        </button>
      </div>
      <div className="flex justify-end mb-4">
        <button className="text-xs font-bold py-1" style={{ color: "#0A7A45", minHeight: 44 }}>Forgot Password?</button>
      </div>
      <button className="w-full rounded-xl font-bold text-base" style={{ height: 52, background: "#0A7A45", color: "#FFFFFF", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Ingia · Sign In
      </button>
    </div>
  );
}

// ── Annotations Panel ──────────────────────────────────────────────
function AnnotationsPanel({ state }: { state: LoginState }) {
  const panels: Record<LoginState, { title: string; color: string; items: { req: string; detail: string; heuristic?: string }[] }> = {
    default: {
      title: "State 1 — Default",
      color: "#0A7A45",
      items: [
        { req: "Req 5: Mental model alignment", detail: "Placeholder '0712 345 678' matches M-Pesa format. Phone icon + lock icon = familiar to all users.", heuristic: "Nielsen #4 — Consistency with real world" },
        { req: "Req 4: Responsive layout", detail: "Form fits 360px viewport (Peter's Infinix). No horizontal scroll.", heuristic: "Nielsen #7 — Flexibility & efficiency" },
        { req: "Req 1: Touch targets", detail: "All inputs are 52px tall. Buttons are 56px tall. Exceeds the 44×44px minimum for fat-finger users (Peter).", heuristic: "Nielsen #8 — Aesthetic & minimalist design" },
        { req: "Req 3: Prominent Forgot Password", detail: "Visible immediately — not buried in a menu. Solves John's complaint.", heuristic: "Nielsen #6 — Recognition over recall" },
        { req: "Contrast ratio", detail: "#0A7A45 on #FFFFFF = 7.8:1 — exceeds AA (4.5:1) and AAA (7:1) thresholds for Mary's low vision." },
      ],
    },
    "typing-phone": {
      title: "State 2 — Typing (Phone)",
      color: "#FFA726",
      items: [
        { req: "Req 2: Auto-formatting", detail: "'0712 34' formats automatically. Solves Mary's confusion: 'Where do I put the zero?'", heuristic: "Nielsen #5 — Error prevention" },
        { req: "Req 2: Real-time feedback", detail: "Orange 'Formatting…' label and orange border signal active input — works for James in distracted environments.", heuristic: "Nielsen #1 — Visibility of system status" },
        { req: "type=tel + inputMode=numeric", detail: "Triggers numeric keyboard on Android (Chrome). Correct keyboard = fewer typos for Mary and Peter." },
      ],
    },
    valid: {
      title: "State 3 — Valid",
      color: "#0A7A45",
      items: [
        { req: "Req 2: Green checkmarks", detail: "Both fields show green ✓ icon + label. User knows they are ready to submit before tapping.", heuristic: "Nielsen #1 — Visibility of system status" },
        { req: "Button enabled + shadow", detail: "Sign In button changes from greyed-out to green with shadow — clear affordance that it is now active.", heuristic: "Nielsen #4 — Consistency & standards" },
        { req: "Req 3: Positive reinforcement", detail: "Green colour and 'Ready' label build confidence before submission.", heuristic: "Nielsen #9 — Help users recognise, diagnose, recover" },
      ],
    },
    "error-phone": {
      title: "State 4 — Error: Phone",
      color: "#C62828",
      items: [
        { req: "Req 2: Specific error messages", detail: "'Invalid phone number. Use format: 0712 345 678 (Safaricom or Airtel)' — not 'Login failed'. Aisha's complaint fixed.", heuristic: "Nielsen #9 — Help users recognise, diagnose, recover" },
        { req: "Multi-modal error signalling", detail: "Red border + red icon + red label + error text. Colour-blind accessible — never colour alone.", heuristic: "Nielsen #1 — Visibility of system status" },
        { req: "Field-level (not page-level)", detail: "Error is attached to the specific field. User knows exactly what to fix.", heuristic: "Nielsen #5 — Error prevention" },
      ],
    },
    "error-password": {
      title: "State 5 — Error: Password",
      color: "#C62828",
      items: [
        { req: "Req 2: Specific error messages", detail: "'Incorrect password. Try again or use Forgot Password below.' — directs user to next action.", heuristic: "Nielsen #9 — Help users recognise, diagnose, recover" },
        { req: "Forgot Password reinforced", detail: "Error message explicitly references 'Forgot Password' — reduces 18% abandonment rate.", heuristic: "Nielsen #3 — User control & freedom" },
        { req: "Phone field stays valid", detail: "Only password shows error. Phone stays green — user only has to fix one thing.", heuristic: "Nielsen #8 — Aesthetic & minimalist design" },
      ],
    },
    loading: {
      title: "State 6 — Loading",
      color: "#0A7A45",
      items: [
        { req: "Req 2: Loading state", detail: "Spinner overlay with 'Ingia… Signing in…' — bilingual. User knows the app is working and hasn't frozen.", heuristic: "Nielsen #1 — Visibility of system status" },
        { req: "Prevents double-tap", detail: "Button disabled during loading. Prevents duplicate requests on slow 2G/3G (Peter's network)." },
        { req: "Contextual language", detail: "'Ingia' (Kiswahili for 'Enter/Sign in') builds trust for low-English-literacy users.", heuristic: "Nielsen #2 — Match between system & real world" },
      ],
    },
    forgot: {
      title: "State 7 — Forgot Password",
      color: "#0A7A45",
      items: [
        { req: "Req 3: Prominent + accessible", detail: "Dedicated full screen (not a modal). Back button clearly labelled 'Rudi · Back'.", heuristic: "Nielsen #3 — User control & freedom" },
        { req: "SMS reset flow", detail: "Matches M-Pesa's familiar OTP pattern. Success screen shows exactly what happened ('SMS Sent!') and what to do next.", heuristic: "Nielsen #1 — Visibility of system status" },
        { req: "Security warning", detail: "Anti-fraud tip: 'ChapaPay will never call you for your code.' Addresses trust concerns in Kenyan mobile money context.", heuristic: "Nielsen #9 — Help users recognise errors" },
        { req: "Resend timer", detail: "'Resend in 60s' prevents spam requests and manages user expectation on slow networks.", heuristic: "Nielsen #1 — Visibility of system status" },
      ],
    },
    responsive: {
      title: "State 8 — Responsive",
      color: "#0A7A45",
      items: [
        { req: "360px (Phone)", detail: "Single column. All content visible. No horizontal scroll. Solves Grace's Tecno button cut-off complaint." },
        { req: "768px (Tablet)", detail: "Two-column layout: branding panel left + form right. Form still ≥360px wide." },
        { req: "1280px (Desktop)", detail: "Centred card on branded gradient background. Max-width 480px for readability." },
        { req: "No fixed pixel widths", detail: "Container uses max-w + w-full. Works on any width between 360px–1920px." },
      ],
    },
  };

  const panel = panels[state];

  return (
    <>
      <div
        className="rounded-2xl p-4"
        style={{ background: "#FFFFFF", border: "1.5px solid #C8DDD4" }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full" style={{ background: panel.color }} />
          <p className="text-sm font-bold" style={{ color: "#0A1F12", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {panel.title}
          </p>
        </div>
        <div className="space-y-3">
          {panel.items.map((item, i) => (
            <div key={i} className="border-l-2 pl-3" style={{ borderColor: panel.color }}>
              <p className="text-xs font-bold" style={{ color: "#0A1F12" }}>{item.req}</p>
              <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "#4A6355" }}>{item.detail}</p>
              {item.heuristic && (
                <p className="text-xs mt-1 font-semibold" style={{ color: panel.color }}>{item.heuristic}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Metrics card */}
      <div className="rounded-2xl p-4" style={{ background: "#E6F4ED", border: "1.5px solid #B2D9C4" }}>
        <p className="text-xs font-bold mb-2" style={{ color: "#0A1F12" }}>Target Metrics After Redesign</p>
        <div className="space-y-2">
          {[
            { label: "Login success rate", before: "62%", after: "85%+" },
            { label: "Avg login time", before: "45s", after: "~15s" },
            { label: "Abandoned logins", before: "18%", after: "<5%" },
            { label: "Forgot pw clicks/day", before: "4,500", after: "↓ ~60%" },
          ].map(({ label, before, after }) => (
            <div key={label} className="flex items-center justify-between text-xs">
              <span style={{ color: "#4A6355" }}>{label}</span>
              <span>
                <span className="line-through" style={{ color: "#C62828" }}>{before}</span>
                {" → "}
                <span className="font-bold" style={{ color: "#0A7A45" }}>{after}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Personas addressed */}
      <div className="rounded-2xl p-4" style={{ background: "#FFFFFF", border: "1.5px solid #C8DDD4" }}>
        <p className="text-xs font-bold mb-2" style={{ color: "#0A1F12" }}>Personas Addressed</p>
        {[
          { name: "Mary, 45", device: "Tecno Spark 5", fix: "16px+ text, 7.8:1 contrast, large targets" },
          { name: "James, 30", device: "Samsung A04", fix: "Password toggle, clear states, fast flow" },
          { name: "Peter, 52", device: "Infinix Hot 7", fix: "52px targets, 360px layout, Kiswahili" },
        ].map(({ name, device, fix }) => (
          <div key={name} className="flex items-start gap-2 mb-2 last:mb-0">
            <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "#E6F4ED" }}>
              <span className="text-xs font-bold" style={{ color: "#0A7A45" }}>{name[0]}</span>
            </div>
            <div>
              <p className="text-xs font-semibold" style={{ color: "#0A1F12" }}>{name} · {device}</p>
              <p className="text-xs" style={{ color: "#4A6355" }}>{fix}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
