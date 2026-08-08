"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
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

export default function LoginPage() {
  const [tab, setTab] = useState<Tab>("password");

  return (
    <div className="space-y-8">
      <div className="space-y-2 text-center">
        <h2 className="text-3xl font-black tracking-tight" style={{ color: "#08254B" }}>Welcome back</h2>
        <p className="text-gray-500 text-sm font-medium">
          Sign in to your UrRoute account
        </p>
      </div>

      <GoogleButton redirectTo="/dashboard" />

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">or continue with</span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <div className="flex gap-1 rounded-xl bg-gray-100 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "flex-1 rounded-lg px-3 py-2.5 text-sm font-bold transition-all",
              tab === t.id
                ? "bg-white text-[#08254B] shadow-sm ring-1 ring-black/5"
                : "text-gray-500 hover:text-[#08254B]",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "password" && <PasswordForm />}
      {tab === "email-otp" && <EmailOtpForm />}
      {tab === "phone" && <PhoneAuth redirectTo="/dashboard" />}

      <p className="text-center text-sm font-medium text-gray-500 mt-6">
        New to UrRoute?{" "}
        <Link
          href="/register"
          className="font-bold hover:underline transition-all"
          style={{ color: "#08254B" }}
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

function PasswordForm() {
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
    router.push(routeForRole(json.data?.user?.role ?? "TRAVELER"));
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
      <div className="space-y-2">
        <Label htmlFor="identifier" className="text-gray-700 font-bold">Email or phone</Label>
        <Input
          id="identifier"
          {...register("identifier")}
          placeholder="you@example.com"
          className="h-12 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-[#08254B] focus-visible:border-[#08254B] shadow-sm"
        />
        {errors.identifier && (
          <p className="text-xs font-semibold text-red-500">
            {errors.identifier.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-gray-700 font-bold">Password</Label>
          <Link
            href="/forgot-password"
            className="text-xs font-bold transition-all hover:underline"
            style={{ color: "#08254B" }}
          >
            Forgot password?
          </Link>
        </div>
        <Input
          id="password"
          type="password"
          {...register("password")}
          placeholder="••••••••"
          className="h-12 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-[#08254B] focus-visible:border-[#08254B] shadow-sm"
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
        className="w-full h-12 font-black rounded-xl shadow-md hover:shadow-lg transition-all mt-6"
        style={{ backgroundColor: "#F6B21A", color: "#08254B" }}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}

function EmailOtpForm() {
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
      router.push(routeForRole(json.data?.user?.role ?? "TRAVELER"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 pt-2">
      {otpStep === "email" ? (
        <>
          <div className="space-y-2">
            <Label htmlFor="otp-email" className="text-gray-700 font-bold">Email</Label>
            <Input
              id="otp-email"
              type="email"
              value={otpEmail}
              onChange={(e) => setOtpEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-12 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-[#08254B] focus-visible:border-[#08254B] shadow-sm"
            />
          </div>
          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
          <Button
            type="button"
            className="w-full h-12 font-black rounded-xl shadow-md hover:shadow-lg transition-all mt-4"
            style={{ backgroundColor: "#F6B21A", color: "#08254B" }}
            onClick={sendOtp}
            disabled={loading}
          >
            {loading ? "Sending…" : "Send OTP"}
          </Button>
        </>
      ) : (
        <>
          <p className="text-sm text-center text-gray-500 font-medium">
            Enter the 6-digit code sent to <span style={{ color: "#08254B" }} className="font-bold">{otpEmail}</span>
          </p>
          <div className="flex justify-center my-4">
            <OtpInput value={otpCode} onChange={setOtpCode} />
          </div>
          {error && (
            <p className="text-xs font-semibold text-center text-red-500">{error}</p>
          )}
          <Button
            type="button"
            className="w-full h-12 font-black rounded-xl shadow-md hover:shadow-lg transition-all"
            style={{ backgroundColor: "#F6B21A", color: "#08254B" }}
            onClick={verifyOtp}
            disabled={loading || otpCode.length !== 6}
          >
            {loading ? "Verifying…" : "Verify"}
          </Button>
          <button
            type="button"
            onClick={sendOtp}
            disabled={countdown > 0 || loading}
            className="w-full text-xs font-bold transition-all disabled:opacity-50 hover:underline mt-2"
            style={{ color: "#08254B" }}
          >
            {countdown > 0 ? `Resend in ${countdown}s` : "Resend code"}
          </button>
        </>
      )}
    </div>
  );
}
