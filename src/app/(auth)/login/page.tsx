"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { loginSchema, type LoginInput } from "@/validators/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { GoogleButton } from "@/components/auth/google-button";
import { OtpInput } from "@/components/auth/otp-input";
import { PhoneAuth } from "@/components/auth/phone-auth";

type Tab = "password" | "email-otp" | "phone";

const TABS: { id: Tab; label: string }[] = [
  { id: "password", label: "Password" },
  { id: "email-otp", label: "Email OTP" },
  { id: "phone", label: "Phone" },
];

function routeForRole(role: string): string {
  if (role === "ADMIN") return "/admin";
  if (role === "AGENT") return "/agent/dashboard";
  if (role === "OPERATOR") return "/operator/dashboard";
  return "/dashboard";
}

function safeNextPath(raw: string | null): string | null {
  if (!raw) return null;
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return null;
}

function LoginPageInner() {
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const [tab, setTab] = useState<Tab>("password");

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-[#1D1A1C]">
          Welcome back
        </h2>
        <p className="text-[#5C5156] text-xs sm:text-sm font-medium">
          Sign in to your UrRoute account to manage trips &amp; rewards
        </p>
      </div>

      <GoogleButton redirectTo={nextPath ?? "/dashboard"} />

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-stone-200" />
        <span className="text-[10px] font-bold text-[#8A7F83] uppercase tracking-[0.18em]">
          or continue with
        </span>
        <span className="h-px flex-1 bg-stone-200" />
      </div>

      <div className="flex gap-1 rounded-2xl bg-[#FFF6EA] border border-[#F39419]/20 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "flex-1 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-all",
              tab === t.id
                ? "bg-[#1D1A1C] text-white shadow-sm"
                : "text-[#5C5156] hover:text-[#1D1A1C]",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "password" && <PasswordForm nextPath={nextPath} />}
      {tab === "email-otp" && <EmailOtpForm nextPath={nextPath} />}
      {tab === "phone" && <PhoneAuth redirectTo={nextPath ?? "/dashboard"} />}

      <p className="text-center text-xs sm:text-sm font-medium text-[#5C5156] pt-2">
        New to UrRoute?{" "}
        <Link
          href={nextPath ? `/register?next=${encodeURIComponent(nextPath)}` : "/register"}
          className="font-bold text-[#B86800] hover:text-[#1D1A1C] hover:underline transition-colors"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-[#5C5156]">Loading…</div>}>
      <LoginPageInner />
    </Suspense>
  );
}

function PasswordForm({ nextPath }: { nextPath: string | null }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(data: LoginInput) {
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error?.message ?? "Login failed");
      return;
    }
    router.push(nextPath ?? routeForRole(json.data?.user?.role ?? "TRAVELER"));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-1">
      <div className="space-y-1.5">
        <Label htmlFor="identifier" className="text-xs font-bold uppercase tracking-wider text-[#5C5156]">
          Email or phone
        </Label>
        <Input
          id="identifier"
          {...register("identifier")}
          placeholder="you@example.com"
          className="h-12 rounded-xl bg-[#FFFDF9] border-[#EAD8B6]/80 text-[#1D1A1C] placeholder:text-[#8A7F83] focus-visible:ring-[#F39419] focus-visible:border-[#F39419] shadow-2xs"
        />
        {errors.identifier && (
          <p className="text-xs font-semibold text-red-500">
            {errors.identifier.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-[#5C5156]">
            Password
          </Label>
          <Link
            href="/forgot-password"
            className="text-xs font-bold text-[#B86800] hover:text-[#1D1A1C] transition-colors hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Input
          id="password"
          type="password"
          {...register("password")}
          placeholder="••••••••"
          className="h-12 rounded-xl bg-[#FFFDF9] border-[#EAD8B6]/80 text-[#1D1A1C] placeholder:text-[#8A7F83] focus-visible:ring-[#F39419] focus-visible:border-[#F39419] shadow-2xs"
        />
        {errors.password && (
          <p className="text-xs font-semibold text-red-500">{errors.password.message}</p>
        )}
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600 font-semibold">
          {error}
        </div>
      )}

      <Button
        type="submit"
        className="w-full h-12 rounded-full bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C] font-extrabold shadow-md hover:shadow-lg transition-all mt-4"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}

function EmailOtpForm({ nextPath }: { nextPath: string | null }) {
  const router = useRouter();
  const [otpStep, setOtpStep] = useState<"email" | "code">("email");
  const [otpEmail, setOtpEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  async function sendOtp() {
    setError(null);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(otpEmail)) {
      setError("Enter a valid email address");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: otpEmail }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error?.message ?? "Failed to send OTP");
        return;
      }
      setOtpStep("code");
      setCountdown(60);
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp() {
    setError(null);
    if (otpCode.length !== 6) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: otpEmail, otp: otpCode }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error?.message ?? "Verification failed");
        return;
      }
      router.push(nextPath ?? routeForRole(json.data?.user?.role ?? "TRAVELER"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 pt-1">
      {otpStep === "email" ? (
        <>
          <div className="space-y-1.5">
            <Label htmlFor="otp-email" className="text-xs font-bold uppercase tracking-wider text-[#5C5156]">
              Email
            </Label>
            <Input
              id="otp-email"
              type="email"
              value={otpEmail}
              onChange={(e) => setOtpEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-12 rounded-xl bg-[#FFFDF9] border-[#EAD8B6]/80 text-[#1D1A1C] placeholder:text-[#8A7F83] focus-visible:ring-[#F39419] focus-visible:border-[#F39419] shadow-2xs"
            />
          </div>
          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
          <Button
            type="button"
            className="w-full h-12 rounded-full bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C] font-extrabold shadow-md hover:shadow-lg transition-all mt-3"
            onClick={sendOtp}
            disabled={loading}
          >
            {loading ? "Sending…" : "Send OTP"}
          </Button>
        </>
      ) : (
        <>
          <p className="text-sm text-center text-[#5C5156] font-medium">
            Enter the 6-digit code sent to <span className="font-bold text-[#1D1A1C]">{otpEmail}</span>
          </p>
          <div className="flex justify-center my-4">
            <OtpInput value={otpCode} onChange={setOtpCode} />
          </div>
          {error && (
            <p className="text-xs font-semibold text-center text-red-500">{error}</p>
          )}
          <Button
            type="button"
            className="w-full h-12 rounded-full bg-[#1D1A1C] hover:bg-[#F39419] text-white hover:text-[#1D1A1C] font-extrabold shadow-md hover:shadow-lg transition-all"
            onClick={verifyOtp}
            disabled={loading || otpCode.length !== 6}
          >
            {loading ? "Verifying…" : "Verify"}
          </Button>
          <button
            type="button"
            onClick={sendOtp}
            disabled={countdown > 0 || loading}
            className="w-full text-xs font-bold text-[#B86800] hover:text-[#1D1A1C] transition-colors disabled:opacity-50 hover:underline mt-2"
          >
            {countdown > 0 ? `Resend in ${countdown}s` : "Resend code"}
          </button>
        </>
      )}
    </div>
  );
}
